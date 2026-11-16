"""
VivuPlan - API nối web với SQL Server (chạy cổng 5001)
Chạy:  python api.py
"""
import sys

try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

import json
import decimal
import datetime
import re
import unicodedata
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from functools import wraps

import pyodbc
from flask import Flask, request, jsonify, session
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

from db import get_db

app = Flask(__name__)
app.secret_key = 'vivuplan-nho-doi-khoa-bi-mat-nay'
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'


@app.errorhandler(ConnectionError)
def handle_database_connection_error(error):
    app.logger.error('SQL Server connection failed: %s', error)
    return jsonify(error='Không kết nối được SQL Server. Kiểm tra SQL Server đang chạy và cấu hình SQL_SERVER.'), 503

# Cho phép web chạy ở file://, Live Server hoặc localhost gọi API
CORS(app, supports_credentials=True, origins=r'.*')


# ---------------------------------------------------------------
# Hàm hỗ trợ truy vấn SQL Server
# ---------------------------------------------------------------
def to_py(v):
    """Đổi kiểu dữ liệu SQL Server sang kiểu JSON hiểu được"""
    if isinstance(v, decimal.Decimal):
        return float(v)
    if isinstance(v, (datetime.datetime, datetime.date, datetime.time)):
        return str(v)
    return v


def query(sql, params=()):
    """SELECT -> danh sách dict"""
    db = get_db()
    cur = db.execute(sql, params)
    cols = [c[0] for c in cur.description]
    rows = [{c: to_py(v) for c, v in zip(cols, r)} for r in cur.fetchall()]
    db.close()
    return rows


def run(sql, params=()):
    """INSERT / UPDATE / DELETE -> số dòng bị ảnh hưởng"""
    db = get_db()
    cur = db.execute(sql, params)
    n = cur.rowcount
    db.commit()
    db.close()
    return n


def login_required(f):
    @wraps(f)
    def wrapper(*a, **k):
        if 'uid' not in session:
            return jsonify(error='Chưa đăng nhập'), 401
        return f(*a, **k)
    return wrapper


def admin_required(f):
    @wraps(f)
    def wrapper(*a, **k):
        if session.get('role') != 'admin':
            return jsonify(error='Không có quyền quản trị'), 403
        return f(*a, **k)
    return wrapper


# ---------------------------------------------------------------
# Health Check
# ---------------------------------------------------------------
@app.route('/api/health', methods=['GET'])
def health():
    return jsonify(ok=True, service='VivuPlan SQL Server API', port=5001)


@app.route('/api/geocode/suggest')
@admin_required
def geocode_suggest():
    """Search actual Vietnamese places and return coordinates for the admin form."""
    term = (request.args.get('q') or '').strip()[:120]
    if len(term) < 3:
        return jsonify(results=[])

    params = urlencode({
        'q': term,
        'countrycode': 'VN',
        'lang': 'vi',
        'limit': 8,
        'bbox': '102.1,8.2,109.5,23.4'
    })
    req = Request(
        'https://photon.komoot.io/api?' + params,
        headers={'User-Agent': 'VivuPlan/1.0 (admin location suggestions)', 'Accept': 'application/json'}
    )
    try:
        with urlopen(req, timeout=6) as response:
            payload = json.loads(response.read().decode('utf-8'))
    except Exception as exc:
        app.logger.warning('Place suggestion lookup failed: %s', exc)
        return jsonify(error='Dịch vụ gợi ý địa điểm hiện không truy cập được.'), 502

    results = []
    for feature in payload.get('features', []):
        props = feature.get('properties') or {}
        coords = (feature.get('geometry') or {}).get('coordinates') or []
        if len(coords) < 2 or not props.get('name'):
            continue
        locality = []
        for part in (props.get('street'), props.get('district'), props.get('city'), props.get('county'), props.get('state')):
            if part and part != props.get('name') and part not in locality:
                locality.append(part)
        results.append({
            'name': props['name'],
            'label': ', '.join([props['name'], *locality]),
            'lat': coords[1],
            'lng': coords[0],
            'destination': props.get('state') or props.get('county') or props.get('city') or ''
        })
    return jsonify(results=results)


# ---------------------------------------------------------------
# Đăng ký / đăng nhập
# ---------------------------------------------------------------
@app.route('/api/register', methods=['POST'])
def register():
    d = request.get_json() or {}
    email = (d.get('email') or '').strip().lower()
    name = (d.get('full_name') or '').strip()
    pw = d.get('password') or ''
    if not email or not name or len(pw) < 6:
        return jsonify(error='Thiếu thông tin hoặc mật khẩu dưới 6 ký tự'), 400

    uid = d.get('id') or 'user-' + str(int(datetime.datetime.now().timestamp() * 1000))
    if query('SELECT 1 AS x FROM users WHERE email=? OR id=?', (email, uid)):
        return jsonify(error='Email hoặc ID đã tồn tại'), 409

    run('INSERT INTO users (id, full_name, email, password_hash, avatar, preferred_style) '
        'VALUES (?,?,?,?,?,?)',
        (uid, name, email, generate_password_hash(pw), d.get('avatar'), d.get('preferred_style')))
    return jsonify(ok=True, id=uid)


@app.route('/api/login', methods=['POST'])
def login():
    d = request.get_json() or {}
    email = (d.get('email') or '').strip().lower()
    found = query('SELECT * FROM users WHERE email=?', (email,))
    if not found:
        return jsonify(error='Email chưa có trong hệ thống'), 404
    u = found[0]
    if not check_password_hash(u['password_hash'], d.get('password') or ''):
        return jsonify(error='Sai mật khẩu'), 401
    if not u['is_active']:
        return jsonify(error='Tài khoản đã bị khóa'), 403

    run('UPDATE users SET last_login=SYSDATETIME() WHERE id=?', (u['id'],))
    session['uid'] = u['id']
    session['role'] = u['role']
    return jsonify(ok=True, id=u['id'], role=u['role'], full_name=u['full_name'])


@app.route('/api/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify(ok=True)


@app.route('/api/me')
def me():
    if 'uid' not in session:
        return jsonify(logged_in=False)
    return jsonify(logged_in=True, id=session['uid'], role=session['role'])


# ---------------------------------------------------------------
# Chuyến đi: web đẩy lên SQL Server (chỉ thêm/sửa, xóa riêng)
# ---------------------------------------------------------------
@app.route('/api/trips/sync', methods=['POST'])
@login_required
def sync_trips():
    uid = session['uid']
    is_admin = session.get('role') == 'admin'
    for t in (request.get_json() or {}).get('trips', []):
        try:
            data = json.loads(t.get('trip_json') or '{}')
        except ValueError:
            continue
        days = data.get('days') or []
        acts = [a for d in days for a in (d.get('activities') or [])]
        vals = (t.get('title') or 'Chưa đặt tên', t.get('destination'),
                t.get('start_date'), t.get('end_date'), int(t.get('budget') or 0),
                len(days), len(acts), sum(int(a.get('cost') or 0) for a in acts),
                t.get('trip_json'))

        old = query('SELECT user_id FROM user_trips WHERE id=?', (t['id'],))
        if old:
            if old[0]['user_id'] != uid and not is_admin:
                continue   # không sửa chuyến đi của người khác
            run('UPDATE user_trips SET title=?, destination=?, start_date=?, end_date=?, '
                'budget=?, days_count=?, places_count=?, total_cost=?, trip_json=?, '
                'updated_at=SYSDATETIME() WHERE id=?', vals + (t['id'],))
        else:
            run('INSERT INTO user_trips (title, destination, start_date, end_date, budget, '
                'days_count, places_count, total_cost, trip_json, id, user_id) '
                'VALUES (?,?,?,?,?,?,?,?,?,?,?)', vals + (t['id'], uid))
    return jsonify(ok=True)


@app.route('/api/trips/<tid>', methods=['DELETE'])
@login_required
def delete_trip(tid):
    is_admin = 1 if session.get('role') == 'admin' else 0
    run('DELETE FROM user_trips WHERE id=? AND (user_id=? OR ?=1)',
        (tid, session['uid'], is_admin))
    return jsonify(ok=True)


# ---------------------------------------------------------------
# Quản trị: thống kê
# ---------------------------------------------------------------
@app.route('/api/admin/stats')
@admin_required
def admin_stats():
    def count(sql):
        return query(sql)[0]['n']
    return jsonify(
        users=count('SELECT COUNT(*) AS n FROM users'),
        trips=count('SELECT COUNT(*) AS n FROM user_trips'),
        places=count('SELECT COUNT(*) AS n FROM places'),
        new_today=count('SELECT COUNT(*) AS n FROM users '
                        'WHERE CAST(created_at AS DATE) = CAST(GETDATE() AS DATE)'))


# ---------------------------------------------------------------
# Quản trị: người dùng đăng ký
# ---------------------------------------------------------------
@app.route('/api/admin/users')
@admin_required
def admin_users():
    return jsonify(query(
        'SELECT u.id, u.full_name, u.email, u.role, u.is_active, u.preferred_style, '
        'u.last_login, u.created_at, '
        '(SELECT COUNT(*) FROM user_trips t WHERE t.user_id = u.id) AS trips_count '
        'FROM users u ORDER BY u.created_at DESC'))


@app.route('/api/admin/users/<uid>/toggle', methods=['POST'])
@admin_required
def admin_toggle_user(uid):
    run("UPDATE users SET is_active = CASE WHEN is_active = 1 THEN 0 ELSE 1 END WHERE id=? AND role <> 'admin'", (uid,))
    return jsonify(ok=True)


@app.route('/api/admin/users/<uid>', methods=['DELETE'])
@admin_required
def admin_delete_user(uid):
    run("DELETE FROM users WHERE id=? AND role <> 'admin'", (uid,))
    return jsonify(ok=True)


# ---------------------------------------------------------------
# Quản trị: lịch trình
# ---------------------------------------------------------------
@app.route('/api/admin/trips')
@admin_required
def admin_trips():
    return jsonify(query(
        'SELECT t.id, t.title, t.destination, t.start_date, t.end_date, t.days_count, t.places_count, '
        't.budget, t.total_cost, t.updated_at, u.full_name AS owner '
        'FROM user_trips t JOIN users u ON u.id = t.user_id ORDER BY t.updated_at DESC'
    ))


# ---------------------------------------------------------------
# Quản trị: địa điểm
# ---------------------------------------------------------------
@app.route('/api/admin/meta')
@admin_required
def admin_meta():
    return jsonify(
        destinations=query('SELECT id, name FROM destinations ORDER BY name'),
        categories=query('SELECT id, name FROM categories ORDER BY name')
    )


@app.route('/api/admin/places')
@admin_required
def admin_places():
    return jsonify(query(
        'SELECT p.id, p.name, p.address, p.destination_id, p.category_id, c.name AS category, '
        'p.lat, p.lng, p.cost, p.duration_minutes, p.rating '
        'FROM places p JOIN categories c ON c.id = p.category_id ORDER BY p.created_at DESC'
    ))


def place_values(d):
    lat = float(d['lat'])
    lng = float(d['lng'])
    destination_id = d.get('destination_id')
    destination_name = (d.get('destination_name') or '').strip()
    if destination_name:
        destination_id = ensure_destination(destination_name, lat, lng)
    if not destination_id:
        raise ValueError('Thiếu điểm đến')
    return (
        destination_id,
        d['category_id'],
        d['name'].strip(),
        d['address'].strip(),
        lat,
        lng,
        int(d.get('cost') or 0),
        int(d.get('duration_minutes') or 90),
        float(d.get('rating') or 4.5)
    )


def ensure_destination(name, lat, lng):
    """Tìm điểm đến theo tên; nếu chưa có thì tạo từ tọa độ địa điểm mới."""
    existing = query('SELECT id FROM destinations WHERE LOWER(name)=LOWER(?)', (name,))
    if existing:
        return existing[0]['id']

    folded = unicodedata.normalize('NFKD', name.lower())
    folded = ''.join(ch for ch in folded if not unicodedata.combining(ch))
    folded = folded.replace('đ', 'd')
    base = re.sub(r'[^a-z0-9]+', '-', folded).strip('-')[:40] or 'diem-den'
    candidate = base
    suffix = 2
    while query('SELECT id FROM destinations WHERE id=?', (candidate,)):
        candidate = f'{base[:44]}-{suffix}'
        suffix += 1

    run('INSERT INTO destinations (id, name, region, center_lat, center_lng) VALUES (?,?,?,?,?)',
        (candidate, name, 'Khác', lat, lng))
    return candidate


@app.route('/api/admin/places', methods=['POST'])
@admin_required
def admin_add_place():
    d = request.get_json() or {}
    try:
        vals = place_values(d)
        pid = d.get('id') or 'place-' + str(int(datetime.datetime.now().timestamp() * 1000))
        run('INSERT INTO places (destination_id, category_id, name, address, lat, lng, cost, duration_minutes, rating, id) '
            'VALUES (?,?,?,?,?,?,?,?,?,?)', vals + (pid,))
        return jsonify(ok=True, id=pid)
    except (KeyError, ValueError):
        return jsonify(error='Thiếu hoặc sai dữ liệu (kiểm tra tên, địa chỉ, tọa độ)'), 400


@app.route('/api/admin/places/<pid>', methods=['PUT'])
@admin_required
def admin_edit_place(pid):
    d = request.get_json() or {}
    try:
        vals = place_values(d)
        run('UPDATE places SET destination_id=?, category_id=?, name=?, address=?, lat=?, lng=?, '
            'cost=?, duration_minutes=?, rating=? WHERE id=?', vals + (pid,))
        return jsonify(ok=True)
    except (KeyError, ValueError):
        return jsonify(error='Thiếu hoặc sai dữ liệu'), 400


@app.route('/api/admin/places/<pid>', methods=['DELETE'])
@admin_required
def admin_delete_place(pid):
    try:
        run('DELETE FROM places WHERE id=?', (pid,))
    except pyodbc.Error:
        return jsonify(error='Địa điểm đang nằm trong lịch trình nên không xóa được'), 409
    return jsonify(ok=True)


if __name__ == '__main__':
    print("Khởi động VivuPlan Backend API trên cổng 5001...")
    # Tắt debugger/reloader để tránh tiến trình API bị khởi động lại ngoài ý muốn.
    app.run(host='0.0.0.0', port=5001, debug=False)
