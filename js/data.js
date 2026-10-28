/**
 * VivuPlan - Dữ liệu mẫu và cơ sở dữ liệu các điểm đến du lịch Việt Nam
 */

// Danh mục hoạt động du lịch
const CATEGORIES = {
    food: { id: 'food', label: 'Ăn uống / Cà phê', color: '#f97316', icon: 'utensils', badgeClass: 'bg-orange-100 text-orange-700 border-orange-200' },
    sightseeing: { id: 'sightseeing', label: 'Tham quan / Danh lam', color: '#0284c7', icon: 'camera', badgeClass: 'bg-sky-100 text-sky-700 border-sky-200' },
    hotel: { id: 'hotel', label: 'Khách sạn / Lưu trú', color: '#8b5cf6', icon: 'bed', badgeClass: 'bg-purple-100 text-purple-700 border-purple-200' },
    activity: { id: 'activity', label: 'Hoạt động / Check-in', color: '#10b981', icon: 'sparkles', badgeClass: 'bg-emerald-100 text-emerald-700 border-emerald-200' },
    transport: { id: 'transport', label: 'Di chuyển / Vé xe', color: '#64748b', icon: 'car', badgeClass: 'bg-slate-100 text-slate-700 border-slate-200' },
    shopping: { id: 'shopping', label: 'Mua sắm / Chợ', color: '#ec4899', icon: 'shopping-bag', badgeClass: 'bg-pink-100 text-pink-700 border-pink-200' }
};

// Danh sách các điểm xuất phát phổ biến (Start Points)
const STARTING_POINTS = [
    { id: 'vinh_station', name: 'Ga Vinh (Nghệ An)', lat: 18.6795, lng: 105.6706, city: 'Nghệ An' },
    { id: 'vinh_airport', name: 'Sân bay Quốc tế Vinh', lat: 18.7276, lng: 105.6707, city: 'Nghệ An' },
    { id: 'vinh_bus', name: 'Bến xe Vinh Mới', lat: 18.7188, lng: 105.6482, city: 'Nghệ An' },
    { id: 'hanoi_station', name: 'Ga Hà Nội', lat: 21.0245, lng: 105.8412, city: 'Hà Nội' },
    { id: 'noibai_airport', name: 'Sân bay Nội Bài', lat: 21.2187, lng: 105.8042, city: 'Hà Nội' },
    { id: 'danang_station', name: 'Ga Đà Nẵng', lat: 16.0682, lng: 108.2144, city: 'Đà Nẵng' },
    { id: 'danang_airport', name: 'Sân bay Quốc tế Đà Nẵng', lat: 16.0538, lng: 108.1993, city: 'Đà Nẵng' },
    { id: 'dalat_bus', name: 'Bến xe Liên Tỉnh Đà Lạt', lat: 11.9284, lng: 108.4442, city: 'Đà Lạt' },
    { id: 'saigon_airport', name: 'Sân bay Tân Sơn Nhất (TP.HCM)', lat: 10.8185, lng: 106.6588, city: 'TP.HCM' },
    { id: 'phuquoc_airport', name: 'Sân bay Quốc tế Phú Quốc', lat: 10.1689, lng: 103.9931, city: 'Phú Quốc' },
    { id: 'hagiang_city', name: 'Cột Mốc Km0 Hà Giang', lat: 22.8230, lng: 104.9840, city: 'Hà Giang' },
    { id: 'sapa_center', name: 'Nhà thờ Đá Sa Pa', lat: 22.3350, lng: 103.8420, city: 'Sa Pa' }
];

// Danh sách 34 đơn vị hành chính cấp tỉnh Việt Nam (6 Thành phố trực thuộc Trung ương + 28 Tỉnh)
const VIETNAM_ADMIN_UNITS = [
    // 6 Thành phố trực thuộc Trung ương
    { name: 'Hà Nội', type: 'city', lat: 21.0285, lng: 105.8542, destKey: 'hanoi' },
    { name: 'Huế', type: 'city', lat: 16.4637, lng: 107.5909, destKey: 'hue' },
    { name: 'Hải Phòng', type: 'city', lat: 20.8449, lng: 106.6881, destKey: 'halong' },
    { name: 'Đà Nẵng', type: 'city', lat: 16.0544, lng: 108.2022, destKey: 'danang' },
    { name: 'TP. Hồ Chí Minh', type: 'city', lat: 10.8231, lng: 106.6297, destKey: 'saigon' },
    { name: 'Cần Thơ', type: 'city', lat: 10.0452, lng: 105.7469, destKey: 'custom' },

    // 28 Tỉnh
    { name: 'An Giang', type: 'province', lat: 10.3864, lng: 105.4352, destKey: 'phuquoc' },
    { name: 'Bắc Ninh', type: 'province', lat: 21.1861, lng: 106.0763, destKey: 'hanoi' },
    { name: 'Cà Mau', type: 'province', lat: 9.1768, lng: 105.1524, destKey: 'custom' },
    { name: 'Cao Bằng', type: 'province', lat: 22.6657, lng: 106.2579, destKey: 'hagiang' },
    { name: 'Đắk Lắk', type: 'province', lat: 12.6662, lng: 108.0378, destKey: 'dalat' },
    { name: 'Điện Biên', type: 'province', lat: 21.3860, lng: 103.0230, destKey: 'sapa' },
    { name: 'Đồng Nai', type: 'province', lat: 10.9465, lng: 106.8427, destKey: 'saigon' },
    { name: 'Đồng Tháp', type: 'province', lat: 10.4602, lng: 105.6329, destKey: 'custom' },
    { name: 'Gia Lai', type: 'province', lat: 13.9833, lng: 108.0000, destKey: 'quynhon' },
    { name: 'Hà Tĩnh', type: 'province', lat: 18.3428, lng: 105.9057, destKey: 'nghean' },
    { name: 'Hưng Yên', type: 'province', lat: 20.6464, lng: 106.0511, destKey: 'hanoi' },
    { name: 'Khánh Hòa', type: 'province', lat: 12.2388, lng: 109.1967, destKey: 'nhatrang' },
    { name: 'Lai Châu', type: 'province', lat: 22.3964, lng: 103.4582, destKey: 'sapa' },
    { name: 'Lâm Đồng', type: 'province', lat: 11.9404, lng: 108.4583, destKey: 'dalat' },
    { name: 'Lạng Sơn', type: 'province', lat: 21.8537, lng: 106.7615, destKey: 'hagiang' },
    { name: 'Lào Cai', type: 'province', lat: 22.3380, lng: 103.8448, destKey: 'sapa' },
    { name: 'Nghệ An', type: 'province', lat: 18.6795, lng: 105.6706, destKey: 'nghean' },
    { name: 'Ninh Bình', type: 'province', lat: 20.2506, lng: 105.9745, destKey: 'hanoi' },
    { name: 'Phú Thọ', type: 'province', lat: 21.3227, lng: 105.4020, destKey: 'hanoi' },
    { name: 'Quảng Ngãi', type: 'province', lat: 15.1205, lng: 108.7923, destKey: 'danang' },
    { name: 'Quảng Ninh', type: 'province', lat: 20.9505, lng: 107.0734, destKey: 'halong' },
    { name: 'Quảng Trị', type: 'province', lat: 16.8163, lng: 107.1003, destKey: 'hue' },
    { name: 'Sơn La', type: 'province', lat: 21.3256, lng: 103.9188, destKey: 'sapa' },
    { name: 'Tây Ninh', type: 'province', lat: 11.3100, lng: 106.0983, destKey: 'saigon' },
    { name: 'Thái Nguyên', type: 'province', lat: 21.5672, lng: 105.8252, destKey: 'hanoi' },
    { name: 'Thanh Hóa', type: 'province', lat: 19.8067, lng: 105.7852, destKey: 'nghean' },
    { name: 'Tuyên Quang', type: 'province', lat: 22.8230, lng: 104.9840, destKey: 'hagiang' },
    { name: 'Vĩnh Long', type: 'province', lat: 10.2537, lng: 105.9722, destKey: 'custom' }
];

// Cơ sở dữ liệu các điểm đến nổi tiếng tại Việt Nam (kèm tọa độ GPS thật để hiển thị map và thuật toán AI)
const POPULAR_DESTINATIONS = {
    nghean: {
        name: 'Nghệ An (Vinh - Nam Đàn - Cửa Lò)',
        center: [18.7300, 105.6500],
        zoom: 11,
        coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        weather: { temp: '25°C - 31°C', note: 'Nắng ấm miền Trung, gió biển Cửa Lò dễ chịu' },
        defaultStartPoint: { name: 'Ga Vinh', lat: 18.6795, lng: 105.6706 },
        places: [
            {
                id: 'na-1',
                name: 'Khu di tích Kim Liên (Nam Đàn - Quê Bác)',
                category: 'sightseeing',
                lat: 18.6976,
                lng: 105.5492,
                cost: 0,
                rating: 4.9,
                popularity: 99,
                style: { natureRelax: 0.2, historyCulture: 0.95, foodie: 0.1, checkin: 0.6 },
                season: ['all'],
                isResort5Star: false,
                openTime: '07:30',
                closeTime: '17:00',
                durationMinutes: 120,
                note: 'Tham quan làng Sen, làng Hoàng Trù và nghe thuyết minh về tuổi thơ của Chủ tịch Hồ Chí Minh.'
            },
            {
                id: 'na-2',
                name: 'Nhà hàng Dê Cầu Đòn Nam Đàn',
                category: 'food',
                lat: 18.6912,
                lng: 105.5410,
                cost: 180000,
                rating: 4.7,
                popularity: 88,
                style: { natureRelax: 0.1, historyCulture: 0.2, foodie: 0.95, checkin: 0.3 },
                season: ['all'],
                isResort5Star: false,
                openTime: '10:30',
                closeTime: '21:00',
                durationMinutes: 75,
                note: 'Ăn trưa đặc sản thịt dê Cầu Đòn nướng tảng thơm lừng, xào lăn, cháo dê Nam Đàn.'
            },
            {
                id: 'na-3',
                name: 'Bãi biển Cửa Lò & Nhận phòng khách sạn',
                category: 'hotel',
                lat: 18.8078,
                lng: 105.7289,
                cost: 650000,
                rating: 4.6,
                popularity: 95,
                style: { natureRelax: 0.88, historyCulture: 0.1, foodie: 0.6, checkin: 0.8 },
                season: ['summer'],
                isResort5Star: false,
                openTime: '14:00',
                closeTime: '23:59',
                durationMinutes: 60,
                note: 'Chiều di chuyển về Cửa Lò nhận phòng nghỉ ngơi, tắm biển bãi tắm chính nước trong cát mịn.'
            },
            {
                id: 'na-4',
                name: 'Đảo Lan Châu & Thưởng thức Hải sản Cửa Lò',
                category: 'food',
                lat: 18.8236,
                lng: 105.7175,
                cost: 250000,
                rating: 4.8,
                popularity: 93,
                style: { natureRelax: 0.8, historyCulture: 0.2, foodie: 0.9, checkin: 0.85 },
                season: ['summer'],
                isResort5Star: false,
                openTime: '16:00',
                closeTime: '22:00',
                durationMinutes: 120,
                note: 'Ngắm hoàng hôn trên đảo Lan Châu, thưởng thức mực nhảy hấp sả, tôm cua ghẹ tươi rói.'
            },
            {
                id: 'na-5',
                name: 'Đồi Chè Thanh Chương (Đảo Chè)',
                category: 'activity',
                lat: 18.7490,
                lng: 105.2891,
                cost: 100000,
                rating: 4.8,
                popularity: 94,
                style: { natureRelax: 0.95, historyCulture: 0.1, foodie: 0.2, checkin: 0.95 },
                season: ['all'],
                isResort5Star: false,
                openTime: '07:00',
                closeTime: '17:30',
                durationMinutes: 150,
                note: 'Đi thuyền trên đập nước ngắm các ốc đảo chè xanh bạt ngàn tuyệt đẹp giữa hồ.'
            },
            {
                id: 'na-6',
                name: 'Khu sinh thái Mường Thanh Diễn Lâm (Safari)',
                category: 'activity',
                lat: 19.0435,
                lng: 105.4746,
                cost: 250000,
                rating: 4.7,
                popularity: 90,
                style: { natureRelax: 0.9, historyCulture: 0.1, foodie: 0.4, checkin: 0.85 },
                season: ['all'],
                isResort5Star: false,
                openTime: '08:00',
                closeTime: '17:00',
                durationMinutes: 180,
                note: 'Khám phá vườn thú hoang dã safari lớn nhất miền Bắc, công viên nước và khu tắm bùn khoáng.'
            },
            {
                id: 'na-7',
                name: 'Đền thờ Vua Quang Trung (Núi Dũng Quyết)',
                category: 'sightseeing',
                lat: 18.6477,
                lng: 105.6983,
                cost: 0,
                rating: 4.7,
                popularity: 86,
                style: { natureRelax: 0.5, historyCulture: 0.92, foodie: 0.1, checkin: 0.75 },
                season: ['all'],
                isResort5Star: false,
                openTime: '07:00',
                closeTime: '17:30',
                durationMinutes: 90,
                note: 'Di tích Phượng Hoàng Trung Đô, đứng trên đỉnh núi ngắm toàn cảnh sông Lam núi Hồng và TP. Vinh.'
            },
            {
                id: 'na-8',
                name: 'Súp Lươn & Cháo Lươn Bà Liễu TP. Vinh',
                category: 'food',
                lat: 18.6728,
                lng: 105.6811,
                cost: 55000,
                rating: 4.9,
                popularity: 98,
                style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.99, checkin: 0.4 },
                season: ['all'],
                isResort5Star: false,
                openTime: '06:00',
                closeTime: '21:00',
                durationMinutes: 45,
                note: 'Thưởng thức súp lươn cay nồng chuẩn vị xứ Nghệ ăn kèm bánh mì giòn hoặc bánh mướt nóng.'
            },
            {
                id: 'na-9',
                name: 'Mộ Bà Hoàng Thị Loan (Thân mẫu Bác Hồ)',
                category: 'sightseeing',
                lat: 18.6835,
                lng: 105.5841,
                cost: 0,
                rating: 4.8,
                popularity: 88,
                style: { natureRelax: 0.4, historyCulture: 0.9, foodie: 0.1, checkin: 0.5 },
                season: ['all'],
                isResort5Star: false,
                openTime: '07:30',
                closeTime: '17:00',
                durationMinutes: 60,
                note: 'Khu lăng mộ nằm trên lưng chừng núi Động Tranh uy nghiêm, thanh tịnh.'
            },
            {
                id: 'na-10',
                name: 'Vinpearl Discovery Cửa Hội (Resort 5 sao)',
                category: 'hotel',
                lat: 18.7842,
                lng: 105.7483,
                cost: 2500000,
                rating: 4.8,
                popularity: 91,
                style: { natureRelax: 0.98, historyCulture: 0.1, foodie: 0.5, checkin: 0.9 },
                season: ['summer'],
                isResort5Star: true,
                openTime: '14:00',
                closeTime: '23:59',
                durationMinutes: 60,
                note: 'Khu nghỉ dưỡng 5 sao cao cấp ven biển Cửa Hội (bị lọc bỏ nếu người dùng chọn ngân sách thấp).'
            }
        ]
    },
    dalat: {
        name: 'Đà Lạt',
        center: [11.9404, 108.4583],
        zoom: 13,
        coverImage: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?auto=format&fit=crop&w=1200&q=80',
        weather: { temp: '16°C - 24°C', note: 'Se lạnh buổi sáng & tối, có nắng nhẹ ban ngày' },
        defaultStartPoint: { name: 'Bến xe Liên Tỉnh Đà Lạt', lat: 11.9284, lng: 108.4442 },
        places: [
            // Khách sạn / Lưu trú
            { id: 'dl-h1', name: 'Khách sạn Colline Đà Lạt (4 sao trung tâm)', category: 'hotel', lat: 11.9425, lng: 108.4385, cost: 950000, rating: 4.9, popularity: 98, style: { natureRelax: 0.6, historyCulture: 0.3, foodie: 0.5, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn 4 sao hiện đại ngay chợ Đà Lạt, view thành phố siêu đẹp.' },
            { id: 'dl-h2', name: 'Terracotta Hotel & Resort Đà Lạt (Hồ Tuyền Lâm)', category: 'hotel', lat: 11.8950, lng: 108.4390, cost: 1200000, rating: 4.8, popularity: 96, style: { natureRelax: 0.98, historyCulture: 0.2, foodie: 0.3, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Resort bên bờ hồ Tuyền Lâm giữa rừng thông bạt ngàn yên bình.' },
            { id: 'dl-h3', name: 'Nhà Của Nắng Homestay Đà Lạt', category: 'hotel', lat: 11.9390, lng: 108.4550, cost: 450000, rating: 4.7, popularity: 92, style: { natureRelax: 0.9, historyCulture: 0.1, foodie: 0.2, checkin: 0.92 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Homestay phong cách mộc mạc ấm cúng, view thung lũng thông xanh.' },
            // Ăn uống / Nhà hàng đặc sản
            { id: 'dl-7', name: 'Bánh Mì Xíu Mại Hoàng Diệu', category: 'food', lat: 11.9458, lng: 108.4312, cost: 35000, rating: 4.8, popularity: 94, style: { natureRelax: 0.1, historyCulture: 0.2, foodie: 0.98, checkin: 0.4 }, season: ['all'], openTime: '06:00', closeTime: '11:00', durationMinutes: 45, note: 'Ăn sáng bánh mì xíu mại chén nóng hổi đặc sản phố núi kèm sữa đậu nành.' },
            { id: 'dl-8', name: 'Lẩu Bò Quán Gỗ (Ba Toa)', category: 'food', lat: 11.9392, lng: 108.4311, cost: 200000, rating: 4.7, popularity: 96, style: { natureRelax: 0.1, historyCulture: 0.2, foodie: 0.97, checkin: 0.5 }, season: ['all'], openTime: '10:00', closeTime: '22:00', durationMinutes: 75, note: 'Lẩu bò đậm đà, quán gỗ xưa nổi tiếng đông khách bậc nhất Đà Lạt.' },
            { id: 'dl-f1', name: 'Lẩu Gà Lá É Tao Ngộ (Đường 3/4)', category: 'food', lat: 11.9320, lng: 108.4410, cost: 200000, rating: 4.8, popularity: 97, style: { natureRelax: 0.1, historyCulture: 0.2, foodie: 0.99, checkin: 0.6 }, season: ['all'], openTime: '08:00', closeTime: '22:00', durationMinutes: 75, note: 'Gà ta thả vườn ngọt thịt, lá é cay nồng ấm bụng giữa tiết trời se lạnh.' },
            { id: 'dl-3', name: 'Tiệm Cà Phê Túi Mơ To', category: 'food', lat: 11.9542, lng: 108.4821, cost: 75000, rating: 4.8, popularity: 95, style: { natureRelax: 0.85, historyCulture: 0.1, foodie: 0.85, checkin: 0.98 }, season: ['all'], openTime: '07:00', closeTime: '21:30', durationMinutes: 90, note: 'Vườn cúc họa mi và view thung lũng lồng kính siêu đẹp ngắm hoàng hôn.' },
            { id: 'dl-f2', name: 'Bánh Ướt Lòng Gà Long', category: 'food', lat: 11.9460, lng: 108.4360, cost: 45000, rating: 4.7, popularity: 93, style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.96, checkin: 0.4 }, season: ['all'], openTime: '07:00', closeTime: '19:00', durationMinutes: 45, note: 'Bánh ướt mềm dẻo, lòng gà xé phay giòn dai chấm nước mắm chua ngọt.' },
            { id: 'dl-f3', name: 'Quán Nướng Ngói Cu Đức', category: 'food', lat: 11.9470, lng: 108.4330, cost: 180000, rating: 4.7, popularity: 94, style: { natureRelax: 0.1, historyCulture: 0.2, foodie: 0.95, checkin: 0.5 }, season: ['all'], openTime: '16:00', closeTime: '23:00', durationMinutes: 90, note: 'Thịt bò, thịt heo nướng trên ngói xèo xèo thơm nức mũi.' },
            { id: 'dl-f4', name: 'Nem Nướng Bà Hùng', category: 'food', lat: 11.9482, lng: 108.4350, cost: 65000, rating: 4.7, popularity: 92, style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.96, checkin: 0.4 }, season: ['all'], openTime: '10:00', closeTime: '21:00', durationMinutes: 60, note: 'Nem nướng nóng hổi, nước chấm tương đậu phộng gia truyền béo ngậy.' },
            // Điểm tham quan / Check-in
            { id: 'dl-1', name: 'Quảng trường Lâm Viên', category: 'sightseeing', lat: 11.9366, lng: 108.4452, cost: 0, rating: 4.7, popularity: 96, style: { natureRelax: 0.5, historyCulture: 0.3, foodie: 0.2, checkin: 0.95 }, season: ['all'], openTime: '06:00', closeTime: '22:00', durationMinutes: 90, note: 'Check-in nụ hoa Atiso và hoa dã quỳ khổng lồ bên hồ Xuân Hương.' },
            { id: 'dl-5', name: 'Đồi Chè Cầu Đất (Săn Mây)', category: 'activity', lat: 11.8596, lng: 108.5714, cost: 100000, rating: 4.9, popularity: 97, style: { natureRelax: 0.98, historyCulture: 0.1, foodie: 0.3, checkin: 0.99 }, season: ['all'], openTime: '05:00', closeTime: '17:00', durationMinutes: 150, note: 'Khởi hành sớm để ngắm biển mây bồng bềnh và đồi chè xanh mướt.' },
            { id: 'dl-6', name: 'Thác Datanla (Trượt máng)', category: 'activity', lat: 11.9029, lng: 108.4497, cost: 250000, rating: 4.7, popularity: 92, style: { natureRelax: 0.8, historyCulture: 0.1, foodie: 0.1, checkin: 0.85 }, season: ['all'], openTime: '07:30', closeTime: '17:00', durationMinutes: 120, note: 'Trải nghiệm máng trượt xuyên rừng thông dài nhất Đông Nam Á.' },
            { id: 'dl-2', name: 'Ga Đà Lạt cổ kính', category: 'sightseeing', lat: 11.9419, lng: 108.4549, cost: 50000, rating: 4.6, popularity: 93, style: { natureRelax: 0.2, historyCulture: 0.9, foodie: 0.1, checkin: 0.9 }, season: ['all'], openTime: '07:30', closeTime: '17:00', durationMinutes: 60, note: 'Nhà ga cổ kính nhất Đông Dương với đầu máy xe lửa hơi nước cổ.' },
            { id: 'dl-9', name: 'Khu du lịch Langbiang', category: 'sightseeing', lat: 12.0465, lng: 108.4358, cost: 150000, rating: 4.6, popularity: 89, style: { natureRelax: 0.9, historyCulture: 0.4, foodie: 0.2, checkin: 0.8 }, season: ['all'], openTime: '07:00', closeTime: '17:00', durationMinutes: 150, note: 'Lên đỉnh radar bằng xe jeep ngắm toàn cảnh thung lũng Đà Lạt.' },
            { id: 'dl-a1', name: 'Hồ Tuyền Lâm & Thiền Viện Trúc Lâm', category: 'sightseeing', lat: 11.9040, lng: 108.4350, cost: 0, rating: 4.8, popularity: 95, style: { natureRelax: 0.95, historyCulture: 0.85, foodie: 0.1, checkin: 0.9 }, season: ['all'], openTime: '06:00', closeTime: '18:00', durationMinutes: 120, note: 'Chốn thanh tịnh giữa ngàn thông xanh, đi cáp treo hoặc du thuyền ngắm hồ.' },
            { id: 'dl-4', name: 'Chợ Đêm Đà Lạt', category: 'shopping', lat: 11.9427, lng: 108.4373, cost: 150000, rating: 4.5, popularity: 98, style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.95, checkin: 0.8 }, season: ['all'], openTime: '18:00', closeTime: '23:30', durationMinutes: 120, note: 'Thưởng thức bánh tráng nướng, sữa đậu nành nóng, mua đặc sản mứt dâu tây.' }
        ]
    },
    danang: {
        name: 'Đà Nẵng & Hội An',
        center: [16.0544, 108.2022],
        zoom: 12,
        coverImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80',
        weather: { temp: '26°C - 32°C', note: 'Nắng ấm, biển trong xanh tuyệt đẹp' },
        defaultStartPoint: { name: 'Ga Đà Nẵng', lat: 16.0682, lng: 108.2144 },
        places: [
            // Khách sạn / Lưu trú
            { id: 'dn-h1', name: 'Khách sạn Novotel Danang Premier Han River', category: 'hotel', lat: 16.0760, lng: 108.2230, cost: 1400000, rating: 4.9, popularity: 98, style: { natureRelax: 0.7, historyCulture: 0.3, foodie: 0.5, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn 5 sao bờ tây sông Hàn, ngắm toàn cảnh cầu quay và pháo hoa rực rỡ.' },
            { id: 'dn-h2', name: 'Khách sạn Belle Maison Parosand Đà Nẵng (Mặt biển Mỹ Khê)', category: 'hotel', lat: 16.0610, lng: 108.2450, cost: 900000, rating: 4.8, popularity: 96, style: { natureRelax: 0.95, historyCulture: 0.2, foodie: 0.4, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn 4 sao sát biển Mỹ Khê với bể bơi vô cực view biển đại dương.' },
            { id: 'dn-h3', name: 'Khách sạn Little Riverside Hội An Luxury Hotel', category: 'hotel', lat: 15.8770, lng: 108.3340, cost: 1100000, rating: 4.9, popularity: 95, style: { natureRelax: 0.8, historyCulture: 0.9, foodie: 0.4, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Boutique ven sông Hoài thơ mộng, kiến trúc Đông Dương hoài cổ.' },
            // Ăn uống / Nhà hàng đặc sản
            { id: 'dn-7', name: 'Mì Quảng Bà Mua Đà Nẵng', category: 'food', lat: 16.0573, lng: 108.2185, cost: 50000, rating: 4.8, popularity: 92, style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.96, checkin: 0.4 }, season: ['all'], openTime: '06:30', closeTime: '22:00', durationMinutes: 45, note: 'Mì Quảng ếch, tôm thịt chuẩn vị miền Trung nước dùng thanh ngọt.' },
            { id: 'dn-f1', name: 'Bánh Xèo Tôm Nhảy Bà Dưỡng', category: 'food', lat: 16.0580, lng: 108.2160, cost: 65000, rating: 4.8, popularity: 95, style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.98, checkin: 0.5 }, season: ['all'], openTime: '09:00', closeTime: '21:30', durationMinutes: 60, note: 'Bánh xèo giòn rụm, nem lụi nướng than hoa chấm nước sốt gan đậu phộng thần thánh.' },
            { id: 'dn-f2', name: 'Hải Sản Năm Đảnh Quán', category: 'food', lat: 16.0950, lng: 108.2610, cost: 180000, rating: 4.7, popularity: 96, style: { natureRelax: 0.3, historyCulture: 0.1, foodie: 0.99, checkin: 0.5 }, season: ['all'], openTime: '10:00', closeTime: '21:00', durationMinutes: 90, note: 'Hải sản tươi sống giá bình dân, ghẹ rang me, ốc hương sốt bơ tỏi nức tiếng.' },
            { id: 'dn-6', name: 'Bánh Mì Phượng Hội An', category: 'food', lat: 15.8779, lng: 108.3323, cost: 40000, rating: 4.7, popularity: 95, style: { natureRelax: 0.1, historyCulture: 0.3, foodie: 0.98, checkin: 0.6 }, season: ['all'], openTime: '06:30', closeTime: '21:30', durationMinutes: 45, note: 'Bánh mì trứ danh thế giới với nước sốt pate đặc biệt và rau thơm Trà Quế.' },
            { id: 'dn-f3', name: 'Cơm Gà Bà Buội Hội An', category: 'food', lat: 15.8790, lng: 108.3310, cost: 60000, rating: 4.8, popularity: 94, style: { natureRelax: 0.1, historyCulture: 0.5, foodie: 0.97, checkin: 0.5 }, season: ['all'], openTime: '10:30', closeTime: '20:30', durationMinutes: 60, note: 'Cơm gà hạt dẻo vàng óng nấu từ nước luộc gà ta xé bóp gỏi hành tây giòn ngọt.' },
            // Điểm tham quan / Check-in
            { id: 'dn-4', name: 'Bà Nà Hills (Cầu Vàng)', category: 'activity', lat: 15.9988, lng: 107.9961, cost: 950000, rating: 4.9, popularity: 99, style: { natureRelax: 0.8, historyCulture: 0.3, foodie: 0.5, checkin: 0.99 }, season: ['all'], openTime: '08:00', closeTime: '17:30', durationMinutes: 300, note: 'Check-in bàn tay khổng lồ và Làng Pháp trên đỉnh núi Chúa mây vờn.' },
            { id: 'dn-5', name: 'Phố Cổ Hội An', category: 'sightseeing', lat: 15.8801, lng: 108.3275, cost: 120000, rating: 4.9, popularity: 100, style: { natureRelax: 0.5, historyCulture: 0.98, foodie: 0.9, checkin: 0.98 }, season: ['all'], openTime: '07:00', closeTime: '22:00', durationMinutes: 180, note: 'Đi bộ ngắm phố cổ đèn lồng, thả hoa đăng lung linh trên sông Hoài.' },
            { id: 'dn-1', name: 'Bán Đảo Sơn Trà & Chùa Linh Ứng', category: 'sightseeing', lat: 16.1002, lng: 108.2774, cost: 0, rating: 4.8, popularity: 97, style: { natureRelax: 0.7, historyCulture: 0.85, foodie: 0.1, checkin: 0.85 }, season: ['all'], openTime: '06:00', closeTime: '18:00', durationMinutes: 120, note: 'Tượng Phật Bà Quan Âm cao 67m hướng ra biển lớn bình yên.' },
            { id: 'dn-2', name: 'Bãi Biển Mỹ Khê', category: 'activity', lat: 16.0592, lng: 108.2464, cost: 0, rating: 4.9, popularity: 99, style: { natureRelax: 0.95, historyCulture: 0.1, foodie: 0.4, checkin: 0.9 }, season: ['summer'], openTime: '05:00', closeTime: '22:00', durationMinutes: 120, note: 'Một trong những bãi biển quyến rũ nhất hành tinh cát trắng nước êm.' },
            { id: 'dn-3', name: 'Cầu Rồng & Cầu Tình Yêu', category: 'sightseeing', lat: 16.0611, lng: 108.2268, cost: 0, rating: 4.8, popularity: 98, style: { natureRelax: 0.4, historyCulture: 0.3, foodie: 0.3, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Xem rồng phun lửa và nước vào 21:00 thứ 7, chủ nhật.' },
            { id: 'dn-8', name: 'Chợ Hàn Đà Nẵng', category: 'shopping', lat: 16.0694, lng: 108.2241, cost: 200000, rating: 4.6, popularity: 91, style: { natureRelax: 0.1, historyCulture: 0.4, foodie: 0.85, checkin: 0.5 }, season: ['all'], openTime: '06:00', closeTime: '19:00', durationMinutes: 90, note: 'Mua quà lưu niệm, hải sản khô mực rim me, chả bò Đà Nẵng.' }
        ]
    },
    phuquoc: {
        name: 'Phú Quốc',
        center: [10.2289, 103.9572],
        zoom: 11,
        coverImage: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=1200&q=80',
        weather: { temp: '27°C - 31°C', note: 'Gió biển mát mẻ, hoàng hôn rực rỡ' },
        defaultStartPoint: { name: 'Sân bay Quốc tế Phú Quốc', lat: 10.1689, lng: 103.9931 },
        places: [
            // Khách sạn / Lưu trú
            { id: 'pq-h1', name: 'Vinpearl Resort & Spa Phú Quốc (Bãi Dài)', category: 'hotel', lat: 10.3340, lng: 103.8550, cost: 1600000, rating: 4.9, popularity: 98, style: { natureRelax: 0.9, historyCulture: 0.2, foodie: 0.5, checkin: 0.96 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Resort 5 sao đẳng cấp quốc tế tại Bắc đảo cạnh Grand World và Safari.' },
            { id: 'pq-h2', name: 'Sol by Meliá Phú Quốc Resort', category: 'hotel', lat: 10.1650, lng: 103.9680, cost: 1200000, rating: 4.8, popularity: 95, style: { natureRelax: 0.95, historyCulture: 0.1, foodie: 0.4, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Resort phong cách Địa Trung Hải bên bờ biển Bãi Trường ngắm hoàng hôn cực phẩm.' },
            { id: 'pq-h3', name: 'Lahana Resort & Spa Dương Đông', category: 'hotel', lat: 10.2120, lng: 103.9650, cost: 850000, rating: 4.7, popularity: 93, style: { natureRelax: 0.9, historyCulture: 0.2, foodie: 0.4, checkin: 0.92 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khu nghỉ dưỡng sinh thái trên đồi ngay trung tâm thị trấn Dương Đông.' },
            // Ăn uống
            { id: 'pq-6', name: 'Bún Quậy Kiến Xây Dương Đông', category: 'food', lat: 10.2188, lng: 103.9634, cost: 60000, rating: 4.8, popularity: 94, style: { natureRelax: 0.1, historyCulture: 0.2, foodie: 0.97, checkin: 0.5 }, season: ['all'], openTime: '07:00', closeTime: '22:00', durationMinutes: 45, note: 'Tự pha nước chấm theo khẩu vị, hải sản tươi rói quậy trực tiếp thơm nức.' },
            { id: 'pq-f1', name: 'Nhà Bè Hải Sản Làng Chài Hàm Ninh', category: 'food', lat: 10.1780, lng: 104.0480, cost: 250000, rating: 4.7, popularity: 96, style: { natureRelax: 0.8, historyCulture: 0.3, foodie: 0.98, checkin: 0.7 }, season: ['all'], openTime: '09:00', closeTime: '21:00', durationMinutes: 90, note: 'Thưởng thức ghẹ Hàm Ninh chắc nịch ngọt lịm, nhum nướng mỡ hành trên nhà bè.' },
            { id: 'pq-f2', name: 'Nhà hàng Xin Chào (View Hoàng Hôn)', category: 'food', lat: 10.2140, lng: 103.9580, cost: 220000, rating: 4.8, popularity: 95, style: { natureRelax: 0.8, historyCulture: 0.1, foodie: 0.96, checkin: 0.92 }, season: ['all'], openTime: '11:00', closeTime: '22:30', durationMinutes: 90, note: 'Nhà hàng sát biển ngắm hoàng hôn buông xuống biển Tây thơ mộng.' },
            { id: 'pq-5', name: 'Chợ Đêm Phú Quốc', category: 'food', lat: 10.2173, lng: 103.9612, cost: 250000, rating: 4.6, popularity: 97, style: { natureRelax: 0.2, historyCulture: 0.2, foodie: 0.98, checkin: 0.7 }, season: ['all'], openTime: '17:30', closeTime: '23:30', durationMinutes: 120, note: 'Thưởng thức mực chớp nướng, kem cuộn Thái Lan, mua hồ tiêu ngọc trai.' },
            // Điểm tham quan / Check-in
            { id: 'pq-1', name: 'Grand World Phú Quốc (Thành Phố Không Ngủ)', category: 'sightseeing', lat: 10.3279, lng: 103.8569, cost: 0, rating: 4.7, popularity: 96, style: { natureRelax: 0.4, historyCulture: 0.5, foodie: 0.6, checkin: 0.98 }, season: ['all'], openTime: '08:00', closeTime: '23:00', durationMinutes: 180, note: 'Kênh đào Venice thơ mộng và show diễn thực cảnh Tinh hoa Việt Nam.' },
            { id: 'pq-4', name: 'Cáp Treo Hòn Thơm vượt biển', category: 'activity', lat: 10.0264, lng: 104.0152, cost: 650000, rating: 4.9, popularity: 98, style: { natureRelax: 0.85, historyCulture: 0.1, foodie: 0.4, checkin: 0.95 }, season: ['all'], openTime: '08:30', closeTime: '17:00', durationMinutes: 240, note: 'Cáp treo 3 dây vượt biển dài nhất thế giới ngắm đại dương bao la.' },
            { id: 'pq-3', name: 'Bãi Sao Phú Quốc', category: 'activity', lat: 10.0537, lng: 104.0326, cost: 0, rating: 4.8, popularity: 98, style: { natureRelax: 0.96, historyCulture: 0.1, foodie: 0.3, checkin: 0.92 }, season: ['summer'], openTime: '07:00', closeTime: '18:00', durationMinutes: 150, note: 'Bãi cát trắng mịn như kem và làn nước biển trong vắt như ngọc bích.' },
            { id: 'pq-2', name: 'Sunset Sanato Beach Club', category: 'activity', lat: 10.1554, lng: 103.9745, cost: 100000, rating: 4.7, popularity: 95, style: { natureRelax: 0.9, historyCulture: 0.1, foodie: 0.5, checkin: 0.99 }, season: ['summer'], openTime: '08:00', closeTime: '20:00', durationMinutes: 120, note: 'Nơi ngắm hoàng hôn đẹp nhất đảo Ngọc với các biểu tượng đàn voi chân dài.' }
        ]
    },
    hanoi: {
        name: 'Hà Nội & Ninh Bình',
        center: [21.0285, 105.8542],
        zoom: 12,
        coverImage: 'https://cdn-media.sforum.vn/storage/app/media/ctvseo_MH/%E1%BA%A3nh%20%C4%91%E1%BA%B9p%20ninh%20b%C3%ACnh/anh-dep-ninh-binh-2.jpg',
        weather: { temp: '22°C - 28°C', note: 'Mùa thu se lạnh, hương hoa sữa thơm nồng' },
        defaultStartPoint: { name: 'Ga Hà Nội', lat: 21.0245, lng: 105.8412 },
        places: [
            // Khách sạn / Lưu trú
            { id: 'hn-h1', name: 'Khách sạn Apricot Hotel Hà Nội (Hồ Gươm)', category: 'hotel', lat: 21.0270, lng: 105.8510, cost: 1600000, rating: 4.9, popularity: 98, style: { natureRelax: 0.6, historyCulture: 0.9, foodie: 0.4, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn 5 sao nghệ thuật nhìn thẳng ra tháp Rùa Hồ Gươm cổ kính.' },
            { id: 'hn-h2', name: 'Hanoi La Siesta Classic Mã Mây (Phố Cổ)', category: 'hotel', lat: 21.0360, lng: 105.8520, cost: 950000, rating: 4.8, popularity: 96, style: { natureRelax: 0.4, historyCulture: 0.95, foodie: 0.6, checkin: 0.92 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn boutique đậm chất truyền thống Hà Nội giữa lòng 36 phố phường.' },
            { id: 'hn-h3', name: 'Emeralda Resort Ninh Bình (Đầm Vân Long)', category: 'hotel', lat: 20.2980, lng: 105.8920, cost: 1400000, rating: 4.8, popularity: 95, style: { natureRelax: 0.98, historyCulture: 0.8, foodie: 0.3, checkin: 0.94 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Resort sinh thái tái hiện không gian làng quê Bắc Bộ thanh bình, mái ngói cây đa.' },
            // Ăn uống
            { id: 'hn-3', name: 'Phở Gia Truyền Bát Đàn', category: 'food', lat: 21.0345, lng: 105.8466, cost: 60000, rating: 4.7, popularity: 96, style: { natureRelax: 0.1, historyCulture: 0.4, foodie: 0.99, checkin: 0.5 }, season: ['all'], openTime: '06:00', closeTime: '10:00', durationMinutes: 45, note: 'Phở bò gia truyền thơm lừng chuẩn phong vị Hà Thành xếp hàng từ sáng sớm.' },
            { id: 'hn-f1', name: 'Bún Chả Hương Liên (Bún Chả Obama)', category: 'food', lat: 21.0180, lng: 105.8550, cost: 70000, rating: 4.8, popularity: 97, style: { natureRelax: 0.1, historyCulture: 0.6, foodie: 0.98, checkin: 0.8 }, season: ['all'], openTime: '08:00', closeTime: '20:30', durationMinutes: 60, note: 'Nơi Tổng thống Obama từng ghé ăn với chả nướng than hoa thơm lừng và nem hải sản.' },
            { id: 'hn-f2', name: 'Chả Cá Lã Vọng Phố Chả Cá', category: 'food', lat: 21.0350, lng: 105.8490, cost: 180000, rating: 4.7, popularity: 94, style: { natureRelax: 0.1, historyCulture: 0.8, foodie: 0.97, checkin: 0.5 }, season: ['all'], openTime: '10:30', closeTime: '21:30', durationMinutes: 75, note: 'Đặc sản hơn 100 năm của Hà Nội, cá lăng xào thì là hành hoa thơm nức.' },
            { id: 'hn-4', name: 'Cafe Trứng Giảng 39 Nguyễn Hữu Huân', category: 'food', lat: 21.0328, lng: 105.8546, cost: 40000, rating: 4.8, popularity: 97, style: { natureRelax: 0.4, historyCulture: 0.5, foodie: 0.97, checkin: 0.7 }, season: ['all'], openTime: '07:00', closeTime: '22:00', durationMinutes: 60, note: 'Món cafe trứng béo ngậy nức tiếng từ năm 1946 không thể bỏ qua khi đến Hà Nội.' },
            { id: 'hn-f3', name: 'Nhà hàng Dê Núi Chính Thư Ninh Bình', category: 'food', lat: 20.2580, lng: 105.9120, cost: 180000, rating: 4.8, popularity: 96, style: { natureRelax: 0.2, historyCulture: 0.3, foodie: 0.98, checkin: 0.5 }, season: ['all'], openTime: '09:00', closeTime: '21:30', durationMinutes: 75, note: 'Thịt dê núi tái chanh, dê nướng tảng thơm mềm ăn kèm cơm cháy giòn rụm.' },
            // Điểm tham quan / Check-in
            { id: 'hn-1', name: 'Hồ Hoàn Kiếm & Đền Ngọc Sơn', category: 'sightseeing', lat: 21.0287, lng: 105.8523, cost: 30000, rating: 4.8, popularity: 99, style: { natureRelax: 0.5, historyCulture: 0.95, foodie: 0.3, checkin: 0.85 }, season: ['all'], openTime: '07:00', closeTime: '18:00', durationMinutes: 90, note: 'Trái tim thủ đô, dạo quanh hồ và cầu Thê Húc cong cong màu son.' },
            { id: 'hn-2', name: 'Phố Cổ Hà Nội (36 Phố Phường)', category: 'shopping', lat: 21.0353, lng: 105.8504, cost: 100000, rating: 4.8, popularity: 98, style: { natureRelax: 0.2, historyCulture: 0.92, foodie: 0.95, checkin: 0.9 }, season: ['all'], openTime: '06:00', closeTime: '23:00', durationMinutes: 150, note: 'Ngắm nhà cổ, ngõ nhỏ phố nhỏ rộn ràng và thưởng thức quà vặt.' },
            { id: 'hn-5', name: 'Quần thể danh thắng Tràng An Ninh Bình', category: 'activity', lat: 20.2526, lng: 105.9082, cost: 250000, rating: 4.9, popularity: 99, style: { natureRelax: 0.98, historyCulture: 0.8, foodie: 0.2, checkin: 0.95 }, season: ['all'], openTime: '07:00', closeTime: '16:30', durationMinutes: 200, note: 'Du thuyền khám phá hang động xuyên thủy và di sản văn hóa thế giới UNESCO.' },
            { id: 'hn-6', name: 'Hang Múa Ninh Bình (Tuyệt Đỉnh Vạn Lý Trường Thành)', category: 'sightseeing', lat: 20.2319, lng: 105.9388, cost: 100000, rating: 4.8, popularity: 96, style: { natureRelax: 0.9, historyCulture: 0.3, foodie: 0.1, checkin: 0.99 }, season: ['all'], openTime: '06:00', closeTime: '18:00', durationMinutes: 120, note: 'Leo 500 bậc đá lên đỉnh núi Múa ngắm trọn toàn cảnh cánh đồng lúa Tam Cốc.' }
        ]
    },
    hagiang: {
        name: 'Hà Giang (Đồng Văn - Mèo Vạc - Lô Lô Chải)',
        center: [23.1500, 105.2500],
        zoom: 10,
        coverImage: 'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?auto=format&fit=crop&w=1200&q=80',
        weather: { temp: '14°C - 22°C', note: 'Không khí mát mẻ vùng cao, sương sớm bồng bềnh' },
        defaultStartPoint: { name: 'Cột mốc Km0 Hà Giang', lat: 22.8230, lng: 104.9840 },
        places: [
            // Khách sạn / Lưu trú
            { id: 'hg-h1', name: 'Homestay Lô Lô Chải Xưa & Nay (Dưới chân Cột cờ Lũng Cú)', category: 'hotel', lat: 23.3640, lng: 105.3210, cost: 450000, rating: 4.9, popularity: 98, style: { natureRelax: 0.95, historyCulture: 0.95, foodie: 0.5, checkin: 0.98 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Nhà trình tường đất truyền thống người Lô Lô, bên hiên nhà hoa tam giác mạch.' },
            { id: 'hg-h2', name: 'Đồng Văn Cliffside Resort / Khách sạn Hoa Cương', category: 'hotel', lat: 23.2780, lng: 105.3620, cost: 650000, rating: 4.8, popularity: 95, style: { natureRelax: 0.85, historyCulture: 0.8, foodie: 0.4, checkin: 0.92 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn tiện nghi ngay trung tâm Phố Cổ Đồng Văn, phòng ốc ấm cúng nhìn ra vách đá kỳ vĩ.' },
            { id: 'hg-h3', name: 'Mèo Vạc Clay House (Làng văn hóa Pả Vi)', category: 'hotel', lat: 23.1650, lng: 105.4120, cost: 550000, rating: 4.8, popularity: 94, style: { natureRelax: 0.9, historyCulture: 0.9, foodie: 0.4, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khu nhà đất nung người Mông giữa thung lũng Pả Vi hoa mận hoa đào nở rộ.' },
            // Ăn uống
            { id: 'hg-f1', name: 'Bánh Cuốn Phố Cổ Đồng Văn Bà Bích', category: 'food', lat: 23.2790, lng: 105.3610, cost: 40000, rating: 4.8, popularity: 96, style: { natureRelax: 0.1, historyCulture: 0.4, foodie: 0.98, checkin: 0.5 }, season: ['all'], openTime: '06:00', closeTime: '11:00', durationMinutes: 45, note: 'Bánh cuốn trứng tráng mỏng chấm nước hầm xương heo ngọt lịm kèm giò lụa.' },
            { id: 'hg-f2', name: 'Thịt trâu gác bếp & Lẩu gà đen Mèo Vạc', category: 'food', lat: 23.1620, lng: 105.4150, cost: 180000, rating: 4.8, popularity: 95, style: { natureRelax: 0.2, historyCulture: 0.6, foodie: 0.97, checkin: 0.6 }, season: ['all'], openTime: '11:00', closeTime: '22:00', durationMinutes: 75, note: 'Lẩu gà đen hầm sâm đá cùng rau cải mèo giòn ngọt ăn cùng thắng cố nồng đượm.' },
            { id: 'hg-f3', name: 'Cháo Ấu Tẩu Hương TP. Hà Giang', category: 'food', lat: 22.8240, lng: 104.9850, cost: 45000, rating: 4.7, popularity: 92, style: { natureRelax: 0.1, historyCulture: 0.5, foodie: 0.96, checkin: 0.4 }, season: ['all'], openTime: '18:00', closeTime: '23:00', durationMinutes: 45, note: 'Món cháo độc đáo vị đắng dịu hậu ngọt giúp giải cảm xua tan mệt mỏi hành trình.' },
            // Điểm tham quan / Danh thắng
            { id: 'hg-1', name: 'Đèo Mã Pí Lèng & Du thuyền Hẻm Tu Sản Nho Quế', category: 'activity', lat: 23.2010, lng: 105.4210, cost: 120000, rating: 5.0, popularity: 100, style: { natureRelax: 0.99, historyCulture: 0.5, foodie: 0.2, checkin: 1.0 }, season: ['all'], openTime: '06:30', closeTime: '17:30', durationMinutes: 180, note: 'Tứ đại đỉnh đèo Việt Nam và dòng sông ngọc bích Nho Quế hẻm vực sâu nhất Đông Nam Á.' },
            { id: 'hg-2', name: 'Cột Cờ Quốc Gia Lũng Cú & Bản Lô Lô Chải', category: 'sightseeing', lat: 23.3640, lng: 105.3210, cost: 25000, rating: 4.9, popularity: 99, style: { natureRelax: 0.8, historyCulture: 1.0, foodie: 0.3, checkin: 0.98 }, season: ['all'], openTime: '07:00', closeTime: '17:30', durationMinutes: 120, note: 'Điểm cực Bắc thiêng liêng của Tổ quốc với lá cờ đỏ sao vàng 54m² rộng bay trong gió.' },
            { id: 'hg-3', name: 'Dinh Thự Vua Mèo (Vương Chính Đức)', category: 'sightseeing', lat: 23.2450, lng: 105.2530, cost: 25000, rating: 4.8, popularity: 95, style: { natureRelax: 0.3, historyCulture: 0.98, foodie: 0.1, checkin: 0.92 }, season: ['all'], openTime: '07:00', closeTime: '17:00', durationMinutes: 90, note: 'Kiến trúc đá xanh và gỗ pơ-mu tráng lệ của dòng họ Vương giàu có bậc nhất cao nguyên đá xưa.' },
            { id: 'hg-4', name: 'Dốc Thẩm Mã & Rừng Thông Yên Minh', category: 'sightseeing', lat: 23.1420, lng: 105.1520, cost: 0, rating: 4.8, popularity: 96, style: { natureRelax: 0.95, historyCulture: 0.2, foodie: 0.1, checkin: 0.99 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 60, note: 'Cung đường đèo uốn lượn 9 khúc chữ chi tuyệt tác chụp ảnh huyền thoại của dân phượt.' },
            { id: 'hg-5', name: 'Cột Mốc Km0 Hà Giang', category: 'sightseeing', lat: 22.8230, lng: 104.9840, cost: 0, rating: 4.7, popularity: 94, style: { natureRelax: 0.2, historyCulture: 0.8, foodie: 0.1, checkin: 0.95 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 30, note: 'Điểm xuất phát bắt đầu hành trình chinh phục Cao nguyên đá Đồng Văn.' }
        ]
    },
    sapa: {
        name: 'Sa Pa (Tây Bắc)',
        center: [22.3364, 103.8438],
        zoom: 12,
        coverImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
        weather: { temp: '12°C - 20°C', note: 'Mát mẻ quanh năm, sương mù thị trấn vùng cao' },
        defaultStartPoint: { name: 'Nhà thờ Đá Sa Pa', lat: 22.3350, lng: 103.8420 },
        places: [
            { id: 'sp-h1', name: 'Khách sạn Pao\'s Sapa Leisure Hotel (5 sao Mường Hoa)', category: 'hotel', lat: 22.3270, lng: 103.8510, cost: 1300000, rating: 4.9, popularity: 97, style: { natureRelax: 0.98, historyCulture: 0.2, foodie: 0.3, checkin: 0.98 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Khách sạn 5 sao uốn lượn theo ruộng bậc thang thung lũng Mường Hoa.' },
            { id: 'sp-h2', name: 'Hotel de la Coupole - MGallery Sa Pa', category: 'hotel', lat: 22.3330, lng: 103.8410, cost: 2200000, rating: 4.9, popularity: 99, style: { natureRelax: 0.5, historyCulture: 0.8, foodie: 0.6, checkin: 0.99 }, season: ['all'], openTime: '00:00', closeTime: '23:59', durationMinutes: 90, note: 'Lâu đài kiến trúc Pháp tráng lệ kết hợp họa tiết dân tộc Tây Bắc.' },
            { id: 'sp-1', name: 'Đỉnh Fansipan - Nóc Nhà Đông Dương', category: 'activity', lat: 22.3034, lng: 103.7752, cost: 850000, rating: 5.0, popularity: 100, style: { natureRelax: 0.95, historyCulture: 0.6, foodie: 0.2, checkin: 1.0 }, season: ['all'], openTime: '07:30', closeTime: '17:30', durationMinutes: 240, note: 'Cáp treo 3 dây vượt thung lũng mây lên đỉnh cao 3.143m linh thiêng.' },
            { id: 'sp-2', name: 'Bản Cát Cát H\'Mông', category: 'sightseeing', lat: 22.3290, lng: 103.8320, cost: 150000, rating: 4.8, popularity: 97, style: { natureRelax: 0.8, historyCulture: 0.95, foodie: 0.4, checkin: 0.98 }, season: ['all'], openTime: '06:00', closeTime: '18:00', durationMinutes: 150, note: 'Bản làng cổ tích của đồng bào Mông với guồng nước, cối xay và suối Hoa.' },
            { id: 'sp-f1', name: 'Thắng Cố & Lẩu Cá Hồi A Quỳnh Sa Pa', category: 'food', lat: 22.3360, lng: 103.8440, cost: 180000, rating: 4.8, popularity: 96, style: { natureRelax: 0.1, historyCulture: 0.8, foodie: 0.98, checkin: 0.6 }, season: ['all'], openTime: '09:00', closeTime: '22:30', durationMinutes: 90, note: 'Cá hồi tươi rói bắt tại hồ Sa Pa nấu lẩu măng chua cay xé lưỡi.' }
        ]
    }
};

// Danh sách người dùng mẫu ban đầu (Preloaded Users - Hệ thống Đăng nhập / Đăng ký)
const INITIAL_USERS = [
    {
        id: 'user-admin',
        fullName: 'Nguyễn Hải Nam',
        email: 'admin@vivuplan.vn',
        password: '123456',
        isAdmin: true,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
        role: 'Travel Blogger & Quản trị viên',
        preferredStyle: 'nature',
        preferredStyleLabel: 'Nghỉ dưỡng & Thiên nhiên',
        bio: 'Đam mê khám phá các cung đường Việt Nam và chia sẻ kinh nghiệm du lịch thực tế.',
        createdAt: '2026-01-15'
    },
    {
        id: 'user-thao',
        fullName: 'Lê Phương Thảo',
        email: 'thao@vivuplan.vn',
        password: '123456',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
        role: 'Food Reviewer Xứ Nghệ',
        preferredStyle: 'cuisine',
        preferredStyleLabel: 'Ẩm thực & Đặc sản',
        bio: 'Yêu thích tìm kiếm những quán ăn bản địa chuẩn vị và văn hóa ẩm thực truyền thống.',
        createdAt: '2026-03-20'
    },
    {
        id: 'user-long',
        fullName: 'Trần Hoàng Long',
        email: 'long@vivuplan.vn',
        password: '123456',
        avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&w=200&q=80',
        role: 'Phượt thủ Khám phá & Check-in',
        preferredStyle: 'adventure',
        preferredStyleLabel: 'Khám phá & Check-in',
        bio: 'Thích những chuyến đi bất ngờ, săn mây đồi núi và các điểm đến còn hoang sơ.',
        createdAt: '2026-05-10'
    }
];

// Dữ liệu chuyến đi mẫu ban đầu (Preloaded Trips)
const INITIAL_TRIPS = [
    {
        id: 'trip-nghean-2026',
        userId: 'user-admin',
        title: 'Nghệ An 3N2Đ - Quê Bác, Cửa Lò & Đồi Chè Thanh Chương',
        destination: 'Nghệ An (Vinh - Nam Đàn - Cửa Lò)',
        destinationKey: 'nghean',
        startPoint: 'Ga Vinh (Nghệ An)',
        startCoords: [18.6795, 105.6706],
        startDate: '2026-10-24',
        endDate: '2026-10-26',
        coverImage: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
        budget: 3000000,
        styleWeights: { natureRelax: 0.7, historyCulture: 0.3, foodie: 0.4, checkin: 0.5 },
        description: 'Lộ trình tối ưu hóa bằng thuật toán AI (K-Means & TSP): Ngày 1 tham quan Khu di tích Kim Liên Nam Đàn, ăn trưa đặc sản và về Cửa Lò nhận phòng; Ngày 2 khám phá Đồi chè Thanh Chương; Ngày 3 viếng Đền Vua Quang Trung & thưởng thức súp lươn.',
        totalDistanceKm: 135.4,
        totalTravelMinutes: 220,
        packingList: [
            { id: 'p-na1', text: 'CCCD / Giấy tờ tùy thân bản gốc', done: true },
            { id: 'p-na2', text: 'Trang phục lịch sự viếng Khu di tích Kim Liên', done: true },
            { id: 'p-na3', text: 'Đồ bơi & kính râm đi biển Cửa Lò', done: false },
            { id: 'p-na4', text: 'Mũ rộng vành & kem chống nắng', done: false },
            { id: 'p-na5', text: 'Sạc dự phòng & máy ảnh chụp đồi chè', done: true }
        ],
        days: [
            {
                dayNumber: 1,
                date: '2026-10-24',
                title: 'Khu Di Tích Kim Liên & Biển Cửa Lò',
                totalDistanceKm: 42.8,
                totalTravelMinutes: 72,
                clusterName: 'Cụm 1: Nam Đàn & Cửa Lò',
                activities: [
                    {
                        id: 'act-na-1-1',
                        time: '08:00 - 08:45',
                        title: 'Xuất phát từ Ga Vinh đi Nam Đàn',
                        category: 'transport',
                        address: 'Ga Vinh, Đường Lệ Ninh, TP. Vinh',
                        lat: 18.6795,
                        lng: 105.6706,
                        cost: 50000,
                        durationMinutes: 45,
                        note: 'Xe đón đoàn tại Ga Vinh, di chuyển theo Quốc lộ 46A về quê Bác.'
                    },
                    {
                        id: 'act-na-1-2',
                        time: '08:45 - 11:30',
                        title: 'Sáng tham quan Khu di tích Kim Liên (Nam Đàn)',
                        category: 'sightseeing',
                        address: 'Xã Kim Liên, Huyện Nam Đàn, Nghệ An',
                        lat: 18.6976,
                        lng: 105.5492,
                        cost: 0,
                        durationMinutes: 165,
                        note: 'Thăm làng Sen quê nội, làng Hoàng Trù quê ngoại và nghe thuyết minh xúc động về thời niên thiếu của Bác.'
                    },
                    {
                        id: 'act-na-1-3',
                        time: '11:45 - 13:15',
                        title: 'Trưa ăn tại nhà hàng gần đó (Dê Cầu Đòn Nam Đàn)',
                        category: 'food',
                        address: 'Xã Nam Thái, Huyện Nam Đàn, Nghệ An',
                        lat: 18.6912,
                        lng: 105.5410,
                        cost: 180000,
                        durationMinutes: 90,
                        note: 'Thưởng thức thịt dê nướng tảng, cháo dê thơm nức mũi chuẩn hương vị ẩm thực xứ Nghệ.'
                    },
                    {
                        id: 'act-na-1-4',
                        time: '14:00 - 16:30',
                        title: 'Chiều di chuyển về Cửa Lò nhận phòng khách sạn',
                        category: 'hotel',
                        address: 'Đường Bình Minh, Thị xã Cửa Lò, Nghệ An',
                        lat: 18.8078,
                        lng: 105.7289,
                        cost: 650000,
                        durationMinutes: 150,
                        note: 'Nhận phòng khách sạn mặt biển Cửa Lò, nghỉ ngơi lấy lại sức và tắm biển chiều lộng gió.'
                    },
                    {
                        id: 'act-na-1-5',
                        time: '18:00 - 21:00',
                        title: 'Ăn tối hải sản & Dạo biển Đảo Lan Châu',
                        category: 'food',
                        address: 'Phường Thu Thủy, Thị xã Cửa Lò, Nghệ An',
                        lat: 18.8236,
                        lng: 105.7175,
                        cost: 250000,
                        durationMinutes: 180,
                        note: 'Thưởng thức mực nhảy Cửa Lò hấp xả, ngắm ngọn hải đăng Lan Châu lung linh về đêm.'
                    }
                ]
            },
            {
                dayNumber: 2,
                date: '2026-10-25',
                title: 'Khám phá Đảo Chè Thanh Chương Xanh Mướt',
                totalDistanceKm: 58.2,
                totalTravelMinutes: 95,
                clusterName: 'Cụm 2: Tây Nam Nghệ An',
                activities: [
                    {
                        id: 'act-na-2-1',
                        time: '07:30 - 09:30',
                        title: 'Di chuyển từ Cửa Lò đi Đảo Chè Thanh Chương',
                        category: 'transport',
                        address: 'Xã Thanh An, Huyện Thanh Chương, Nghệ An',
                        lat: 18.7490,
                        lng: 105.2891,
                        cost: 120000,
                        durationMinutes: 120,
                        note: 'Ngắm nhìn cảnh quan thanh bình miền sơn cước xứ Nghệ dọc đường đi.'
                    },
                    {
                        id: 'act-na-2-2',
                        time: '09:30 - 12:00',
                        title: 'Đi thuyền du ngoạn ốc đảo chè Thanh Chương',
                        category: 'activity',
                        address: 'Đập Cầu Cau, Thanh Chương',
                        lat: 18.7510,
                        lng: 105.2915,
                        cost: 100000,
                        durationMinutes: 150,
                        note: 'Chụp ảnh sống ảo giữa các đồi chè hình con ốc nhấp nhô trên mặt hồ xanh biếc.'
                    },
                    {
                        id: 'act-na-2-3',
                        time: '12:30 - 14:00',
                        title: 'Ăn trưa cơm quê gà đồi Thanh Chương nướng muối ớt',
                        category: 'food',
                        address: 'Quán ven hồ Đảo Chè, Thanh Chương',
                        lat: 18.7480,
                        lng: 105.2870,
                        cost: 160000,
                        durationMinutes: 90,
                        note: 'Gà đồi thả tự nhiên thịt chắc ngọt ăn kèm xôi nếp dẻo thơm.'
                    },
                    {
                        id: 'act-na-2-4',
                        time: '15:30 - 17:30',
                        title: 'Viếng Khu di tích Mộ Bà Hoàng Thị Loan',
                        category: 'sightseeing',
                        address: 'Núi Động Tranh, Nam Đàn',
                        lat: 18.6835,
                        lng: 105.5841,
                        cost: 0,
                        durationMinutes: 120,
                        note: 'Leo bậc đá viếng mộ thân mẫu Bác Hồ giữa rừng thông ngút ngàn tĩnh lặng.'
                    }
                ]
            },
            {
                dayNumber: 3,
                date: '2026-10-26',
                title: 'Đền Thờ Vua Quang Trung, Súp Lươn & Tạm Biệt Vinh',
                totalDistanceKm: 34.4,
                totalTravelMinutes: 53,
                clusterName: 'Cụm 3: Trung tâm Thành phố Vinh',
                activities: [
                    {
                        id: 'act-na-3-1',
                        time: '07:30 - 08:30',
                        title: 'Ăn sáng Súp Lươn Bà Liễu nức tiếng TP. Vinh',
                        category: 'food',
                        address: '87 Mai Hắc Đế, Phường Quán Bàu, TP. Vinh',
                        lat: 18.6728,
                        lng: 105.6811,
                        cost: 55000,
                        durationMinutes: 60,
                        note: 'Món súp lươn đậm đà, vị cay the nồng ấm xua tan sương sớm, ăn kèm bánh mì giòn rụm.'
                    },
                    {
                        id: 'act-na-3-2',
                        time: '09:00 - 11:30',
                        title: 'Viếng Đền thờ Vua Quang Trung (Núi Dũng Quyết)',
                        category: 'sightseeing',
                        address: 'Phường Trung Đô, TP. Vinh',
                        lat: 18.6477,
                        lng: 105.6983,
                        cost: 0,
                        durationMinutes: 150,
                        note: 'Ngắm nhìn toàn cảnh thành phố Vinh, dòng sông Lam thơ mộng uốn lượn ôm lấy chân núi.'
                    },
                    {
                        id: 'act-na-3-3',
                        time: '11:45 - 13:30',
                        title: 'Mua đặc sản Chợ Vinh & Tạm biệt hành trình tại Ga Vinh',
                        category: 'shopping',
                        address: 'Đường Cao Thắng, Phường Hồng Sơn, TP. Vinh',
                        lat: 18.6654,
                        lng: 105.6791,
                        cost: 200000,
                        durationMinutes: 105,
                        note: 'Mua kẹo cu đơ, cam Xã Đoài, tương Nam Đàn làm quà và di chuyển ra Ga Vinh lên tàu về.'
                    }
                ]
            }
        ]
    },
    {
        id: 'trip-dalat-2026',
        userId: 'user-long',
        title: 'Đà Lạt 3N2Đ - Chữa Lành & Săn Mây',
        destination: 'Đà Lạt, Lâm Đồng',
        destinationKey: 'dalat',
        startDate: '2026-10-24',
        endDate: '2026-10-26',
        coverImage: 'https://images.unsplash.com/photo-1598970434795-0c54fe7c0648?auto=format&fit=crop&w=1200&q=80',
        budget: 3500000,
        description: 'Chuyến đi thư giãn cuối tuần, hít thở không khí trong lành rừng thông, săn mây Cầu Đất và check-in cafe view thung lũng.',
        totalDistanceKm: 78.5,
        totalTravelMinutes: 130,
        packingList: [
            { id: 'p1', text: 'CCCD / Hộ chiếu bản gốc', done: true },
            { id: 'p2', text: 'Áo len mỏng, áo khoác ấm cho buổi tối', done: true },
            { id: 'p3', text: 'Máy ảnh / Sạc dự phòng', done: false },
            { id: 'p4', text: 'Thuốc say xe / Cảm sốt cơ bản', done: false },
            { id: 'p5', text: 'Giày sneaker êm chân đi bộ', done: true }
        ],
        days: [
            {
                dayNumber: 1,
                date: '2026-10-24',
                title: 'Check-in & Dạo quanh phố núi',
                totalDistanceKm: 22.4,
                totalTravelMinutes: 45,
                activities: [
                    {
                        id: 'act-1-1',
                        time: '08:00 - 09:00',
                        title: 'Ăn sáng Bánh Mì Xíu Mại Hoàng Diệu',
                        category: 'food',
                        address: '26 Hoàng Diệu, Phường 5, TP. Đà Lạt',
                        lat: 11.9458,
                        lng: 108.4312,
                        cost: 40000,
                        note: 'Nên gọi thêm ly sữa đậu nành nóng uống kèm rất ấm bụng.'
                    },
                    {
                        id: 'act-1-2',
                        time: '09:30 - 11:30',
                        title: 'Check-in Quảng trường Lâm Viên & Hồ Xuân Hương',
                        category: 'sightseeing',
                        address: 'Đường Trần Quốc Toản, Phường 10, Đà Lạt',
                        lat: 11.9366,
                        lng: 108.4452,
                        cost: 0,
                        note: 'Chụp hình với nụ hoa Atiso kính màu và đi dạo quanh hồ.'
                    },
                    {
                        id: 'act-1-3',
                        time: '12:00 - 13:30',
                        title: 'Ăn trưa Lẩu Bò Quán Gỗ (Ba Toa)',
                        category: 'food',
                        address: '1/29 Hoàng Diệu, Phường 5, Đà Lạt',
                        lat: 11.9392,
                        lng: 108.4311,
                        cost: 220000,
                        note: 'Lẩu bò nhiều thịt, chấm chao sa tế siêu ngon cay nhẹ.'
                    },
                    {
                        id: 'act-1-hotel',
                        time: '13:45 - 15:00',
                        title: 'Check-in nhận phòng Khách sạn Colline Đà Lạt',
                        category: 'hotel',
                        address: '10 Phan Bội Châu, Phường 2, TP. Đà Lạt',
                        lat: 11.9425,
                        lng: 108.4385,
                        cost: 950000,
                        note: 'Nhận phòng khách sạn 4 sao trung tâm, cất hành lý và nghỉ ngơi trước khi dạo chiều.'
                    },
                    {
                        id: 'act-1-4',
                        time: '15:15 - 17:30',
                        title: 'Thưởng thức trà chiều tại Tiệm Cà Phê Túi Mơ To',
                        category: 'food',
                        address: 'Hẻm 31 Sào Nam, Phường 11, Đà Lạt',
                        lat: 11.9542,
                        lng: 108.4821,
                        cost: 80000,
                        note: 'Ngắm hoàng hôn thung lũng lồng kính và chụp ảnh vườn cúc họa mi.'
                    },
                    {
                        id: 'act-1-5',
                        time: '18:30 - 21:30',
                        title: 'Khám phá Chợ Đêm Đà Lạt (Chợ Âm Phủ)',
                        category: 'shopping',
                        address: 'Nguyễn Thị Minh Khai, Phường 1, Đà Lạt',
                        lat: 11.9427,
                        lng: 108.4373,
                        cost: 150000,
                        note: 'Ăn bánh tráng nướng, uống sữa đậu, mua dâu tây tươi và mứt.'
                    }
                ]
            },
            {
                dayNumber: 2,
                date: '2026-10-25',
                title: 'Săn mây Cầu Đất & Trượt máng Datanla',
                totalDistanceKm: 38.6,
                totalTravelMinutes: 65,
                activities: [
                    {
                        id: 'act-2-1',
                        time: '05:00 - 08:30',
                        title: 'Đồi Chè Cầu Đất & Thảm gỗ săn mây',
                        category: 'activity',
                        address: 'Thôn Cầu Đất, Xã Xuân Trường, Đà Lạt',
                        lat: 11.8596,
                        lng: 108.5714,
                        cost: 120000,
                        note: 'Khởi hành từ 4:30 sáng, chuẩn bị áo ấm vì sáng sớm rất lạnh và gió.'
                    },
                    {
                        id: 'act-2-2',
                        time: '09:30 - 11:30',
                        title: 'Thăm Ga Đà Lạt cổ kính',
                        category: 'sightseeing',
                        address: 'Quang Trung, Phường 9, Đà Lạt',
                        lat: 11.9419,
                        lng: 108.4549,
                        cost: 50000,
                        note: 'Kiến trúc hình 3 chóp núi Langbiang, đầu máy xe lửa hơi nước cổ.'
                    },
                    {
                        id: 'act-2-3',
                        time: '13:30 - 16:30',
                        title: 'Trải nghiệm máng trượt Thác Datanla',
                        category: 'activity',
                        address: 'Đèo Prenn, Phường 3, Đà Lạt',
                        lat: 11.9029,
                        lng: 108.4497,
                        cost: 250000,
                        note: 'Máng trượt dài 2.400m cực kỳ đã và an toàn qua rừng thông.'
                    },
                    {
                        id: 'act-2-4',
                        time: '18:00 - 20:30',
                        title: 'Ăn tối Gà Nướng Cơm Lam & Lẩu Gà Lá É',
                        category: 'food',
                        address: 'Số 5 đường 3 Tháng 4, Đà Lạt',
                        lat: 11.9320,
                        lng: 108.4410,
                        cost: 200000,
                        note: 'Lá é thơm nồng cay nhẹ, gà thả vườn chắc thịt nướng than hoa.'
                    }
                ]
            },
            {
                dayNumber: 3,
                date: '2026-10-26',
                title: 'Chinh phục Đỉnh Langbiang & Mua quà',
                totalDistanceKm: 17.5,
                totalTravelMinutes: 30,
                activities: [
                    {
                        id: 'act-3-1',
                        time: '08:00 - 11:30',
                        title: 'Khám phá Đỉnh Núi Langbiang',
                        category: 'sightseeing',
                        address: 'Thị trấn Lạc Dương, Huyện Lạc Dương',
                        lat: 12.0465,
                        lng: 108.4358,
                        cost: 160000,
                        note: 'Đi xe Jeep địa hình lên đỉnh Radar ngắm toàn cảnh Đà Lạt.'
                    },
                    {
                        id: 'act-3-2',
                        time: '12:30 - 14:00',
                        title: 'Ăn trưa Nem Nướng Bà Hùng',
                        category: 'food',
                        address: '328 Phan Đình Phùng, Phường 2, Đà Lạt',
                        lat: 11.9482,
                        lng: 108.4350,
                        cost: 65000,
                        note: 'Nước chấm tương đậu phộng gia truyền đặc sánh ngon khó cưỡng.'
                    },
                    {
                        id: 'act-3-3',
                        time: '14:30 - 16:00',
                        title: 'Mua đặc sản L’angfarm & Chuẩn bị về',
                        category: 'shopping',
                        address: 'Vòng xoay Chợ Đà Lạt',
                        lat: 11.9421,
                        lng: 108.4365,
                        cost: 300000,
                        note: 'Mua hồng treo gió, mứt dâu tây, trà atiso làm quà cho người thân.'
                    }
                ]
            }
        ]
    },
    {
        id: 'trip-danang-2026',
        userId: 'user-admin',
        title: 'Đà Nẵng & Hội An 3N2Đ - Cầu Vàng, Biển Mỹ Khê & Phố Cổ',
        destination: 'Đà Nẵng & Hội An',
        destinationKey: 'danang',
        startDate: '2026-11-20',
        endDate: '2026-11-22',
        coverImage: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=1200&q=80',
        budget: 4500000,
        description: 'Lộ trình tối ưu: Check-in Cầu Vàng Bà Nà, thả hoa đăng lung linh phố cổ Hội An, tắm biển Mỹ Khê và thưởng thức ẩm thực miền Trung trứ danh.',
        totalDistanceKm: 65.2,
        totalTravelMinutes: 110,
        packingList: [
            { id: 'pd1', text: 'CCCD / Giấy tờ tùy thân', done: true },
            { id: 'pd2', text: 'Trang phục bơi biển & kem chống nắng', done: true },
            { id: 'pd3', text: 'Quần áo đẹp chụp ảnh phố cổ Hội An', done: false }
        ],
        days: [
            {
                dayNumber: 1,
                date: '2026-11-20',
                title: 'Chào Đà Nẵng, Biển Mỹ Khê & Nhận phòng khách sạn',
                totalDistanceKm: 18.5,
                totalTravelMinutes: 35,
                activities: [
                    {
                        id: 'dn-act-1-1',
                        time: '08:00 - 09:00',
                        title: 'Ăn sáng Mì Quảng Bà Mua',
                        category: 'food',
                        address: '19 Trần Bình Trọng, Hải Châu, Đà Nẵng',
                        lat: 16.0573,
                        lng: 108.2185,
                        cost: 50000,
                        note: 'Bát mì Quảng thơm lừng tôm thịt, bánh tráng nướng mè giòn rụm.'
                    },
                    {
                        id: 'dn-act-1-2',
                        time: '09:30 - 11:30',
                        title: 'Tham quan Bán Đảo Sơn Trà & Viếng Chùa Linh Ứng',
                        category: 'sightseeing',
                        address: 'Bán Đảo Sơn Trà, Thọ Quang, Sơn Trà',
                        lat: 16.1002,
                        lng: 108.2774,
                        cost: 0,
                        note: 'Chiêm bái tượng Phật Bà Quan Âm 67m ngắm trọn toàn cảnh vịnh Đà Nẵng.'
                    },
                    {
                        id: 'dn-act-1-3',
                        time: '12:00 - 13:30',
                        title: 'Ăn trưa Hải Sản Năm Đảnh Quán',
                        category: 'food',
                        address: 'K139/H59/38 Trần Quang Khải, Thọ Quang, Sơn Trà',
                        lat: 16.0950,
                        lng: 108.2610,
                        cost: 200000,
                        note: 'Hải sản tươi sống thơm ngon giá bình dân bậc nhất Đà Nẵng.'
                    },
                    {
                        id: 'dn-act-1-hotel',
                        time: '14:00 - 15:30',
                        title: 'Nhận phòng Khách sạn Belle Maison Parosand Đà Nẵng (Mặt biển)',
                        category: 'hotel',
                        address: '216 Võ Nguyên Giáp, Phước Mỹ, Sơn Trà',
                        lat: 16.0610,
                        lng: 108.2450,
                        cost: 950000,
                        note: 'Khách sạn 4 sao sát biển Mỹ Khê, nghỉ ngơi lấy sức trước khi tắm biển.'
                    },
                    {
                        id: 'dn-act-1-4',
                        time: '16:00 - 18:00',
                        title: 'Tắm biển Bãi Biển Mỹ Khê',
                        category: 'activity',
                        address: 'Đường Võ Nguyên Giáp, Sơn Trà, Đà Nẵng',
                        lat: 16.0592,
                        lng: 108.2464,
                        cost: 0,
                        note: 'Hòa mình vào làn nước biển trong xanh của bãi biển quyến rũ hàng đầu thế giới.'
                    },
                    {
                        id: 'dn-act-1-5',
                        time: '19:00 - 21:30',
                        title: 'Ăn tối Bánh Xèo Bà Dưỡng & Ngắm Cầu Rồng phun lửa',
                        category: 'food',
                        address: 'K280/23 Hoàng Diệu, Hải Châu, Đà Nẵng',
                        lat: 16.0580,
                        lng: 108.2160,
                        cost: 100000,
                        note: 'Bánh xèo nem lụi giòn rụm rồi đi bộ ngắm Cầu Rồng và Cầu Tình Yêu về đêm.'
                    }
                ]
            },
            {
                dayNumber: 2,
                date: '2026-11-21',
                title: 'Chinh phục Cầu Vàng Bà Nà Hills & Phố Cổ Hội An',
                totalDistanceKm: 32.4,
                totalTravelMinutes: 50,
                activities: [
                    {
                        id: 'dn-act-2-1',
                        time: '08:00 - 13:00',
                        title: 'Khu du lịch Sun World Bà Nà Hills (Cầu Vàng)',
                        category: 'activity',
                        address: 'Thôn An Sơn, Hòa Ninh, Hòa Vang, Đà Nẵng',
                        lat: 15.9988,
                        lng: 107.9961,
                        cost: 950000,
                        note: 'Check-in cây Cầu Vàng đôi bàn tay khổng lồ, đi cáp treo và dạo Làng Pháp.'
                    },
                    {
                        id: 'dn-act-2-2',
                        time: '14:30 - 16:30',
                        title: 'Di chuyển về Phố Cổ Hội An & Thưởng thức Bánh Mì Phượng',
                        category: 'food',
                        address: '2B Phan Châu Trinh, Cẩm Châu, Hội An',
                        lat: 15.8779,
                        lng: 108.3323,
                        cost: 40000,
                        note: 'Bánh mì pate thơm béo kèm trà Mót thảo mộc sả chanh mát lành.'
                    },
                    {
                        id: 'dn-act-2-3',
                        time: '17:00 - 21:30',
                        title: 'Khám phá Phố Cổ Hội An & Thả Hoa Đăng Sông Hoài',
                        category: 'sightseeing',
                        address: 'Phường Minh An, TP. Hội An, Quảng Nam',
                        lat: 15.8801,
                        lng: 108.3275,
                        cost: 120000,
                        note: 'Ngắm chùa Cầu, nhà cổ Tấn Ký, ngồi thuyền thả hoa đăng ước nguyện.'
                    }
                ]
            }
        ]
    },
    {
        id: 'trip-hanoi-2026',
        userId: 'user-admin',
        title: 'Hà Nội & Ninh Bình 3N2Đ - Di Sản Tràng An & Phố Cổ',
        destination: 'Hà Nội & Ninh Bình',
        destinationKey: 'hanoi',
        startDate: '2026-11-25',
        endDate: '2026-11-27',
        coverImage: 'https://cdn-media.sforum.vn/storage/app/media/ctvseo_MH/%E1%BA%A3nh%20%C4%91%E1%BA%B9p%20ninh%20b%C3%ACnh/anh-dep-ninh-binh-2.jpg',
        budget: 4000000,
        description: 'Khám phá nét đẹp nghìn năm văn hiến thủ đô Hà Nội, phố cổ 36 phố phường và du thuyền hang động non nước hữu tình Tràng An Ninh Bình.',
        totalDistanceKm: 110.5,
        totalTravelMinutes: 140,
        packingList: [
            { id: 'ph1', text: 'CCCD / Giấy tờ tùy thân', done: true },
            { id: 'ph2', text: 'Áo khoác nhẹ tiết trời thu đông se lạnh', done: true }
        ],
        days: [
            {
                dayNumber: 1,
                date: '2026-11-25',
                title: 'Phố Cổ Hà Nội, Hồ Hoàn Kiếm & Cafe Trứng',
                totalDistanceKm: 12.0,
                totalTravelMinutes: 25,
                activities: [
                    {
                        id: 'hn-act-1-1',
                        time: '07:30 - 08:30',
                        title: 'Ăn sáng Phở Bò Gia Truyền Bát Đàn',
                        category: 'food',
                        address: '49 Bát Đàn, Cửa Đông, Hoàn Kiếm, Hà Nội',
                        lat: 21.0345,
                        lng: 105.8466,
                        cost: 60000,
                        note: 'Bát phở bò tái lăn nước dùng thơm mùi gừng nướng và thảo quả ấm lòng.'
                    },
                    {
                        id: 'hn-act-1-2',
                        time: '09:00 - 11:30',
                        title: 'Dạo quanh Hồ Hoàn Kiếm & Thăm Đền Ngọc Sơn',
                        category: 'sightseeing',
                        address: 'Đinh Tiên Hoàng, Hàng Trống, Hoàn Kiếm, Hà Nội',
                        lat: 21.0287,
                        lng: 105.8523,
                        cost: 30000,
                        note: 'Đi qua cầu Thê Húc đỏ son, ngắm tháp Rùa cổ kính soi bóng nước biếc.'
                    },
                    {
                        id: 'hn-act-1-hotel',
                        time: '13:30 - 15:00',
                        title: 'Check-in nhận phòng Khách sạn Apricot Hotel Hà Nội',
                        category: 'hotel',
                        address: '136 Hàng Trống, Hoàn Kiếm, Hà Nội',
                        lat: 21.0270,
                        lng: 105.8510,
                        cost: 1400000,
                        note: 'Khách sạn nghệ thuật 5 sao nhìn thẳng ra Hồ Gươm, phòng ốc sang trọng đẳng cấp.'
                    },
                    {
                        id: 'hn-act-1-3',
                        time: '15:30 - 17:30',
                        title: 'Thưởng thức Cafe Trứng Giảng & Dạo 36 Phố Phường',
                        category: 'food',
                        address: '39 Nguyễn Hữu Huân, Lý Thái Tổ, Hoàn Kiếm',
                        lat: 21.0328,
                        lng: 105.8546,
                        cost: 45000,
                        note: 'Vị béo ngậy của kem trứng hòa quyện vị đắng cafe đậm đà Hà Nội.'
                    },
                    {
                        id: 'hn-act-1-4',
                        time: '18:30 - 21:00',
                        title: 'Ăn tối Bún Chả Hương Liên (Obama)',
                        category: 'food',
                        address: '24 Lê Văn Hưu, Phan Chu Trinh, Hai Bà Trưng',
                        lat: 21.0180,
                        lng: 105.8550,
                        cost: 75000,
                        note: 'Thịt chả nướng thơm lừng, nem cua bể giòn rụm.'
                    }
                ]
            },
            {
                dayNumber: 2,
                date: '2026-11-26',
                title: 'Xuôi về Ninh Bình: Quần Thể Tràng An & Đỉnh Hang Múa',
                totalDistanceKm: 98.5,
                totalTravelMinutes: 115,
                activities: [
                    {
                        id: 'hn-act-2-1',
                        time: '08:30 - 12:30',
                        title: 'Du thuyền khám phá Danh thắng Tràng An',
                        category: 'activity',
                        address: 'Tràng An, Ninh Xuân, Hoa Lư, Ninh Bình',
                        lat: 20.2526,
                        lng: 105.9082,
                        cost: 250000,
                        note: 'Đi thuyền nan qua hang Tối, hang Sáng và phim trường Kong Skull Island.'
                    },
                    {
                        id: 'hn-act-2-2',
                        time: '12:30 - 14:00',
                        title: 'Ăn trưa Dê Núi Chính Thư & Cơm Cháy Ninh Bình',
                        category: 'food',
                        address: 'Thôn Khê Thượng, Ninh Xuân, Hoa Lư',
                        lat: 20.2580,
                        lng: 105.9120,
                        cost: 200000,
                        note: 'Thịt dê núi tái chanh chấm tương gừng và cơm cháy giòn rụm.'
                    },
                    {
                        id: 'hn-act-2-3',
                        time: '14:30 - 17:30',
                        title: 'Chinh phục Hang Múa ngắm toàn cảnh Tam Cốc',
                        category: 'sightseeing',
                        address: 'Thôn Khê Đầu Hạ, Ninh Xuân, Hoa Lư',
                        lat: 20.2319,
                        lng: 105.9388,
                        cost: 100000,
                        note: 'Leo 500 bậc đá lên Vạn Lý Trường Thành thu nhỏ ngắm trọn vẹn non nước Tam Cốc.'
                    }
                ]
            }
        ]
    },
    {
        id: 'trip-hagiang-2026',
        userId: 'user-admin',
        title: 'Vinh → Hà Giang · Lô Lô Chải · Đồng Văn · Mèo Vạc 9N8Đ',
        destination: 'Hà Giang (Đồng Văn - Mèo Vạc - Lô Lô Chải)',
        destinationKey: 'hagiang',
        startDate: '2026-11-28',
        endDate: '2026-12-06',
        coverImage: 'https://images.unsplash.com/photo-1570789210967-2cac24afeb00?auto=format&fit=crop&w=1200&q=80',
        budget: 7500000,
        description: 'Hành trình trọn vẹn khám phá vùng địa đầu Tổ quốc: Cột cờ Lũng Cú, bản cổ Lô Lô Chải, Dinh Vua Mèo, đèo Mã Pí Lèng và du thuyền sông Nho Quế.',
        totalDistanceKm: 320.0,
        totalTravelMinutes: 480,
        packingList: [
            { id: 'phg1', text: 'CCCD bản gốc / Bằng lái xe', done: true },
            { id: 'phg2', text: 'Áo ấm dày, găng tay chống gió', done: true },
            { id: 'phg3', text: 'Giày leo núi / thuốc chống say xe', done: true }
        ],
        days: [
            {
                dayNumber: 1,
                date: '2026-11-28',
                title: 'Khởi hành từ Vinh / Hà Nội đi Cột mốc Km0 Hà Giang',
                totalDistanceKm: 180.0,
                totalTravelMinutes: 240,
                activities: [
                    {
                        id: 'hg-act-1-1',
                        time: '08:00 - 12:00',
                        title: 'Xe xuất phát đưa đoàn đến Thành phố Hà Giang',
                        category: 'transport',
                        address: 'Trung tâm TP. Hà Giang',
                        lat: 22.8230,
                        lng: 104.9840,
                        cost: 250000,
                        note: 'Hành trình vượt qua những cung đường miền biên viễn ngắm đồi cọ rừng chè.'
                    },
                    {
                        id: 'hg-act-1-hotel',
                        time: '13:00 - 14:30',
                        title: 'Nhận phòng Khách sạn Phoenix Hà Giang',
                        category: 'hotel',
                        address: '92T Nguyễn Trãi, TP. Hà Giang',
                        lat: 22.8220,
                        lng: 104.9820,
                        cost: 600000,
                        note: 'Khách sạn 4 sao trung tâm thành phố, phòng tiện nghi chuẩn bị cho cung đèo hôm sau.'
                    },
                    {
                        id: 'hg-act-1-2',
                        time: '15:00 - 16:30',
                        title: 'Check-in Cột Mốc Km0 Hà Giang & Quảng Trường 26/3',
                        category: 'sightseeing',
                        address: 'Đường Nguyễn Trãi, TP. Hà Giang',
                        lat: 22.8230,
                        lng: 104.9840,
                        cost: 0,
                        note: 'Cột mốc lịch sử đánh dấu điểm bắt đầu con đường Hạnh Phúc huyền thoại.'
                    },
                    {
                        id: 'hg-act-1-3',
                        time: '18:30 - 20:30',
                        title: 'Ăn tối Cháo Ấu Tẩu Hương & Thịt lợn cắp nách nướng',
                        category: 'food',
                        address: 'Đường Nguyễn Trãi, TP. Hà Giang',
                        lat: 22.8240,
                        lng: 104.9850,
                        cost: 90000,
                        note: 'Món cháo ấu tẩu thơm bùi béo ngậy đặc sản có một không hai của núi rừng Hà Giang.'
                    }
                ]
            },
            {
                dayNumber: 2,
                date: '2026-11-29',
                title: 'Dốc Thẩm Mã, Rừng Thông Yên Minh & Dinh Thự Vua Mèo',
                totalDistanceKm: 95.0,
                totalTravelMinutes: 150,
                activities: [
                    {
                        id: 'hg-act-2-1',
                        time: '08:30 - 10:30',
                        title: 'Chụp ảnh tại Dốc Thẩm Mã & Cổng Trời Quản Bạ',
                        category: 'sightseeing',
                        address: 'Quản Bạ - Yên Minh, Hà Giang',
                        lat: 23.1420,
                        lng: 105.1520,
                        cost: 0,
                        note: 'Cung đèo 9 khúc uốn lượn nổi tiếng và ngắm Núi Đôi Cô Tiên tuyệt đẹp.'
                    },
                    {
                        id: 'hg-act-2-2',
                        time: '11:00 - 12:30',
                        title: 'Ăn trưa Phở Tráng Kìm & Bánh Tam Giác Mạch',
                        category: 'food',
                        address: 'Xã Quyết Tiến, Quản Bạ, Hà Giang',
                        lat: 23.0720,
                        lng: 105.0020,
                        cost: 50000,
                        note: 'Bánh phở tráng tay mềm dai thơm mùi gạo nương ăn cùng gà đồi.'
                    },
                    {
                        id: 'hg-act-2-3',
                        time: '14:00 - 16:30',
                        title: 'Thăm Dinh Thự Vua Mèo (Vương Chính Đức)',
                        category: 'sightseeing',
                        address: 'Xã Sà Phìn, Đồng Văn, Hà Giang',
                        lat: 23.2450,
                        lng: 105.2530,
                        cost: 25000,
                        note: 'Tòa dinh thự đá sa thạch và gỗ pơ mu tinh xảo trứ danh hơn 100 năm tuổi.'
                    },
                    {
                        id: 'hg-act-2-hotel',
                        time: '17:00 - 18:30',
                        title: 'Nhận phòng Đồng Văn Cliffside Resort / Khách sạn Hoa Cương',
                        category: 'hotel',
                        address: 'Phố Cổ Đồng Văn, Huyện Đồng Văn',
                        lat: 23.2780,
                        lng: 105.3620,
                        cost: 650000,
                        note: 'Nghỉ đêm ngay trung tâm Phố Cổ Đồng Văn, ngắm nhìn vách đá kỳ vĩ mây bao phủ.'
                    },
                    {
                        id: 'hg-act-2-4',
                        time: '19:00 - 21:30',
                        title: 'Ăn tối Thắng Cố & Bánh Cuốn Bà Bích Phố Cổ Đồng Văn',
                        category: 'food',
                        address: 'Phố Cổ Đồng Văn, Hà Giang',
                        lat: 23.2790,
                        lng: 105.3610,
                        cost: 80000,
                        note: 'Bánh cuốn trứng chấm nước súp nóng hổi và dạo chợ đêm Phố Cổ nhâm nhi cafe.'
                    }
                ]
            },
            {
                dayNumber: 3,
                date: '2026-11-30',
                title: 'Chinh phục Cột Cờ Lũng Cú & Bản Cổ Lô Lô Chải',
                totalDistanceKm: 45.0,
                totalTravelMinutes: 90,
                activities: [
                    {
                        id: 'hg-act-3-1',
                        time: '08:30 - 11:30',
                        title: 'Viếng Cột Cờ Quốc Gia Lũng Cú (Cực Bắc Tổ Quốc)',
                        category: 'sightseeing',
                        address: 'Xã Lũng Cú, Đồng Văn, Hà Giang',
                        lat: 23.3640,
                        lng: 105.3210,
                        cost: 25000,
                        note: 'Chạm tay vào lá cờ đỏ sao vàng 54m² thiêng liêng trên đỉnh núi Rồng.'
                    },
                    {
                        id: 'hg-act-3-hotel',
                        time: '12:00 - 14:00',
                        title: 'Nhận phòng Homestay Lô Lô Chải Xưa & Nay',
                        category: 'hotel',
                        address: 'Bản Lô Lô Chải, Xã Lũng Cú, Đồng Văn',
                        lat: 23.3640,
                        lng: 105.3210,
                        cost: 450000,
                        note: 'Trải nghiệm nhà trình tường mái ngói âm dương của người Lô Lô hoa bình yên.'
                    },
                    {
                        id: 'hg-act-3-2',
                        time: '14:30 - 17:30',
                        title: 'Dạo chơi Bản Lô Lô Chải & Cafe Cực Bắc',
                        category: 'activity',
                        address: 'Bản Lô Lô Chải, Lũng Cú',
                        lat: 23.3635,
                        lng: 105.3205,
                        cost: 40000,
                        note: 'Giao lưu văn hóa cùng đồng bào Lô Lô, ngắm hoa tam giác mạch trước hiên nhà cổ.'
                    },
                    {
                        id: 'hg-act-3-3',
                        time: '18:30 - 21:00',
                        title: 'Ăn tối Lẩu Gà Đen Hầm Sâm Đá & Rượu Ngô Men Lá',
                        category: 'food',
                        address: 'Bản Lô Lô Chải, Lũng Cú',
                        lat: 23.3640,
                        lng: 105.3210,
                        cost: 160000,
                        note: 'Thịt gà đen ngọt chắc cùng rau cải mèo luộc chấm trứng giầm mắm gừng thơm ấm áp.'
                    }
                ]
            },
            {
                dayNumber: 4,
                date: '2026-12-01',
                title: 'Đệ Nhất Đèo Mã Pí Lèng & Du Thuyền Hẻm Tu Sản Sông Nho Quế',
                totalDistanceKm: 40.0,
                totalTravelMinutes: 85,
                activities: [
                    {
                        id: 'hg-act-4-1',
                        time: '08:30 - 11:30',
                        title: 'Chinh phục Đèo Mã Pí Lèng (Vua Của Các Con Đèo)',
                        category: 'sightseeing',
                        address: 'Quốc lộ 4C, Pải Lủng, Mèo Vạc',
                        lat: 23.2010,
                        lng: 105.4210,
                        cost: 0,
                        note: 'Ngắm nhìn hẻm vực sâu thăm thẳm và dòng sông Nho Quế uốn lượn như dải lụa xanh.'
                    },
                    {
                        id: 'hg-act-4-2',
                        time: '12:00 - 15:30',
                        title: 'Đi thuyền khám phá Hẻm Tu Sản sông Nho Quế',
                        category: 'activity',
                        address: 'Bến thuyền Nho Quế 1, Mèo Vạc',
                        lat: 23.2030,
                        lng: 105.4240,
                        cost: 120000,
                        note: 'Ngồi thuyền máy lướt trên làn nước ngọc bích giữa hai vách đá sừng sững cao vút.'
                    },
                    {
                        id: 'hg-act-4-hotel',
                        time: '16:00 - 18:00',
                        title: 'Nhận phòng Mèo Vạc Clay House (Làng Pả Vi)',
                        category: 'hotel',
                        address: 'Làng văn hóa du lịch cộng đồng dân tộc Mông Pả Vi, Mèo Vạc',
                        lat: 23.1650,
                        lng: 105.4120,
                        cost: 550000,
                        note: 'Khu resort đất nung độc đáo giữa thung lũng Pả Vi thanh bình hoa mận nở rộ.'
                    },
                    {
                        id: 'hg-act-4-3',
                        time: '18:30 - 21:00',
                        title: 'Ăn tối Thịt Bò Khô Khói & Thắng Dền Nóng',
                        category: 'food',
                        address: 'Trung tâm Thị trấn Mèo Vạc, Hà Giang',
                        lat: 23.1620,
                        lng: 105.4150,
                        cost: 120000,
                        note: 'Thịt bò tươi vùng cao xào lá tỏi và bánh thắng dền thơm lừng mùi gừng ngọt ấm.'
                    }
                ]
            }
        ]
    }
];
