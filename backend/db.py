import os
import pyodbc

# Cấu hình kết nối SQL Server (hỗ trợ biến môi trường hoặc tự động nhận diện)
ENV_SERVER = os.environ.get('SQL_SERVER')
ENV_DATABASE = os.environ.get('SQL_DATABASE', 'vivuplan_db')
ENV_USER = os.environ.get('SQL_USER')
ENV_PASSWORD = os.environ.get('SQL_PASSWORD')
ENV_DRIVER = os.environ.get('SQL_DRIVER')

_CACHED_CONN_STR = None


def get_connection_string():
    """Tự động tìm kiếm và lưu chuỗi kết nối SQL Server hợp lệ."""
    global _CACHED_CONN_STR
    if _CACHED_CONN_STR:
        return _CACHED_CONN_STR

    db_name = ENV_DATABASE

    # Ưu tiên các driver ODBC phổ biến
    if ENV_DRIVER:
        drivers = [ENV_DRIVER]
    else:
        drivers = [
            'ODBC Driver 18 for SQL Server',
            'ODBC Driver 17 for SQL Server'
        ]

    # Danh sách các instance SQL Server phổ biến trên Windows
    if ENV_SERVER:
        servers = [ENV_SERVER]
    else:
        servers = [
            'localhost',
            r'.\SQLEXPRESS',
            r'.\SQLEXPRESS01'
        ]

    errors = []
    for s in servers:
        for d in drivers:
            if ENV_USER and ENV_PASSWORD:
                conn_str = (
                    f"DRIVER={{{d}}};SERVER={s};DATABASE={db_name};"
                    f"UID={ENV_USER};PWD={ENV_PASSWORD};"
                    f"TrustServerCertificate=yes;"
                )
            else:
                conn_str = (
                    f"DRIVER={{{d}}};SERVER={s};DATABASE={db_name};"
                    f"Trusted_Connection=yes;TrustServerCertificate=yes;"
                )
            try:
                conn = pyodbc.connect(conn_str, timeout=2)
                conn.close()
                _CACHED_CONN_STR = conn_str
                return _CACHED_CONN_STR
            except Exception as e:
                errors.append(f"Server '{s}' (Driver: {d}): {e}")

    error_summary = "\n".join(errors[-3:])
    raise ConnectionError(
        f"Không thể kết nối đến SQL Server database '{db_name}'. Đã thử các server: {servers}.\n"
        f"Chi tiết lỗi:\n{error_summary}\n\n"
        f"Gợi ý: Kiểm tra dịch vụ SQL Server (SQLEXPRESS) đang chạy "
        f"hoặc đặt biến môi trường SQL_SERVER (ví dụ: set SQL_SERVER=.\\SQLEXPRESS)."
    )


def get_db():
    """Trả về đối tượng connection tới database vivuplan_db trong SQL Server."""
    conn_str = get_connection_string()
    return pyodbc.connect(conn_str)
