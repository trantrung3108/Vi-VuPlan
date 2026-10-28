-- =====================================================================
-- VivuPlan - Cơ sở dữ liệu SQL Server (schema.sql)
-- Hỗ trợ khởi tạo mới hoặc nâng cấp CSDL vivuplan_db tự động
-- =====================================================================

-- 0. Tạo database vivuplan_db nếu chưa tồn tại
IF NOT EXISTS (SELECT 1 FROM sys.databases WHERE name = 'vivuplan_db')
BEGIN
    CREATE DATABASE vivuplan_db;
END
GO

USE vivuplan_db;
GO

-- 1. Bảng người dùng (users)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'users' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.users (
        id              NVARCHAR(50)  NOT NULL PRIMARY KEY,
        full_name       NVARCHAR(100) NOT NULL,
        email           NVARCHAR(150) NOT NULL UNIQUE,
        password_hash   NVARCHAR(255) NOT NULL,
        phone           VARCHAR(20)   NULL,
        role            VARCHAR(10)   NOT NULL DEFAULT 'user',
        is_active       BIT           NOT NULL DEFAULT 1,
        last_login      DATETIME2     NULL,
        created_at      DATETIME2     DEFAULT SYSDATETIME(),
        avatar          NVARCHAR(500) NULL,
        preferred_style NVARCHAR(30)  NULL
    );
END
GO

-- Đảm bảo bảng users có đầy đủ cột mở rộng (avatar, preferred_style)
IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.users') AND name = 'avatar')
BEGIN
    ALTER TABLE dbo.users ADD avatar NVARCHAR(500) NULL;
END
GO

IF NOT EXISTS (SELECT 1 FROM sys.columns WHERE object_id = OBJECT_ID('dbo.users') AND name = 'preferred_style')
BEGIN
    ALTER TABLE dbo.users ADD preferred_style NVARCHAR(30) NULL;
END
GO

-- 2. Bảng danh mục địa điểm (categories)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'categories' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.categories (
        id    NVARCHAR(30)  NOT NULL PRIMARY KEY,
        name  NVARCHAR(100) NOT NULL,
        icon  VARCHAR(50)   NULL DEFAULT 'bi-geo-alt',
        color VARCHAR(20)   NULL DEFAULT '#0d6efd'
    );
END
GO

-- 3. Bảng điểm đến / tỉnh thành (destinations)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'destinations' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.destinations (
        id          NVARCHAR(50)   NOT NULL PRIMARY KEY,
        name        NVARCHAR(100)  NOT NULL,
        region      NVARCHAR(50)   NOT NULL,
        center_lat  DECIMAL(9, 7)  NOT NULL,
        center_lng  DECIMAL(10, 7) NOT NULL,
        description NVARCHAR(MAX)  NULL,
        created_at  DATETIME2      DEFAULT SYSDATETIME()
    );
END
GO

-- 4. Bảng địa điểm du lịch (places)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'places' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.places (
        id                 NVARCHAR(50)   NOT NULL PRIMARY KEY,
        destination_id     NVARCHAR(50)   NOT NULL,
        category_id        NVARCHAR(30)   NOT NULL,
        name               NVARCHAR(200)  NOT NULL,
        address            NVARCHAR(255)  NOT NULL,
        lat                DECIMAL(9, 7)  NOT NULL,
        lng                DECIMAL(10, 7) NOT NULL,
        cost               INT            NOT NULL DEFAULT 0,
        is_resort_5star    BIT            NOT NULL DEFAULT 0,
        season_suitability VARCHAR(50)    NOT NULL DEFAULT 'all',
        open_time          TIME           NOT NULL DEFAULT '07:30:00',
        close_time         TIME           NOT NULL DEFAULT '18:00:00',
        duration_minutes   INT            NOT NULL DEFAULT 90,
        rating             DECIMAL(3, 2)  NOT NULL DEFAULT 4.5,
        reviews_count      INT            NOT NULL DEFAULT 100,
        popularity         DECIMAL(3, 2)  NOT NULL DEFAULT 0.8,
        style_nature       DECIMAL(3, 2)  NOT NULL DEFAULT 0.0,
        style_history      DECIMAL(3, 2)  NOT NULL DEFAULT 0.0,
        style_cuisine      DECIMAL(3, 2)  NOT NULL DEFAULT 0.0,
        style_adventure    DECIMAL(3, 2)  NOT NULL DEFAULT 0.0,
        image_url          NVARCHAR(500)  NULL,
        description        NVARCHAR(MAX)  NULL,
        created_at         DATETIME2      DEFAULT SYSDATETIME(),
        CONSTRAINT fk_places_category FOREIGN KEY (category_id) REFERENCES dbo.categories (id),
        CONSTRAINT fk_places_destination FOREIGN KEY (destination_id) REFERENCES dbo.destinations (id)
    );
END
GO

-- 5. Bảng chuyến đi của người dùng (user_trips - đồng bộ từ web/localStorage)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'user_trips' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.user_trips (
        id            NVARCHAR(50)  NOT NULL PRIMARY KEY,
        user_id       NVARCHAR(50)  NOT NULL,
        title         NVARCHAR(255) NOT NULL,
        destination   NVARCHAR(150) NULL,
        start_date    NVARCHAR(20)  NULL,
        end_date      NVARCHAR(20)  NULL,
        budget        BIGINT        NOT NULL DEFAULT 0,
        days_count    INT           NOT NULL DEFAULT 0,
        places_count  INT           NOT NULL DEFAULT 0,
        total_cost    BIGINT        NOT NULL DEFAULT 0,
        trip_json     NVARCHAR(MAX) NULL,
        created_at    DATETIME2     DEFAULT SYSDATETIME(),
        updated_at    DATETIME2     DEFAULT SYSDATETIME(),
        CONSTRAINT fk_user_trips_user FOREIGN KEY (user_id)
            REFERENCES dbo.users (id) ON DELETE CASCADE
    );
    CREATE INDEX idx_user_trips_user ON dbo.user_trips (user_id);
END
GO

-- 6. Bảng lộ trình chi tiết (trips)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'trips' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.trips (
        id                   NVARCHAR(50)   NOT NULL PRIMARY KEY,
        user_id              NVARCHAR(50)   NULL DEFAULT 'guest',
        title                NVARCHAR(255)  NOT NULL,
        destination_id       NVARCHAR(50)   NOT NULL,
        start_point_name     NVARCHAR(150)  NOT NULL,
        start_lat            DECIMAL(9, 7)  NOT NULL,
        start_lng            DECIMAL(10, 7) NOT NULL,
        days_count           INT            NOT NULL DEFAULT 3,
        max_budget           INT            NOT NULL DEFAULT 3000000,
        season               VARCHAR(20)    NULL DEFAULT 'summer',
        style_nature_pct     INT            NULL DEFAULT 70,
        style_history_pct    INT            NULL DEFAULT 30,
        style_cuisine_pct    INT            NULL DEFAULT 0,
        style_adventure_pct  INT            NULL DEFAULT 0,
        total_cost           INT            NULL DEFAULT 0,
        total_distance_km    DECIMAL(6, 2)  NULL DEFAULT 0.0,
        total_travel_minutes INT            NULL DEFAULT 0,
        google_maps_link     NVARCHAR(MAX)  NULL,
        created_at           DATETIME2      DEFAULT SYSDATETIME(),
        CONSTRAINT fk_trips_destination FOREIGN KEY (destination_id) REFERENCES dbo.destinations (id)
    );
END
GO

-- 7. Bảng các ngày trong lộ trình (trip_days)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'trip_days' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.trip_days (
        id                 NVARCHAR(60)   NOT NULL PRIMARY KEY,
        trip_id            NVARCHAR(50)   NOT NULL,
        day_number         INT            NOT NULL,
        cluster_id         INT            NULL DEFAULT 0,
        cluster_name       NVARCHAR(150)  NULL,
        cluster_center_lat DECIMAL(9, 7)  NULL,
        cluster_center_lng DECIMAL(10, 7) NULL,
        day_distance_km    DECIMAL(6, 2)  NULL DEFAULT 0.0,
        day_travel_minutes INT            NULL DEFAULT 0,
        CONSTRAINT fk_trip_days_trip FOREIGN KEY (trip_id) REFERENCES dbo.trips (id) ON DELETE CASCADE
    );
END
GO

-- 8. Bảng chi tiết từng điểm dừng trong ngày (itinerary_items)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'itinerary_items' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.itinerary_items (
        id                       NVARCHAR(70)  NOT NULL PRIMARY KEY,
        day_id                   NVARCHAR(60)  NOT NULL,
        place_id                 NVARCHAR(50)  NOT NULL,
        order_index              INT           NOT NULL DEFAULT 0,
        arrive_time              TIME          NOT NULL,
        depart_time              TIME          NOT NULL,
        duration_minutes         INT           NOT NULL,
        travel_from_prev_minutes INT           NULL DEFAULT 0,
        distance_from_prev_km    DECIMAL(5, 2) NULL DEFAULT 0.0,
        notes                    NVARCHAR(255) NULL,
        CONSTRAINT fk_itinerary_items_day FOREIGN KEY (day_id) REFERENCES dbo.trip_days (id) ON DELETE CASCADE,
        CONSTRAINT fk_itinerary_items_place FOREIGN KEY (place_id) REFERENCES dbo.places (id)
    );
END
GO

-- 9. Bảng đánh giá của người dùng (user_ratings)
IF NOT EXISTS (SELECT 1 FROM sys.tables WHERE name = 'user_ratings' AND schema_id = SCHEMA_ID('dbo'))
BEGIN
    CREATE TABLE dbo.user_ratings (
        id         INT           IDENTITY(1,1) NOT NULL PRIMARY KEY,
        user_id    NVARCHAR(50)  NOT NULL,
        place_id   NVARCHAR(50)  NOT NULL,
        score      DECIMAL(2, 1) NOT NULL,
        created_at DATETIME2     DEFAULT SYSDATETIME(),
        CONSTRAINT fk_user_ratings_place FOREIGN KEY (place_id) REFERENCES dbo.places (id)
    );
END
GO

-- =====================================================================
-- DỮ LIỆU MẪU BAN ĐẦU (SEED DATA - NẾU CHƯA CÓ)
-- =====================================================================

-- Danh mục
IF NOT EXISTS (SELECT 1 FROM dbo.categories WHERE id = 'culture')
    INSERT INTO dbo.categories (id, name, icon, color) VALUES ('culture', N'Di tích & Lịch sử', 'bi-bank', '#d97706');
IF NOT EXISTS (SELECT 1 FROM dbo.categories WHERE id = 'entertainment')
    INSERT INTO dbo.categories (id, name, icon, color) VALUES ('entertainment', N'Vui chơi & Giải trí', 'bi-ticket-perforated', '#7c3aed');
IF NOT EXISTS (SELECT 1 FROM dbo.categories WHERE id = 'food')
    INSERT INTO dbo.categories (id, name, icon, color) VALUES ('food', N'Ẩm thực & Nhà hàng', 'bi-cup-hot', '#dc2626');
IF NOT EXISTS (SELECT 1 FROM dbo.categories WHERE id = 'hotel')
    INSERT INTO dbo.categories (id, name, icon, color) VALUES ('hotel', N'Khách sạn / Lưu trú', 'bi-building', '#2563eb');
IF NOT EXISTS (SELECT 1 FROM dbo.categories WHERE id = 'nature')
    INSERT INTO dbo.categories (id, name, icon, color) VALUES ('nature', N'Thiên nhiên & Nghỉ dưỡng', 'bi-tree', '#059669');
GO

-- Điểm đến
IF NOT EXISTS (SELECT 1 FROM dbo.destinations WHERE id = 'nghean')
    INSERT INTO dbo.destinations (id, name, region, center_lat, center_lng, description)
    VALUES ('nghean', N'Nghệ An', N'Bắc Trung Bộ', 18.6796, 105.6813, N'Quê hương Bác Hồ, biển Cửa Lò, đồi chè Thanh Chương và ẩm thực lươn xứ Nghệ.');
GO

-- Tài khoản Admin mặc định (mật khẩu: 123456)
IF NOT EXISTS (SELECT 1 FROM dbo.users WHERE email = 'admin@vivuplan.vn')
    INSERT INTO dbo.users (id, full_name, email, password_hash, role, is_active)
    VALUES ('admin-001', N'Quản trị viên', 'admin@vivuplan.vn',
            'scrypt:32768:8:1$yXG01i6T6s3e4qfH$b1bfaeec49a1d5a71ca9d2cfef2e987c2aa5b9b1836c8430a612140d7c3093ca0a83eeb59be249a5b6f00dbffc186fa5a0f5df7a19bb5a01bc1e3fcb59ae53a5',
            'admin', 1);
GO

-- 10 Địa điểm mẫu tại Nghệ An
IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'cua-lo-hotel')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('cua-lo-hotel', 'nghean', 'hotel', N'Khách sạn Biển Cửa Lò (3 sao)', N'Đường Bình Minh, Thị xã Cửa Lò, Nghệ An', 18.7963, 105.7289, 450000, 0, 'all', '14:00:00', '23:59:00', 60, 4.6, 620, 0.90, 0.8, 0.1, 0.2, 0.3);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'chua-dai-tue')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('chua-dai-tue', 'nghean', 'culture', N'Chùa Đại Tuệ', N'Dãy núi Đại Huệ, Nam Anh, Nam Đàn', 18.7351, 105.5342, 20000, 0, 'all', '06:00:00', '18:30:00', 90, 4.8, 310, 0.82, 0.6, 0.8, 0.1, 0.4);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'de-cau-don')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('de-cau-don', 'nghean', 'food', N'Nhà hàng Dê Cầu Đòn Nam Đàn', N'Quốc lộ 46A, Nam Đàn, Nghệ An', 18.7035, 105.5684, 180000, 0, 'all', '10:30:00', '21:00:00', 75, 4.7, 480, 0.85, 0.1, 0.4, 0.9, 0.2);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'kim-lien')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('kim-lien', 'nghean', 'culture', N'Khu di tích Kim Liên', N'Xã Kim Liên, Huyện Nam Đàn, Nghệ An', 18.7012, 105.5562, 30000, 0, 'all', '07:30:00', '17:30:00', 120, 4.9, 1250, 0.98, 0.2, 0.9, 0.1, 0.2);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'lan-chau')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('lan-chau', 'nghean', 'nature', N'Đảo Lan Châu & Bãi biển Cửa Lò', N'Phía bắc bãi biển Cửa Lò, Nghệ An', 18.8123, 105.7335, 50000, 0, 'summer', '06:00:00', '19:00:00', 120, 4.7, 890, 0.92, 0.9, 0.2, 0.4, 0.6);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'muong-thanh-safari')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('muong-thanh-safari', 'nghean', 'nature', N'Khu sinh thái Mường Thanh Diễn Lâm (Safari)', N'Xã Diễn Lâm, Huyện Diễn Châu, Nghệ An', 19.0125, 105.5123, 250000, 0, 'all', '08:00:00', '17:30:00', 180, 4.7, 650, 0.89, 0.9, 0.1, 0.4, 0.8);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'quang-trung-temple')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('quang-trung-temple', 'nghean', 'culture', N'Đền thờ Vua Quang Trung (Núi Quyết)', N'Dũng Quyết, Trung Đô, TP. Vinh, Nghệ An', 18.6492, 105.6881, 20000, 0, 'all', '07:00:00', '18:00:00', 90, 4.6, 320, 0.78, 0.7, 0.85, 0.1, 0.4);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'sup-luon-ba-lieu')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('sup-luon-ba-lieu', 'nghean', 'food', N'Súp Lươn & Cháo Lươn Xứ Nghệ', N'87 Mai Hắc Đế, TP. Vinh, Nghệ An', 18.6882, 105.6723, 60000, 0, 'all', '06:30:00', '20:30:00', 50, 4.8, 980, 0.94, 0.1, 0.3, 0.95, 0.2);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'thanh-chuong-tea')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('thanh-chuong-tea', 'nghean', 'nature', N'Đảo Chè Thanh Chương', N'Xã Thanh An, Huyện Thanh Chương, Nghệ An', 18.7123, 105.2891, 120000, 0, 'all', '07:00:00', '17:30:00', 150, 4.8, 810, 0.91, 0.95, 0.1, 0.2, 0.7);

IF NOT EXISTS (SELECT 1 FROM dbo.places WHERE id = 'vinpearl-cua-hoi')
    INSERT INTO dbo.places (id, destination_id, category_id, name, address, lat, lng, cost, is_resort_5star, season_suitability, open_time, close_time, duration_minutes, rating, reviews_count, popularity, style_nature, style_history, style_cuisine, style_adventure)
    VALUES ('vinpearl-cua-hoi', 'nghean', 'entertainment', N'Vinpearl Cửa Hội Resort (5 sao)', N'Bình Minh, Hải Hòa, Cửa Lò', 18.7612, 105.7481, 1800000, 1, 'summer', '06:00:00', '22:00:00', 180, 4.9, 750, 0.95, 0.95, 0.1, 0.7, 0.5);
GO
