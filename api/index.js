import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json({ limit: "6mb" }));

const PROVINCES = ["กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ระยอง","ร้อยเอ็ด","ระนอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี"];

const RESTAURANT_CATEGORIES = [
  ["thai", "อาหารไทย", "เมนูไทยยอดนิยม"],
  ["snack", "อาหารว่าง", "ของว่างและอาหารเบา ๆ"],
  ["southern", "อาหารใต้", "รสจัดจ้านแบบปักษ์ใต้"],
  ["isan", "อาหารอีสาน", "เมนูอีสานรสแซ่บ"],
  ["northern", "อาหารเหนือ", "เมนูเหนือรสกลมกล่อม"],
  ["korean", "อาหารเกาหลี", "เมนูเกาหลี"],
  ["japanese", "อาหารญี่ปุ่น", "เมนูญี่ปุ่น"],
  ["chinese", "อาหารจีน", "เมนูจีน"],
  ["seafood", "อาหารทะเล", "เมนูจากทะเล"],
  ["coffee", "ร้านกาแฟ", "กาแฟและเครื่องดื่ม"],
  ["cafe", "คาเฟ่", "คาเฟ่และของหวาน"],
  ["dessert", "ของหวาน", "ขนมไทยและขนมหวาน"],
  ["seaside", "อาหารริมทะเล", "อาหารริมทะเลและร้านท้องถิ่น"],
];

const FOOD_CATEGORIES = [
  ["main", "อาหารจานหลัก"],
  ["rice-noodle", "ข้าวและก๋วยเตี๋ยว"],
  ["soup", "ซุปและต้ม"],
  ["salad", "สลัดและยำ"],
  ["drink", "เครื่องดื่ม"],
  ["dessert", "ของหวาน"],
  ["snack", "ของว่าง"],
];

const JOURNEY_FEELINGS = ["อร่อยมาก", "ชอบมาก", "อยากกลับมากินอีก", "ประทับใจ", "คุ้มค่า"];
const QUIZ_PERSONALITIES = ["spicy", "sweet", "seaside", "cafe", "classic"];
const MISSIONS = [
  { key: "first_journey", title: "บันทึกประสบการณ์อาหารครั้งแรก", description: "บันทึก My Food Journey ครั้งแรกของคุณ", goal: 1, metric: "journeys", badge: "จานแรก" },
  { key: "restaurant_hunter", title: "ค้นพบร้านอาหารใหม่", description: "บันทึกประสบการณ์จากร้านอาหารอย่างน้อย 2 ร้าน", goal: 2, metric: "distinct_restaurants", badge: "นักล่าร้านอร่อย" },
  { key: "province_explorer", title: "สำรวจร้านอาหารในจังหวัดใหม่", description: "สะสมตราประทับจังหวัดแรกใน Halal Food Passport", goal: 1, metric: "stamps", badge: "นักเดินทางฮาลาล" },
  { key: "new_cuisine", title: "ลองค้นหาอาหารประเภทใหม่", description: "มีร้านโปรดหรือบันทึกประสบการณ์ในอาหารต่างประเภทกันอย่างน้อย 2 ประเภท", goal: 2, metric: "categories", badge: "นักสำรวจรสชาติ" },
  { key: "favorite_menu", title: "บันทึกเมนูอาหารที่ชื่นชอบ", description: "บันทึกเมนูอาหารในประสบการณ์ของคุณอย่างน้อย 1 เมนู", goal: 1, metric: "menu_journeys", badge: "นักบันทึกเมนู" },
];

const PROVINCE_CENTERS = {
  "กรุงเทพมหานคร": [13.7563, 100.5018],
  "กระบี่": [8.0863, 98.9063],
  "กาญจนบุรี": [14.0227, 99.5328],
  "กาฬสินธุ์": [16.4385, 103.506],
  "กำแพงเพชร": [16.4828, 99.5227],
  "ขอนแก่น": [16.4419, 102.836],
  "จันทบุรี": [12.6113, 102.1035],
  "ฉะเชิงเทรา": [13.6904, 101.0768],
  "ชลบุรี": [13.3611, 100.9847],
  "ชัยนาท": [15.1852, 100.1251],
  "ชัยภูมิ": [15.8068, 102.0317],
  "ชุมพร": [10.493, 99.18],
  "เชียงราย": [19.9105, 99.8406],
  "เชียงใหม่": [18.7883, 98.9853],
  "ตรัง": [7.5563, 99.6114],
  "ตราด": [12.242, 102.5175],
  "ตาก": [16.8839, 99.1259],
  "นครนายก": [14.2069, 101.2131],
  "นครปฐม": [13.8199, 100.0622],
  "นครพนม": [17.4085, 104.7833],
  "นครราชสีมา": [14.9799, 102.0977],
  "นครศรีธรรมราช": [8.4304, 99.9631],
  "นครสวรรค์": [15.703, 100.1367],
  "นนทบุรี": [13.8591, 100.5217],
  "นราธิวาส": [6.4255, 101.8253],
  "น่าน": [18.7756, 100.771],
  "บึงกาฬ": [18.3609, 103.6466],
  "บุรีรัมย์": [14.9951, 103.1028],
  "ปทุมธานี": [14.0208, 100.525],
  "ประจวบคีรีขันธ์": [11.8126, 99.7973],
  "ปราจีนบุรี": [14.0509, 101.372],
  "ปัตตานี": [6.8692, 101.2501],
  "พระนครศรีอยุธยา": [14.3532, 100.5689],
  "พะเยา": [19.1664, 99.9019],
  "พังงา": [8.4501, 98.5293],
  "พัทลุง": [7.6167, 100.074],
  "พิจิตร": [16.4418, 100.3487],
  "พิษณุโลก": [16.8211, 100.2659],
  "เพชรบุรี": [13.1119, 99.9443],
  "เพชรบูรณ์": [16.419, 101.1567],
  "แพร่": [18.1446, 100.1408],
  "ภูเก็ต": [7.8804, 98.3923],
  "มหาสารคาม": [16.1851, 103.3],
  "มุกดาหาร": [16.542, 104.72],
  "แม่ฮ่องสอน": [19.302, 97.9654],
  "ยโสธร": [15.7926, 104.1452],
  "ยะลา": [6.541, 101.2804],
  "ระยอง": [12.6814, 101.2816],
  "ร้อยเอ็ด": [16.0538, 103.652],
  "ระนอง": [9.9529, 98.6085],
  "ราชบุรี": [13.5283, 99.8134],
  "ลพบุรี": [14.7995, 100.6534],
  "ลำปาง": [18.2888, 99.4935],
  "ลำพูน": [18.5745, 99.0087],
  "เลย": [17.486, 101.7223],
  "ศรีสะเกษ": [15.1186, 104.322],
  "สกลนคร": [17.1664, 104.1486],
  "สงขลา": [7.1756, 100.614],
  "สตูล": [6.6238, 100.0674],
  "สมุทรปราการ": [13.5991, 100.5967],
  "สมุทรสงคราม": [13.4098, 100.0023],
  "สมุทรสาคร": [13.5475, 100.2744],
  "สระแก้ว": [13.824, 102.0645],
  "สระบุรี": [14.5289, 100.9108],
  "สิงห์บุรี": [14.89, 100.3967],
  "สุโขทัย": [17.0068, 99.8264],
  "สุพรรณบุรี": [14.4745, 100.1177],
  "สุราษฎร์ธานี": [9.1382, 99.3215],
  "สุรินทร์": [14.8829, 103.4936],
  "หนองคาย": [17.8783, 102.742],
  "หนองบัวลำภู": [17.2218, 102.426],
  "อ่างทอง": [14.5896, 100.455],
  "อำนาจเจริญ": [15.8656, 104.6258],
  "อุดรธานี": [17.4138, 102.7877],
  "อุตรดิตถ์": [17.62, 100.0993],
  "อุทัยธานี": [15.3835, 100.0247],
  "อุบลราชธานี": [15.2287, 104.8569],
};

const CURATED_OSM_RESTAURANTS = [  { osm_id: "node/1058873070", name: "Bung Roon Halal Food", province: "สตูล", lat: 6.4873766, lng: 99.3059561, cuisine: "thai", hours: "", phone: "" },
  { osm_id: "node/1171815833", name: "Muslim Restaurant", province: "ระนอง", lat: 9.9643255, lng: 98.6341031, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/1862692494", name: "ร้านอาหารอิสลามมารืยา", province: "แม่ฮ่องสอน", lat: 18.1592039, lng: 97.9235649, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/2141043650", name: "Parichard", province: "เชียงใหม่", lat: 19.9173604, lng: 99.2107501, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/2142300243", name: "Rimnum Restaurant", province: "เชียงใหม่", lat: 19.9083176, lng: 99.2018876, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/2407613183", name: "ร้านอาหารอิสลาม", province: "นครศรีธรรมราช", lat: 9.2129536, lng: 99.8615813, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/2408851431", name: "ร้านอาหาร บังบ่าว", province: "นครศรีธรรมราช", lat: 8.440697, lng: 99.9690809, cuisine: "regional;thai", hours: "15:00-23:30", phone: "" },
  { osm_id: "node/2412873389", name: "เปาะเล็บเนื้อย่าง", province: "นราธิวาส", lat: 6.4391428, lng: 101.8256021, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/2421845453", name: "สวนอาหารจันทร์เสี้ยว", province: "กรุงเทพมหานคร", lat: 13.7374494, lng: 100.6668387, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/2716451601", name: "Rosprasert Muslim Food", province: "เชียงราย", lat: 19.9082099, lng: 99.8294562, cuisine: "thai", hours: "Mo-Su 07:00-20:00", phone: "+6653715296;+66896337660" },
  { osm_id: "node/2771943619", name: "Turkish Restaurant & Breakfast", province: "ชลบุรี", lat: 12.9310829, lng: 100.886324, cuisine: "turkish;kebab;breakfast;hal", hours: "24/7", phone: "" },
  { osm_id: "node/3016616688", name: "ครัวโนรี", province: "กรุงเทพมหานคร", lat: 13.8257019, lng: 100.7522987, cuisine: "regional", hours: "", phone: "+66 2 9145000" },
  { osm_id: "node/3036536065", name: "Ikfeef Shabu", province: "กรุงเทพมหานคร", lat: 13.8024992, lng: 100.511898, cuisine: "", hours: "", phone: "" },
  { osm_id: "node/3180992658", name: "อาซัน", province: "นราธิวาส", lat: 6.4576232, lng: 101.3425548, cuisine: "regional", hours: "", phone: "" },
  { osm_id: "node/3303524182", name: "Roti street stall", province: "กรุงเทพมหานคร", lat: 13.7539331, lng: 100.5304155, cuisine: "thai", hours: "Evenings only. Closed Mondays.", phone: "" },
];

function dishHintCategories(q) {
  const t = String(q || "").toLowerCase();
  const set = new Set();
  const rules = [
    [/ข้าวมันไก่|ข้าวหมก|ข้าวผัด|ข้าวแกง|ข้าวซอย|ต้มยำ|แกงเขียวหวาน|แกงมัสมั่น|แกงพะแนง|แกงเผ็ด|ผัดไทย|ผัดกะเพรา|ข้าวต้ม|chicken rice|biryani|tom yum|pad thai/, ["thai"]],
    [/ข้าวซอย|น้ำพริกหนุ่ม|ไส้อั่ว/, ["northern", "thai"]],
    [/ส้มตำ|ลาบ|น้ำตก|ไส้กรอกอีสาน|ปลาร้า|som tam|laab/, ["isan", "thai"]],
    [/ข้าวหมก|แกงมัสมั่น|โรตี|มลายู|roti/, ["southern", "thai"]],
    [/โรตี|ขนม|ของหวาน|เค้ก|ชา|กาแฟ|dessert|coffee|cake/, ["dessert", "cafe", "coffee", "snack"]],
    [/ซีฟู้ด|อาหารทะเล|กุ้ง|ปู|ปลา|หอย|หมึก|seafood/, ["seafood", "seaside"]],
    [/ซูชิ|ซาซิมิ|ราเมง|ญี่ปุ่น|sushi|ramen/, ["japanese"]],
    [/กิมจิ|เกาหลี|บิบิมบับ|kimchi|korean/, ["korean"]],
    [/ติ่มซำ|บะหมี่|เย็นตาโฟ|จีน|dim sum/, ["chinese"]],
  ];
  rules.forEach(([re, cats]) => {
    if (re.test(t)) cats.forEach((c) => set.add(c));
  });
  return [...set];
}

const DATA_SOURCES = [  ["openstreetmap", "OpenStreetMap", "แผนที่สาธารณะ", "ข้อมูลร้านอาหารที่มีแท็ก diet:halal=yes จาก OpenStreetMap ทั่วประเทศไทย", "ODbL 1.0 (OpenStreetMap contributors)", "https://www.openstreetmap.org"],
  ["google_places", "Google Places API", "ฐานข้อมูลธุรกิจ/แผนที่ออนไลน์", "ร้านอาหารฮาลาลยอดนิยมรายจังหวัดจาก Google Places สูงสุด 20 ร้านต่อจังหวัด", "Google Maps Platform Terms of Service", "https://places.googleapis.com"],
  ["owner_submissions", "เจ้าของร้านและผู้ใช้งาน", "แพลตฟอร์ม", "ข้อมูลที่เจ้าของร้านหรือผู้ใช้งานเสนอเพิ่มเข้าสู่ระบบและผ่านการตรวจสอบ", "ข้อมูลที่ส่งโดยเจ้าของร้าน/ผู้ใช้งาน", ""],
  ["admin_curated", "ผู้ดูแลระบบ", "การจัดการข้อมูล", "ข้อมูลที่ผู้ดูแลระบบเพิ่มหรือปรับปรุงจากแหล่งข้อมูลที่ตรวจสอบแล้ว", "จัดการโดยผู้ดูแลระบบ", ""],
];

const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, display_name TEXT NOT NULL DEFAULT '', email TEXT DEFAULT '', password_hash TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', phone TEXT DEFAULT '', avatar TEXT DEFAULT '', bio TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS provinces (id INTEGER PRIMARY KEY AUTOINCREMENT, name_th TEXT UNIQUE NOT NULL, name_en TEXT DEFAULT '')",
  "CREATE TABLE IF NOT EXISTS districts (id INTEGER PRIMARY KEY AUTOINCREMENT, province_id INTEGER NOT NULL, name_th TEXT NOT NULL, UNIQUE(province_id, name_th), FOREIGN KEY (province_id) REFERENCES provinces(id))",
  "CREATE TABLE IF NOT EXISTS subdistricts (id INTEGER PRIMARY KEY AUTOINCREMENT, district_id INTEGER NOT NULL, name_th TEXT NOT NULL, UNIQUE(district_id, name_th), FOREIGN KEY (district_id) REFERENCES districts(id))",
  "CREATE TABLE IF NOT EXISTS restaurant_categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE NOT NULL, slug TEXT UNIQUE NOT NULL, description TEXT DEFAULT '', sort_order INTEGER DEFAULT 0)",
  "CREATE TABLE IF NOT EXISTS food_categories (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT UNIQUE NOT NULL, slug TEXT UNIQUE NOT NULL, sort_order INTEGER DEFAULT 0)",
  "CREATE TABLE IF NOT EXISTS restaurants (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, province TEXT NOT NULL, district TEXT DEFAULT '', subdistrict TEXT DEFAULT '', address TEXT DEFAULT '', lat REAL, lng REAL, types TEXT DEFAULT '[]', hours TEXT DEFAULT '', phone TEXT DEFAULT '', about TEXT DEFAULT '', cover_image TEXT DEFAULT '', price_min REAL DEFAULT 0, price_max REAL DEFAULT 0, open_status TEXT DEFAULT '', source TEXT DEFAULT 'owner', external_id TEXT DEFAULT '', source_url TEXT DEFAULT '', source_rating REAL DEFAULT 0, source_review_count INTEGER DEFAULT 0, photo_ref TEXT DEFAULT '', moderation_status TEXT DEFAULT 'pending', approved INTEGER DEFAULT 0, is_demo INTEGER DEFAULT 0, owner_id INTEGER, rejected_reason TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (owner_id) REFERENCES users(id))",
  "CREATE TABLE IF NOT EXISTS restaurant_category_links (restaurant_id INTEGER NOT NULL, category_id INTEGER NOT NULL, PRIMARY KEY (restaurant_id, category_id), FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE, FOREIGN KEY (category_id) REFERENCES restaurant_categories(id))",
  "CREATE TABLE IF NOT EXISTS restaurant_images (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER NOT NULL, image TEXT NOT NULL, caption TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS menus (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER NOT NULL, name TEXT NOT NULL, description TEXT DEFAULT '', price REAL DEFAULT 0, image TEXT DEFAULT '', category_id INTEGER, available INTEGER DEFAULT 1, source_name TEXT DEFAULT '', source_url TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE, FOREIGN KEY (category_id) REFERENCES food_categories(id))",
  "CREATE TABLE IF NOT EXISTS data_sources (id INTEGER PRIMARY KEY AUTOINCREMENT, key TEXT UNIQUE NOT NULL, name TEXT NOT NULL, type TEXT DEFAULT '', description TEXT DEFAULT '', license TEXT DEFAULT '', url TEXT DEFAULT '', enabled INTEGER DEFAULT 1, last_synced_at TEXT DEFAULT '', last_status TEXT DEFAULT '', last_count INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS halal_certifications (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER UNIQUE NOT NULL, status TEXT NOT NULL DEFAULT 'unverified', issuer TEXT DEFAULT '', cert_no TEXT DEFAULT '', valid_from TEXT DEFAULT '', valid_until TEXT DEFAULT '', document_image TEXT DEFAULT '', verified_at TEXT DEFAULT '', verified_by TEXT DEFAULT '', reject_reason TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER NOT NULL, user_id INTEGER NOT NULL, display_name TEXT DEFAULT '', rating INTEGER NOT NULL CHECK(rating >= 1 AND rating <= 5), comment TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE, FOREIGN KEY (user_id) REFERENCES users(id))",
  "CREATE TABLE IF NOT EXISTS review_images (id INTEGER PRIMARY KEY AUTOINCREMENT, review_id INTEGER NOT NULL, image TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS review_reports (id INTEGER PRIMARY KEY AUTOINCREMENT, review_id INTEGER NOT NULL, reporter_id INTEGER, reason TEXT DEFAULT '', status TEXT DEFAULT 'open', created_at TEXT DEFAULT (datetime('now')), resolved_at TEXT DEFAULT '', FOREIGN KEY (review_id) REFERENCES reviews(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS favorites (user_id INTEGER NOT NULL, restaurant_id INTEGER NOT NULL, created_at TEXT DEFAULT (datetime('now')), PRIMARY KEY (user_id, restaurant_id), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS restaurant_reports (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER, user_id INTEGER, report_type TEXT DEFAULT 'restaurant', message TEXT NOT NULL, contact TEXT DEFAULT '', status TEXT DEFAULT 'open', admin_reply TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), resolved_at TEXT DEFAULT '', FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE SET NULL, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL)",
  "CREATE TABLE IF NOT EXISTS owner_claims (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, restaurant_id INTEGER NOT NULL, status TEXT DEFAULT 'pending', message TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), reviewed_by INTEGER, reviewed_at TEXT DEFAULT '', FOREIGN KEY (user_id) REFERENCES users(id), FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS admin_logs (id INTEGER PRIMARY KEY AUTOINCREMENT, admin_id INTEGER, action TEXT NOT NULL, target_type TEXT DEFAULT '', target_id INTEGER, details TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (admin_id) REFERENCES users(id))",
  "CREATE TABLE IF NOT EXISTS notifications (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, title TEXT NOT NULL, body TEXT DEFAULT '', is_read INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS password_reset_requests (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, email TEXT DEFAULT '', status TEXT DEFAULT 'pending', created_at TEXT DEFAULT (datetime('now')), resolved_at TEXT DEFAULT '', FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS app_meta (key TEXT PRIMARY KEY, value TEXT DEFAULT '')",
  "CREATE TABLE IF NOT EXISTS food_journeys (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, restaurant_id INTEGER NOT NULL, menu_id INTEGER, menu_name TEXT NOT NULL DEFAULT '', province TEXT NOT NULL DEFAULT '', feeling TEXT NOT NULL DEFAULT '', note TEXT DEFAULT '', image TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE, FOREIGN KEY (menu_id) REFERENCES menus(id) ON DELETE SET NULL)",
  "CREATE TABLE IF NOT EXISTS passport_stamps (user_id INTEGER NOT NULL, province TEXT NOT NULL, restaurant_id INTEGER, created_at TEXT DEFAULT (datetime('now')), PRIMARY KEY (user_id, province), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE SET NULL)",
  "CREATE TABLE IF NOT EXISTS quiz_results (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, answers TEXT DEFAULT '[]', personality TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)",
  "CREATE TABLE IF NOT EXISTS user_badges (user_id INTEGER NOT NULL, mission_key TEXT NOT NULL, badge_name TEXT DEFAULT '', earned_at TEXT DEFAULT (datetime('now')), PRIMARY KEY (user_id, mission_key), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE)",
  "CREATE INDEX IF NOT EXISTS idx_journeys_user ON food_journeys(user_id)",
  "CREATE INDEX IF NOT EXISTS idx_journeys_restaurant ON food_journeys(restaurant_id)",
  "CREATE INDEX IF NOT EXISTS idx_passport_user ON passport_stamps(user_id)",
  "CREATE INDEX IF NOT EXISTS idx_quiz_user ON quiz_results(user_id)",
  "CREATE INDEX IF NOT EXISTS idx_badges_user ON user_badges(user_id)",
  "CREATE INDEX IF NOT EXISTS idx_restaurants_province ON restaurants(province)",
  "CREATE INDEX IF NOT EXISTS idx_restaurants_approved ON restaurants(approved)",
  "CREATE INDEX IF NOT EXISTS idx_restaurants_name ON restaurants(name)",
  "CREATE INDEX IF NOT EXISTS idx_restaurants_owner ON restaurants(owner_id)",
  "CREATE INDEX IF NOT EXISTS idx_restaurant_categories_slug ON restaurant_categories(slug)",
  "CREATE INDEX IF NOT EXISTS idx_menus_restaurant ON menus(restaurant_id)",
  "CREATE INDEX IF NOT EXISTS idx_menus_name ON menus(name)",
  "CREATE INDEX IF NOT EXISTS idx_certs_status ON halal_certifications(status)",
  "CREATE INDEX IF NOT EXISTS idx_reviews_restaurant ON reviews(restaurant_id)",
  "CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id)",
  "CREATE INDEX IF NOT EXISTS idx_reports_status ON restaurant_reports(status)",
  "CREATE INDEX IF NOT EXISTS idx_notifications_user ON notifications(user_id)",
];

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function randomHex(bytes) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return [...arr].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function derivePassword(password, salt, iterations) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: iterations, hash: "SHA-256" }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function makePassword(password) {
  const salt = randomHex(16);
  const iterations = 100000;
  const hash = await derivePassword(password, salt, iterations);
  return { salt: salt, hash: iterations + "$" + hash };
}

async function verifyPassword(password, stored, salt) {
  const text = String(stored || "");
  const parts = text.split("$");
  if (parts.length === 2) {
    const hash = await derivePassword(password, salt, Number(parts[0]) || 8000);
    return hash === parts[1];
  }
  const hash = await derivePassword(password, salt, 8000);
  return hash === text;
}

function parseJson(text, fallback) {
  try {
    const value = JSON.parse(text);
    return value === null || value === undefined ? fallback : value;
  } catch {
    return fallback;
  }
}

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function effectiveHalalStatus(status, validUntil) {
  const st = status || "unverified";
  if (st === "verified" && validUntil && String(validUntil).slice(0, 10) < todayStr()) return "expired";
  return st;
}

function cleanText(value, max, required, label) {
  const s = String(value === undefined || value === null ? "" : value).trim();
  if (required && !s) throw new ApiError(400, "กรุณากรอก" + label);
  if (s.length > max) throw new ApiError(400, label + "ยาวเกินกำหนด");
  return s;
}

function cleanEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "กรุณากรอกอีเมลให้ถูกต้อง");
  return email;
}

function cleanImage(value, max, label) {
  if (value === undefined || value === null || value === "") return "";
  const s = String(value);
  if (!/^data:image\/(png|jpeg|jpg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(s)) throw new ApiError(400, label + " ต้องเป็นไฟล์รูปภาพ JPG, PNG, WEBP หรือ GIF");
  if (s.length > max) throw new ApiError(400, label + " มีขนาดใหญ่เกินกำหนด");
  return s;
}

function cleanDocument(value, max, label) {
  if (value === undefined || value === null || value === "") return "";
  const s = String(value);
  if (!/^data:(image\/(png|jpeg|jpg|webp|gif)|application\/pdf);base64,[A-Za-z0-9+/=]+$/.test(s)) throw new ApiError(400, label + " ต้องเป็นไฟล์รูปภาพหรือ PDF");
  if (s.length > max) throw new ApiError(400, label + " มีขนาดใหญ่เกินกำหนด");
  return s;
}

function cleanCoords(latValue, lngValue) {
  let lat = latValue === undefined || latValue === null || latValue === "" ? null : Number(latValue);
  let lng = lngValue === undefined || lngValue === null || lngValue === "" ? null : Number(lngValue);
  if (lat !== null && (Number.isNaN(lat) || lat < -90 || lat > 90)) throw new ApiError(400, "ละติจูดไม่ถูกต้อง");
  if (lng !== null && (Number.isNaN(lng) || lng < -180 || lng > 180)) throw new ApiError(400, "ลองจิจูดไม่ถูกต้อง");
  if ((lat === null) !== (lng === null)) throw new ApiError(400, "กรุณากรอกละติจูดและลองจิจูดพร้อมกัน");
  return { lat: lat, lng: lng };
}

function cleanPriceRange(minValue, maxValue) {
  let min = Number(minValue || 0);
  let max = Number(maxValue || 0);
  if (Number.isNaN(min) || min < 0) throw new ApiError(400, "ราคาต่ำสุดไม่ถูกต้อง");
  if (Number.isNaN(max) || max < 0) throw new ApiError(400, "ราคาสูงสุดไม่ถูกต้อง");
  if (min > 0 && max > 0 && min > max) throw new ApiError(400, "ราคาต่ำสุดต้องไม่มากกว่าราคาสูงสุด");
  return { min: Math.round(min * 100) / 100, max: Math.round(max * 100) / 100 };
}

function haversineKm(lat1, lng1, lat2, lng2) {
  const R = 6371;
  const toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

function mapUser(u) {
  if (!u) return null;
  return {
    id: u.id,
    username: u.username,
    display_name: u.display_name || "",
    email: u.email || "",
    phone: u.phone || "",
    avatar: u.avatar || "",
    bio: u.bio || "",
    role: u.role || "user",
    created_at: u.created_at,
  };
}

function splitConcat(value) {
  return value ? String(value).split("||") : [];
}

function mapRestaurant(row) {
  if (!row) return null;
  const names = splitConcat(row.cat_names);
  const slugs = splitConcat(row.cat_slugs);
  const ids = splitConcat(row.cat_ids);
  const categories = names.map((name, i) => ({ id: Number(ids[i]) || 0, name: name, slug: slugs[i] || "" }));
  const halalStatus = effectiveHalalStatus(row.halal_status, row.halal_valid_until);
  return {
    id: row.id,
    name: row.name,
    province: row.province || "",
    district: row.district || "",
    subdistrict: row.subdistrict || "",
    address: row.address || "",
    lat: row.lat === null || row.lat === undefined ? null : Number(row.lat),
    lng: row.lng === null || row.lng === undefined ? null : Number(row.lng),
    hours: row.hours || "",
    phone: row.phone || "",
    about: row.about || "",
    cover_image: row.cover_image || (row.photo_ref ? "/api/place-photo?ref=" + encodeURIComponent(row.photo_ref) : ""),
    photo_ref: row.photo_ref || "",
    source_rating: Number(row.source_rating || 0),
    source_review_count: Number(row.source_review_count || 0),
    price_min: Number(row.price_min || 0),
    price_max: Number(row.price_max || 0),
    open_status: row.open_status || "",
    source: row.source || "",
    source_url: row.source_url || "",
    moderation_status: row.moderation_status || (row.approved ? "approved" : "pending"),
    approved: !!row.approved,
    owner_id: row.owner_id || null,
    rejected_reason: row.rejected_reason || "",
    created_at: row.created_at || "",
    updated_at: row.updated_at || "",
    categories: categories,
    rating: Number(row.avg_rating || 0),
    review_count: Number(row.review_count || 0),
    menu_count: Number(row.menu_count || 0),
    halal_status: halalStatus,
    halal: {
      status: halalStatus,
      stored_status: row.halal_status || "unverified",
      issuer: row.halal_issuer || "",
      cert_no: row.halal_cert_no || "",
      valid_from: row.halal_valid_from || "",
      valid_until: row.halal_valid_until || "",
      document_image: row.halal_document_image || "",
      verified_at: row.halal_verified_at || "",
      verified_by: row.halal_verified_by || "",
      reject_reason: row.halal_reject_reason || "",
    },
    favorite: !!row.favorite,
  };
}

const REST_SELECT = `SELECT r.*, COALESCE(agg.avg_rating, 0) AS avg_rating, COALESCE(agg.review_count, 0) AS review_count,
  (SELECT COUNT(*) FROM menus m WHERE m.restaurant_id = r.id) AS menu_count,
  COALESCE(h.status, 'unverified') AS halal_status, h.issuer AS halal_issuer, h.cert_no AS halal_cert_no,
  h.valid_from AS halal_valid_from, h.valid_until AS halal_valid_until, h.document_image AS halal_document_image,
  h.verified_at AS halal_verified_at, h.verified_by AS halal_verified_by, h.reject_reason AS halal_reject_reason,
  (SELECT GROUP_CONCAT(rc.id, '||') FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id) AS cat_ids,
  (SELECT GROUP_CONCAT(rc.name, '||') FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id) AS cat_names,
  (SELECT GROUP_CONCAT(rc.slug, '||') FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id) AS cat_slugs
  FROM restaurants r
  LEFT JOIN (SELECT restaurant_id, ROUND(AVG(rating), 1) AS avg_rating, COUNT(*) AS review_count FROM reviews GROUP BY restaurant_id) agg ON agg.restaurant_id = r.id
  LEFT JOIN halal_certifications h ON h.restaurant_id = r.id`;

function mapMenu(m) {
  return {
    id: m.id,
    restaurant_id: m.restaurant_id,
    name: m.name,
    description: m.description || "",
    price: Number(m.price || 0),
    image: m.image || "",
    category_id: m.category_id || null,
    category_name: m.category_name || "",
    available: m.available === undefined ? true : !!m.available,
    source_name: m.source_name || "",
    source_url: m.source_url || "",
    created_at: m.created_at || "",
  };
}

async function runStatements(db, statements) {
  for (let i = 0; i < statements.length; i += 50) {
    await db.batch(statements.slice(i, i + 50));
  }
}

async function tableColumns(db, table) {
  const result = await db.prepare("PRAGMA table_info(" + table + ")").all();
  return new Set(result.results.map((r) => r.name));
}

async function ensureColumn(db, table, column, definition) {
  const cols = await tableColumns(db, table);
  if (!cols.has(column)) {
    await db.prepare("ALTER TABLE " + table + " ADD COLUMN " + column + " " + definition).run();
  }
}

async function ensureArea(db, province, district, subdistrict) {
  const p = await db.prepare("SELECT id FROM provinces WHERE name_th = ?").bind(province).first();
  if (!p) return;
  let districtId = null;
  if (district) {
    await db.prepare("INSERT OR IGNORE INTO districts (province_id, name_th) VALUES (?, ?)").bind(p.id, district).run();
    const d = await db.prepare("SELECT id FROM districts WHERE province_id = ? AND name_th = ?").bind(p.id, district).first();
    districtId = d ? d.id : null;
  }
  if (districtId && subdistrict) {
    await db.prepare("INSERT OR IGNORE INTO subdistricts (district_id, name_th) VALUES (?, ?)").bind(districtId, subdistrict).run();
  }
}

async function ensureRestaurantCategories(db, restaurantId, categoryIds) {
  await db.prepare("DELETE FROM restaurant_category_links WHERE restaurant_id = ?").bind(restaurantId).run();
  const ids = [...new Set((Array.isArray(categoryIds) ? categoryIds : []).map((x) => Number(x)).filter((x) => Number.isInteger(x) && x > 0))];
  if (!ids.length) return;
  const check = await db.prepare("SELECT id FROM restaurant_categories WHERE id IN (" + ids.map(() => "?").join(",") + ")").bind(...ids).all();
  const valid = check.results.map((r) => r.id);
  if (valid.length) {
    await runStatements(db, valid.map((id) => db.prepare("INSERT OR IGNORE INTO restaurant_category_links (restaurant_id, category_id) VALUES (?, ?)").bind(restaurantId, id)));
  }
}

async function writeAdminLog(adminId, action, targetType, targetId, details) {
  await env.DB.prepare("INSERT INTO admin_logs (admin_id, action, target_type, target_id, details) VALUES (?,?,?,?,?)")
    .bind(adminId || null, action, targetType || "", targetId || null, details || "")
    .run();
}

async function notifyUser(userId, title, body) {
  if (!userId) return;
  await env.DB.prepare("INSERT INTO notifications (user_id, title, body) VALUES (?,?,?)").bind(userId, title, body || "").run();
}

async function recordSourceSync(key, status, count) {
  await env.DB.prepare("UPDATE data_sources SET last_synced_at = datetime('now'), last_status = ?, last_count = ? WHERE key = ?").bind(String(status || "").slice(0, 300), Number(count || 0), key).run();
}

async function addPassportStamp(userId, province, restaurantId) {
  if (!userId || !province) return;
  await env.DB.prepare("INSERT INTO passport_stamps (user_id, province, restaurant_id, created_at) VALUES (?,?,?,datetime('now')) ON CONFLICT(user_id, province) DO UPDATE SET restaurant_id = excluded.restaurant_id, created_at = datetime('now')").bind(userId, province, restaurantId || null).run();
}

async function evaluateMissions(userId) {
  const db = env.DB;
  const one = async (sql, ...params) => {
    const row = await db.prepare(sql).bind(...params).first();
    return row ? Number(row.c || 0) : 0;
  };
  const metrics = {
    journeys: await one("SELECT COUNT(*) AS c FROM food_journeys WHERE user_id = ?", userId),
    distinct_restaurants: await one("SELECT COUNT(DISTINCT restaurant_id) AS c FROM food_journeys WHERE user_id = ?", userId),
    stamps: await one("SELECT COUNT(*) AS c FROM passport_stamps WHERE user_id = ?", userId),
    categories: await one("SELECT COUNT(DISTINCT l.category_id) AS c FROM restaurant_category_links l WHERE l.restaurant_id IN (SELECT restaurant_id FROM food_journeys WHERE user_id = ? UNION SELECT restaurant_id FROM favorites WHERE user_id = ?)", userId, userId),
    menu_journeys: await one("SELECT COUNT(*) AS c FROM food_journeys WHERE user_id = ? AND menu_name != ''", userId),
  };
  const existingRows = await db.prepare("SELECT mission_key, earned_at FROM user_badges WHERE user_id = ?").bind(userId).all();
  const existing = new Map(existingRows.results.map((r) => [r.mission_key, r.earned_at]));
  const inserts = [];
  const newly = [];
  const missions = MISSIONS.map((m) => {
    const raw = metrics[m.metric] || 0;
    const completed = raw >= m.goal;
    if (completed && !existing.has(m.key)) {
      inserts.push(db.prepare("INSERT OR IGNORE INTO user_badges (user_id, mission_key, badge_name) VALUES (?,?,?)").bind(userId, m.key, m.badge));
      newly.push({ mission_key: m.key, title: m.title, description: m.description, badge_name: m.badge });
    }
    return { key: m.key, title: m.title, description: m.description, goal: m.goal, progress: Math.min(raw, m.goal), raw_progress: raw, completed: completed, badge_name: m.badge, earned_at: existing.get(m.key) || "" };
  });
  if (inserts.length) await runStatements(db, inserts);
  for (const badge of newly) {
    await notifyUser(userId, "ได้รับเหรียญตราใหม่", "ภารกิจ: " + badge.title + " — " + badge.badge_name);
  }
  const badgesRows = await db.prepare("SELECT * FROM user_badges WHERE user_id = ? ORDER BY earned_at DESC, mission_key").bind(userId).all();
  return { missions: missions, badges: badgesRows.results, newly_earned: newly, stats: metrics };
}

async function ensureHalalRow(db, restaurantId) {
  await db.prepare("INSERT OR IGNORE INTO halal_certifications (restaurant_id, status) VALUES (?, 'unverified')").bind(restaurantId).run();
}

async function ownerOfRestaurant(user, restaurantId) {
  const row = await env.DB.prepare("SELECT id, owner_id FROM restaurants WHERE id = ?").bind(restaurantId).first();
  if (!row) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
  const admin = user && user.role === "admin";
  if (!admin && (!user || row.owner_id !== user.id)) throw new ApiError(403, "คุณไม่มีสิทธิ์จัดการร้านนี้");
  return row;
}

let dbReady = null;

function regionalCategory(province) {
  const south = ["กระบี่","ชุมพร","ตรัง","นครศรีธรรมราช","นราธิวาส","ปัตตานี","พังงา","พัทลุง","ภูเก็ต","ยะลา","ระนอง","สงขลา","สตูล","สุราษฎร์ธานี","ประจวบคีรีขันธ์"];
  const isan = ["กาฬสินธุ์","ขอนแก่น","ชัยภูมิ","นครพนม","นครราชสีมา","บึงกาฬ","บุรีรัมย์","มหาสารคาม","มุกดาหาร","ยโสธร","ร้อยเอ็ด","ศรีสะเกษ","สกลนคร","สุรินทร์","หนองคาย","หนองบัวลำภู","อุดรธานี","อุบลราชธานี","อำนาจเจริญ","เลย"];
  const north = ["เชียงราย","เชียงใหม่","น่าน","พะเยา","แพร่","แม่ฮ่องสอน","ลำปาง","ลำพูน","อุตรดิตถ์","ตาก","สุโขทัย","พิษณุโลก","พิจิตร","เพชรบูรณ์","กำแพงเพชร"];
  if (south.includes(province)) return "southern";
  if (isan.includes(province)) return "isan";
  if (north.includes(province)) return "northern";
  return "thai";
}

function mapCuisineSlugs(tags, province) {
  const raw = String(tags.cuisine || "").toLowerCase();
  const tokens = raw.split(/[;,\s]+/).filter(Boolean);
  const out = new Set();
  tokens.forEach((t) => {
    if (t === "thai") out.add("thai");
    if (t === "regional") out.add(regionalCategory(province));
    if (t === "seafood" || t === "fish") out.add("seafood");
    if (t === "coffee" || t === "coffee_shop") out.add("coffee");
    if (t === "cafe") out.add("cafe");
    if (t === "dessert" || t === "ice_cream" || t === "cake") out.add("dessert");
    if (t === "japanese" || t === "sushi" || t === "ramen") out.add("japanese");
    if (t === "korean") out.add("korean");
    if (t === "chinese" || t === "dim_sum") out.add("chinese");
  });
  if (!out.size && tags.amenity === "cafe") out.add("cafe");
  if (!out.size && tags.amenity === "fast_food") out.add("snack");
  return [...out];
}

function nearestProvince(lat, lng) {
  let best = "กรุงเทพมหานคร";
  let bestDist = Infinity;
  Object.keys(PROVINCE_CENTERS).forEach((name) => {
    const c = PROVINCE_CENTERS[name];
    const d = haversineKm(lat, lng, c[0], c[1]);
    if (d < bestDist) {
      bestDist = d;
      best = name;
    }
  });
  return best;
}

async function seedCuratedRestaurants() {
  const db = env.DB;
  const done = await db.prepare("SELECT value FROM app_meta WHERE key = 'curated_osm_v1'").first();
  if (done) return;
  const cats = await db.prepare("SELECT id, slug FROM restaurant_categories").all();
  const catMap = new Map(cats.results.map((c) => [c.slug, c.id]));
  let seeded = 0;
  for (const item of CURATED_OSM_RESTAURANTS) {
    const ext = "osm:" + item.osm_id;
    const exists = await db.prepare("SELECT id FROM restaurants WHERE source = 'openstreetmap' AND external_id = ?").bind(ext).first();
    if (exists) continue;
    const about = "ข้อมูลร้านอาหารจาก OpenStreetMap (แท็ก diet:halal=yes) • ยังไม่ได้รับการตรวจสอบสถานะการรับรองฮาลาลจากผู้ดูแลระบบ • ข้อมูลอาจปรับปรุงได้จากผู้ใช้";
    const sourceUrl = "https://www.openstreetmap.org/" + item.osm_id;
    const row = await db.prepare("INSERT INTO restaurants (name, province, district, subdistrict, address, lat, lng, hours, phone, about, source, external_id, source_url, moderation_status, approved) VALUES (?,?,?,?,?,?,?,?,?,?,'openstreetmap',?,?,'approved',1) RETURNING *")
      .bind(item.name, item.province, "", "", "", item.lat, item.lng, item.hours || "", item.phone || "", about, ext, sourceUrl)
      .first();
    const slugs = mapCuisineSlugs({ cuisine: item.cuisine || "", amenity: "restaurant" }, item.province);
    const ids = slugs.map((s) => catMap.get(s)).filter(Boolean);
    if (ids.length) await ensureRestaurantCategories(db, row.id, ids);
    await ensureArea(db, item.province, "", "");
    await ensureHalalRow(db, row.id);
    seeded++;
  }
  await db.prepare("INSERT INTO app_meta (key, value) VALUES ('curated_osm_v1', '1') ON CONFLICT(key) DO UPDATE SET value = '1'").run();
  await recordSourceSync("openstreetmap", "นำเข้าข้อมูลตั้งต้นจาก OpenStreetMap เรียบร้อย", seeded);
}

async function importOsmRestaurants(admin) {
  const db = env.DB;
  const query = '[out:json][timeout:25];(nwr["amenity"~"restaurant|fast_food|cafe"]["diet:halal"="yes"](5.5,97.3,20.5,105.7););out center tags 300;';
  const mirrors = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
  ];
  let data = null;
  let lastErr = "";
  for (const url of mirrors) {
    try {
      const resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json", "User-Agent": "HalalMealFood/1.0 (Thailand halal restaurant directory)" },
        body: "data=" + encodeURIComponent(query),
      });
      if (!resp.ok) {
        lastErr = "HTTP " + resp.status;
        continue;
      }
      const json = await resp.json();
      if (json && Array.isArray(json.elements)) {
        data = json;
        break;
      }
    } catch (e) {
      lastErr = e.message || "เชื่อมต่อไม่สำเร็จ";
    }
  }
  if (!data) throw new ApiError(502, "เชื่อมต่อ OpenStreetMap ไม่สำเร็จ" + (lastErr ? " (" + lastErr + ")" : " กรุณาลองใหม่อีกครั้ง"));
  const cats = await db.prepare("SELECT id, slug FROM restaurant_categories").all();
  const catMap = new Map(cats.results.map((c) => [c.slug, c.id]));
  const existingRows = await db.prepare("SELECT external_id FROM restaurants WHERE source = 'openstreetmap' AND external_id != ''").all();
  const existing = new Set(existingRows.results.map((r) => r.external_id));
  let inserted = 0;
  let skipped = 0;
  let failed = 0;
  for (const el of data.elements) {
    const tags = el.tags || {};
    if (!["restaurant", "fast_food", "cafe"].includes(tags.amenity)) continue;
    if (tags["diet:halal"] && String(tags["diet:halal"]).toLowerCase() !== "yes") continue;
    const name = String(tags["name:th"] || tags.name || tags["name:en"] || "").trim();
    if (!name) continue;
    const lat = el.lat !== undefined ? Number(el.lat) : el.center ? Number(el.center.lat) : null;
    const lng = el.lon !== undefined ? Number(el.lon) : el.center ? Number(el.center.lon) : null;
    if (lat === null || lng === null || Number.isNaN(lat) || Number.isNaN(lng)) continue;
    const ext = "osm:" + el.type + "/" + el.id;
    if (existing.has(ext)) {
      skipped++;
      continue;
    }
    let province = String(tags["addr:province"] || tags["addr:state"] || "").replace(/^จังหวัด/, "").trim();
    if (!PROVINCES.includes(province)) province = nearestProvince(lat, lng);
    const district = String(tags["addr:district"] || tags["addr:amphoe"] || tags["addr:county"] || "").trim();
    const subdistrict = String(tags["addr:subdistrict"] || tags["addr:quarter"] || "").trim();
    const address = String(tags["addr:full"] || [tags["addr:housenumber"], tags["addr:street"], subdistrict, district, province].filter(Boolean).join(" ")).slice(0, 400);
    const hours = String(tags.opening_hours || "").slice(0, 100);
    const phone = String(tags.phone || tags["contact:phone"] || "").slice(0, 40);
    const about = "ข้อมูลร้านอาหารจาก OpenStreetMap (แท็ก diet:halal=yes) • ยังไม่ได้รับการตรวจสอบสถานะการรับรองฮาลาลจากผู้ดูแลระบบ";
    const sourceUrl = "https://www.openstreetmap.org/" + el.type + "/" + el.id;
    try {
      const row = await db.prepare("INSERT INTO restaurants (name, province, district, subdistrict, address, lat, lng, hours, phone, about, source, external_id, source_url, moderation_status, approved) VALUES (?,?,?,?,?,?,?,?,?,?,'openstreetmap',?,?,'approved',1) RETURNING *")
        .bind(name.slice(0, 150), province, district.slice(0, 100), subdistrict.slice(0, 100), address, lat, lng, hours, phone, about, ext, sourceUrl)
        .first();
      const slugs = mapCuisineSlugs(tags, province);
      const ids = slugs.map((s) => catMap.get(s)).filter(Boolean);
      if (ids.length) await ensureRestaurantCategories(db, row.id, ids);
      await ensureArea(db, province, district, subdistrict);
      await ensureHalalRow(db, row.id);
      existing.add(ext);
      inserted++;
    } catch (e) {
      failed++;
    }
  }
  await writeAdminLog(admin.id, "import_osm", "restaurant", null, "นำเข้าข้อมูล OpenStreetMap: เพิ่ม " + inserted + " ข้าม " + skipped + " ผิดพลาด " + failed);
  await recordSourceSync("openstreetmap", "ซิงก์สำเร็จ: เพิ่ม " + inserted + " ข้าม " + skipped + " ผิดพลาด " + failed, inserted);
  return { inserted: inserted, skipped: skipped, failed: failed, total_elements: data.elements.length };
}

async function init() {
  const db = env.DB;
  for (const sql of SCHEMA) {
    await db.prepare(sql).run();
  }

  await ensureColumn(db, "users", "avatar", "TEXT DEFAULT ''");
  await ensureColumn(db, "users", "bio", "TEXT DEFAULT ''");
  await ensureColumn(db, "users", "updated_at", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "address", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "cover_image", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "price_min", "REAL DEFAULT 0");
  await ensureColumn(db, "restaurants", "price_max", "REAL DEFAULT 0");
  await ensureColumn(db, "restaurants", "open_status", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "source", "TEXT DEFAULT 'owner'");
  await ensureColumn(db, "restaurants", "external_id", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "source_url", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "source_rating", "REAL DEFAULT 0");
  await ensureColumn(db, "restaurants", "source_review_count", "INTEGER DEFAULT 0");
  await ensureColumn(db, "restaurants", "photo_ref", "TEXT DEFAULT ''");
  await ensureColumn(db, "menus", "source_name", "TEXT DEFAULT ''");
  await ensureColumn(db, "menus", "source_url", "TEXT DEFAULT ''");
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_restaurants_external ON restaurants(source, external_id)").run();
  await ensureColumn(db, "restaurants", "moderation_status", "TEXT DEFAULT 'pending'");
  await ensureColumn(db, "restaurants", "rejected_reason", "TEXT DEFAULT ''");
  await ensureColumn(db, "restaurants", "updated_at", "TEXT DEFAULT ''");
  await ensureColumn(db, "reviews", "updated_at", "TEXT DEFAULT ''");
  await ensureColumn(db, "notifications", "is_read", "INTEGER DEFAULT 0");
  await db.prepare("CREATE INDEX IF NOT EXISTS idx_notifications_unread ON notifications(user_id, is_read)").run();

  const favCols = await tableColumns(db, "favorites");
  if (!favCols.has("restaurant_id")) {
    const legacy = await db.prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'favorites_legacy'").first();
    if (!legacy) {
      await db.prepare("ALTER TABLE favorites RENAME TO favorites_legacy").run();
    } else {
      await db.prepare("DROP TABLE favorites").run();
    }
    await db.prepare("DROP INDEX IF EXISTS idx_favorites_user").run();
    await db.prepare("CREATE TABLE IF NOT EXISTS favorites (user_id INTEGER NOT NULL, restaurant_id INTEGER NOT NULL, created_at TEXT DEFAULT (datetime('now')), PRIMARY KEY (user_id, restaurant_id), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (restaurant_id) REFERENCES restaurants(id) ON DELETE CASCADE)").run();
    await db.prepare("CREATE INDEX IF NOT EXISTS idx_favorites_user ON favorites(user_id)").run();
  }

  await runStatements(db, PROVINCES.map((p) => db.prepare("INSERT OR IGNORE INTO provinces (name_th) VALUES (?)").bind(p)));
  await runStatements(db, RESTAURANT_CATEGORIES.map((c, i) => db.prepare("INSERT INTO restaurant_categories (slug, name, description, sort_order) VALUES (?,?,?,?) ON CONFLICT(slug) DO UPDATE SET name = excluded.name, description = excluded.description, sort_order = excluded.sort_order").bind(c[0], c[1], c[2], i)));
  const allowedSlugs = new Set(RESTAURANT_CATEGORIES.map((c) => c[0]));
  const existingCats = await db.prepare("SELECT id, slug FROM restaurant_categories").all();
  const removeIds = existingCats.results.filter((c) => !allowedSlugs.has(c.slug)).map((c) => c.id);
  if (removeIds.length) {
    const ph = removeIds.map(() => "?").join(",");
    await db.prepare("DELETE FROM restaurant_category_links WHERE category_id IN (" + ph + ")").bind(...removeIds).run();
    await db.prepare("DELETE FROM restaurant_categories WHERE id IN (" + ph + ")").bind(...removeIds).run();
  }
  await runStatements(db, FOOD_CATEGORIES.map((c, i) => db.prepare("INSERT OR IGNORE INTO food_categories (slug, name, sort_order) VALUES (?,?,?)").bind(c[0], c[1], i)));
  await runStatements(db, DATA_SOURCES.map((s) => db.prepare("INSERT OR IGNORE INTO data_sources (key, name, type, description, license, url) VALUES (?,?,?,?,?,?)").bind(s[0], s[1], s[2], s[3], s[4], s[5])));
  await seedCuratedRestaurants();

  const migrated = await db.prepare("SELECT value FROM app_meta WHERE key = 'halal_find_v1'").first();
  if (!migrated) {
    const demoIds = await db.prepare("SELECT id FROM restaurants WHERE is_demo = 1").all();
    const ids = demoIds.results.map((r) => r.id);
    if (ids.length) {
      const ph = ids.map(() => "?").join(",");
      const tables = ["reviews", "menus", "restaurant_menu_items", "restaurant_images", "restaurant_category_links", "halal_certifications", "halal_certs", "favorites", "owner_claims", "restaurant_reports"];
      const deletes = [];
      for (const t of tables) {
        const cols = await tableColumns(db, t);
        const col = t === "halal_certs" || t === "halal_certifications" ? "target_id" : t === "menu" ? "restaurant_id" : "restaurant_id";
        if (cols.has("restaurant_id") || cols.has(col)) {
          const useCol = cols.has("restaurant_id") ? "restaurant_id" : col;
          deletes.push(db.prepare("DELETE FROM " + t + " WHERE " + useCol + " IN (" + ph + ")").bind(...ids));
        }
      }
      deletes.push(db.prepare("DELETE FROM restaurants WHERE id IN (" + ph + ")").bind(...ids));
      await runStatements(db, deletes);
    }
    try {
      const oldMenuCols = await tableColumns(db, "restaurant_menu_items");
      if (oldMenuCols.has("restaurant_id")) {
        await db.prepare("INSERT OR IGNORE INTO menus (restaurant_id, name, description, price, available) SELECT restaurant_id, name, COALESCE(note, ''), price, 1 FROM restaurant_menu_items WHERE is_demo = 0").run();
      }
    } catch {}
    try {
      await db.prepare("INSERT OR IGNORE INTO halal_certifications (restaurant_id, status, issuer, cert_no, valid_from, valid_until, verified_at, verified_by, created_at, updated_at) SELECT target_id, status, COALESCE(issuer,''), COALESCE(cert_no,''), COALESCE(valid_from,''), COALESCE(valid_until,''), COALESCE(verified_at,''), COALESCE(verified_by,''), datetime('now'), datetime('now') FROM halal_certs WHERE target_type = 'restaurant'").run();
    } catch {}
    await db.prepare("UPDATE restaurants SET moderation_status = 'approved' WHERE approved = 1 AND moderation_status = 'pending'").run();
    try {
      await db.prepare("DELETE FROM foods WHERE is_demo = 1").run();
    } catch {}
    await db.prepare("INSERT INTO app_meta (key, value) VALUES ('halal_find_v1', '1') ON CONFLICT(key) DO UPDATE SET value = '1'").run();
  }

  const users = await db.prepare("SELECT COUNT(*) AS c FROM users").first();
  if (!users || !users.c) {
    const adminPass = await makePassword("admin1234");
    await db.prepare("INSERT INTO users (username, display_name, email, password_hash, salt, role) VALUES (?,?,?,?,?,?)")
      .bind("admin", "ผู้ดูแลระบบ", "admin@halalfind.local", adminPass.hash, adminPass.salt, "admin")
      .run();
  }
}

function ready() {
  if (!dbReady) dbReady = init();
  return dbReady;
}

function h(fn) {
  return (req, res) => {
    Promise.resolve(fn(req, res)).catch((e) => {
      if (e instanceof ApiError) {
        res.status(e.status).json({ error: e.message });
        return;
      }
      console.error(e);
      res.status(500).json({ error: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์ กรุณาลองอีกครั้ง" });
    });
  };
}

async function authUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  return env.DB.prepare("SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?").bind(token).first();
}

async function requireUser(req) {
  const user = await authUser(req);
  if (!user) throw new ApiError(401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
  return user;
}

async function requireAdmin(req) {
  const user = await requireUser(req);
  if (user.role !== "admin") throw new ApiError(403, "หน้านี้สำหรับผู้ดูแลระบบเท่านั้น");
  return user;
}

async function createSession(userId) {
  const token = randomHex(32);
  await env.DB.prepare("INSERT INTO sessions (token, user_id) VALUES (?,?)").bind(token, userId).run();
  return token;
}

async function fetchRestaurantRow(id) {
  return env.DB.prepare(REST_SELECT + " WHERE r.id = ?").bind(id).first();
}

async function fetchFavoriteSet(userId, ids) {
  if (!userId || !ids.length) return new Set();
  const rows = await env.DB.prepare("SELECT restaurant_id FROM favorites WHERE user_id = ? AND restaurant_id IN (" + ids.map(() => "?").join(",") + ")").bind(userId, ...ids).all();
  return new Set(rows.results.map((r) => r.restaurant_id));
}

function scoreRelevance(row, q) {
  if (!q) return 0;
  const term = q.toLowerCase();
  const name = String(row.name || "").toLowerCase();
  let score = 0;
  if (name === term) score += 100;
  else if (name.startsWith(term)) score += 60;
  else if (name.includes(term)) score += 40;
  if (String(row.province || "").toLowerCase().includes(term)) score += 15;
  if (String(row.district || "").toLowerCase().includes(term)) score += 10;
  if (String(row.about || "").toLowerCase().includes(term)) score += 8;
  return score;
}

app.get(
  "/api/meta",
  h(async (req, res) => {
    await ready();
    const cats = await env.DB.prepare("SELECT rc.*, (SELECT COUNT(*) FROM restaurant_category_links l JOIN restaurants r ON r.id = l.restaurant_id WHERE l.category_id = rc.id AND r.approved = 1) AS count FROM restaurant_categories rc ORDER BY rc.sort_order, rc.id").all();
    const foodCats = await env.DB.prepare("SELECT * FROM food_categories ORDER BY sort_order, id").all();
    const provinces = await env.DB.prepare("SELECT p.id, p.name_th, (SELECT COUNT(*) FROM restaurants r WHERE r.province = p.name_th AND r.approved = 1) AS count FROM provinces p ORDER BY p.id").all();
    const restaurantCount = await env.DB.prepare("SELECT COUNT(*) AS c FROM restaurants WHERE approved = 1").first();
    const certified = await env.DB.prepare("SELECT COUNT(*) AS c FROM halal_certifications h JOIN restaurants r ON r.id = h.restaurant_id WHERE r.approved = 1 AND h.status = 'verified' AND (h.valid_until = '' OR h.valid_until >= ?)").bind(todayStr()).first();
    res.json({
      categories: cats.results,
      food_categories: foodCats.results,
      provinces: provinces.results,
      stats: { restaurants: restaurantCount ? restaurantCount.c : 0, certified: certified ? certified.c : 0, provinces: 77 },
      map_tiles: "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      google_places_configured: !!env.GOOGLE_PLACES_API_KEY,
    });
  })
);

app.get(
  "/api/areas",
  h(async (req, res) => {
    await ready();
    const province = String(req.query.province || "").trim();
    const district = String(req.query.district || "").trim();
    if (!province) {
      const rows = await env.DB.prepare("SELECT name_th FROM provinces ORDER BY id").all();
      return res.json({ districts: [], subdistricts: [], provinces: rows.results.map((r) => r.name_th) });
    }
    const d1 = await env.DB.prepare("SELECT d.name_th AS name FROM districts d JOIN provinces p ON p.id = d.province_id WHERE p.name_th = ? UNION SELECT DISTINCT district AS name FROM restaurants WHERE province = ? AND approved = 1 AND district != '' ORDER BY name").bind(province, province).all();
    let subs = [];
    if (district) {
      const s1 = await env.DB.prepare("SELECT s.name_th AS name FROM subdistricts s JOIN districts d ON d.id = s.district_id JOIN provinces p ON p.id = d.province_id WHERE p.name_th = ? AND d.name_th = ? UNION SELECT DISTINCT subdistrict AS name FROM restaurants WHERE province = ? AND district = ? AND approved = 1 AND subdistrict != '' ORDER BY name").bind(province, district, province, district).all();
      subs = s1.results.map((r) => r.name);
    }
    res.json({ districts: d1.results.map((r) => r.name), subdistricts: subs });
  })
);

app.get(
  "/api/restaurants",
  h(async (req, res) => {
    await ready();
    const q = String(req.query.search || req.query.q || "").trim();
    const province = String(req.query.province || "").trim();
    const district = String(req.query.district || "").trim();
    const subdistrict = String(req.query.subdistrict || "").trim();
    const category = String(req.query.category || "").trim();
    const price = String(req.query.price || "").trim();
    const rating = Number(req.query.rating || 0);
    const halal = String(req.query.halal || "").trim();
    const open = String(req.query.open || "").trim();
    const withCoords = String(req.query.with_coords || "") === "1";
    const withMenus = String(req.query.with_menus || "") === "1";
    const lat = req.query.lat !== undefined && req.query.lat !== "" ? Number(req.query.lat) : null;
    const lng = req.query.lng !== undefined && req.query.lng !== "" ? Number(req.query.lng) : null;
    const radius = req.query.radius !== undefined && req.query.radius !== "" ? Number(req.query.radius) : null;
    const sort = String(req.query.sort || (q ? "relevance" : "newest"));
    const page = Math.max(1, Math.floor(Number(req.query.page || 1)));
    const limit = Math.min(500, Math.max(1, Math.floor(Number(req.query.limit || 12))));

    let sql = REST_SELECT + " WHERE r.approved = 1";
    const params = [];
    if (q) {
      const w = "%" + q + "%";
      let searchSql = " AND (r.name LIKE ? OR r.about LIKE ? OR r.province LIKE ? OR r.district LIKE ? OR r.subdistrict LIKE ? OR r.address LIKE ? OR EXISTS (SELECT 1 FROM menus m WHERE m.restaurant_id = r.id AND m.name LIKE ?) OR EXISTS (SELECT 1 FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id AND rc.name LIKE ?)";
      const searchParams = [w, w, w, w, w, w, w, w];
      const hintCats = dishHintCategories(q);
      if (hintCats.length) {
        searchSql += " OR EXISTS (SELECT 1 FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id AND rc.slug IN (" + hintCats.map(() => "?").join(",") + "))";
        searchParams.push(...hintCats);
      }
      searchSql += ")";
      sql += searchSql;
      params.push(...searchParams);
    }
    if (province) {
      sql += " AND r.province = ?";
      params.push(province);
    }
    if (district) {
      sql += " AND r.district = ?";
      params.push(district);
    }
    if (subdistrict) {
      sql += " AND r.subdistrict = ?";
      params.push(subdistrict);
    }
    if (category) {
      sql += " AND EXISTS (SELECT 1 FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id AND (rc.slug = ? OR rc.name = ? OR CAST(rc.id AS TEXT) = ?))";
      params.push(category, category, category);
    }
    if (price === "low") sql += " AND r.price_min > 0 AND r.price_max > 0 AND r.price_min <= 100";
    if (price === "mid") sql += " AND r.price_min > 0 AND r.price_max > 0 AND r.price_min <= 300 AND r.price_max >= 100";
    if (price === "high") sql += " AND r.price_min > 0 AND r.price_max > 0 AND r.price_max >= 300";
    if (rating > 0) {
      sql += " AND COALESCE(NULLIF(agg.avg_rating, 0), r.source_rating, 0) >= ?";
      params.push(rating);
    }
    if (halal) {
      if (halal === "verified") {
        sql += " AND COALESCE(h.status, 'unverified') = 'verified' AND (h.valid_until = '' OR h.valid_until >= ?)";
        params.push(todayStr());
      } else if (halal === "expired") {
        sql += " AND (COALESCE(h.status, 'unverified') = 'expired' OR (COALESCE(h.status, 'unverified') = 'verified' AND h.valid_until != '' AND h.valid_until < ?))";
        params.push(todayStr());
      } else {
        sql += " AND COALESCE(h.status, 'unverified') = ?";
        params.push(halal);
      }
    }
    if (open === "open") sql += " AND r.open_status = 'open'";
    if (withCoords) sql += " AND r.lat IS NOT NULL AND r.lng IS NOT NULL";
    sql += " ORDER BY r.id DESC LIMIT 1000";
    const rows = await env.DB.prepare(sql).bind(...params).all();
    let list = rows.results.map(mapRestaurant);
    const hasUserCoords = lat !== null && lng !== null && !Number.isNaN(lat) && !Number.isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
    if (hasUserCoords) {
      list.forEach((r) => {
        r.distance = r.lat !== null && r.lng !== null ? haversineKm(lat, lng, r.lat, r.lng) : null;
      });
      if (radius !== null && !Number.isNaN(radius) && radius > 0) {
        list = list.filter((r) => r.distance !== null && r.distance <= radius);
      }
    }
    if (sort === "distance" && hasUserCoords) {
      list.sort((a, b) => (a.distance === null ? Infinity : a.distance) - (b.distance === null ? Infinity : b.distance));
    } else if (sort === "rating") {
      const score = (x) => (x.review_count > 0 ? x.rating : x.source_rating || 0);
      const scoreCount = (x) => (x.review_count > 0 ? x.review_count : x.source_review_count || 0);
      list.sort((a, b) => score(b) - score(a) || scoreCount(b) - scoreCount(a));
    } else if (sort === "price_asc") {
      list.sort((a, b) => (a.price_min > 0 ? a.price_min : Infinity) - (b.price_min > 0 ? b.price_min : Infinity));
    } else if (sort === "price_desc") {
      list.sort((a, b) => (b.price_max > 0 ? b.price_max : -1) - (a.price_max > 0 ? a.price_max : -1));
    } else if (sort === "relevance" && q) {
      list.sort((a, b) => scoreRelevance(b, q) - scoreRelevance(a, q) || b.rating - a.rating || b.id - a.id);
    } else if (sort === "newest" || sort === "relevance") {
      list.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)) || b.id - a.id);
    } else if (sort === "distance") {
      list.sort((a, b) => b.rating - a.rating || b.id - a.id);
    }
    const total = list.length;
    const start = (page - 1) * limit;
    const items = list.slice(start, start + limit);
    if (withMenus && items.length) {
      const ids = items.map((r) => r.id);
      const menuRows = await env.DB.prepare(
        "SELECT m.*, fc.name AS category_name FROM menus m LEFT JOIN food_categories fc ON fc.id = m.category_id WHERE m.restaurant_id IN (" + ids.map(() => "?").join(",") + ") ORDER BY m.id"
      ).bind(...ids).all();
      const grouped = new Map();
      menuRows.results.forEach((m) => {
        if (!grouped.has(m.restaurant_id)) grouped.set(m.restaurant_id, []);
        grouped.get(m.restaurant_id).push(mapMenu(m));
      });
      items.forEach((r) => {
        r.menus = grouped.get(r.id) || [];
      });
    }
    const user = await authUser(req);
    if (user && items.length) {
      const favIds = await fetchFavoriteSet(user.id, items.map((r) => r.id));
      items.forEach((r) => {
        r.favorite = favIds.has(r.id);
      });
    }
    res.json({ items: items, total: total, page: page, limit: limit, total_pages: Math.max(1, Math.ceil(total / limit)) });
  })
);

app.get(
  "/api/categories/:slug",
  h(async (req, res) => {
    await ready();
    const slug = String(req.params.slug || "").trim();
    const category = await env.DB.prepare("SELECT * FROM restaurant_categories WHERE slug = ? OR name = ? OR CAST(id AS TEXT) = ?").bind(slug, slug, slug).first();
    if (!category) throw new ApiError(404, "ไม่พบหมวดหมู่อาหารนี้");
    const rows = await env.DB.prepare(
      REST_SELECT + " WHERE r.approved = 1 AND EXISTS (SELECT 1 FROM restaurant_category_links l WHERE l.restaurant_id = r.id AND l.category_id = ?) ORDER BY COALESCE(NULLIF(agg.avg_rating, 0), r.source_rating, 0) DESC, COALESCE(NULLIF(agg.review_count, 0), r.source_review_count, 0) DESC, r.id DESC"
    ).bind(category.id).all();
    const restaurants = rows.results.map(mapRestaurant);
    let menus = [];
    if (restaurants.length) {
      const ids = restaurants.map((r) => r.id);
      const mRows = await env.DB.prepare(
        "SELECT m.*, fc.name AS category_name, r.name AS restaurant_name, r.province, r.district FROM menus m JOIN restaurants r ON r.id = m.restaurant_id LEFT JOIN food_categories fc ON fc.id = m.category_id WHERE m.restaurant_id IN (" + ids.map(() => "?").join(",") + ") ORDER BY m.id DESC"
      ).bind(...ids).all();
      menus = mRows.results.map((m) => ({ ...mapMenu(m), restaurant_name: m.restaurant_name, province: m.province || "", district: m.district || "" }));
      const menuMap = new Map();
      menus.forEach((m) => {
        if (!menuMap.has(m.restaurant_id)) menuMap.set(m.restaurant_id, []);
        menuMap.get(m.restaurant_id).push(m);
      });
      restaurants.forEach((r) => {
        r.menus = menuMap.get(r.id) || [];
      });
    }
    res.json({ category: category, restaurants: restaurants, menus: menus });
  })
);

app.get(
  "/api/provinces/:name",
  h(async (req, res) => {
    await ready();
    const name = decodeURIComponent(String(req.params.name || "")).trim();
    const province = await env.DB.prepare("SELECT * FROM provinces WHERE name_th = ?").bind(name).first();
    if (!province) throw new ApiError(404, "ไม่พบจังหวัดนี้");
    const rows = await env.DB.prepare(REST_SELECT + " WHERE r.approved = 1 AND r.province = ? ORDER BY COALESCE(NULLIF(agg.avg_rating, 0), r.source_rating, 0) DESC, COALESCE(NULLIF(agg.review_count, 0), r.source_review_count, 0) DESC, r.id DESC").bind(name).all();
    const restaurants = rows.results.map(mapRestaurant);
    const districtRows = await env.DB.prepare("SELECT district, COUNT(*) AS count FROM restaurants WHERE approved = 1 AND province = ? GROUP BY district ORDER BY district").bind(name).all();
    res.json({
      province: { id: province.id, name_th: province.name_th },
      restaurants: restaurants,
      districts: districtRows.results.map((d) => ({ name: d.district || "", count: d.count })),
    });
  })
);

app.get(
  "/api/restaurants/:id",
  h(async (req, res) => {
    await ready();
    const id = Number(req.params.id);
    const row = await env.DB.prepare(REST_SELECT + " WHERE r.id = ? AND r.approved = 1").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    const restaurant = mapRestaurant(row);
    const user = await authUser(req);
    if (user) {
      const fav = await env.DB.prepare("SELECT 1 AS ok FROM favorites WHERE user_id = ? AND restaurant_id = ?").bind(user.id, id).first();
      restaurant.favorite = !!fav;
      restaurant.is_owner = !!user && restaurant.owner_id === user.id;
    }
    const menusRows = await env.DB.prepare("SELECT m.*, fc.name AS category_name FROM menus m LEFT JOIN food_categories fc ON fc.id = m.category_id WHERE m.restaurant_id = ? ORDER BY fc.sort_order, m.id").bind(id).all();
    const menus = menusRows.results.map(mapMenu);
    const images = await env.DB.prepare("SELECT id, image, caption, created_at FROM restaurant_images WHERE restaurant_id = ? ORDER BY id").bind(id).all();
    const revRows = await env.DB.prepare("SELECT r.id, r.restaurant_id, r.user_id, r.display_name, r.rating, r.comment, r.created_at FROM reviews r WHERE r.restaurant_id = ? ORDER BY r.created_at DESC, r.id DESC").bind(id).all();
    const reviews = revRows.results;
    if (reviews.length) {
      const reviewIds = reviews.map((r) => r.id);
      const imgRows = await env.DB.prepare("SELECT review_id, image FROM review_images WHERE review_id IN (" + reviewIds.map(() => "?").join(",") + ") ORDER BY id").bind(...reviewIds).all();
      const grouped = {};
      imgRows.results.forEach((im) => {
        if (!grouped[im.review_id]) grouped[im.review_id] = [];
        grouped[im.review_id].push(im.image);
      });
      reviews.forEach((r) => {
        r.images = grouped[r.id] || [];
      });
    }
    let myReview = null;
    if (user) {
      const my = await env.DB.prepare("SELECT id FROM reviews WHERE restaurant_id = ? AND user_id = ? ORDER BY id DESC LIMIT 1").bind(id, user.id).first();
      myReview = my ? my.id : null;
    }
    if (user && hasUserCoordsQuery(req)) {
      const la = Number(req.query.lat);
      const ln = Number(req.query.lng);
      if (restaurant.lat !== null && restaurant.lng !== null) restaurant.distance = haversineKm(la, ln, restaurant.lat, restaurant.lng);
    }
    res.json({ restaurant: restaurant, menus: menus, images: images.results, reviews: reviews, my_review_id: myReview });
  })
);

function hasUserCoordsQuery(req) {
  if (req.query.lat === undefined || req.query.lng === undefined || req.query.lat === "" || req.query.lng === "") return false;
  const lat = Number(req.query.lat);
  const lng = Number(req.query.lng);
  return !Number.isNaN(lat) && !Number.isNaN(lng) && lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
}

app.post(
  "/api/auth/register",
  h(async (req, res) => {
    await ready();
    const email = cleanEmail(req.body.email);
    const displayName = cleanText(req.body.display_name, 80, true, "ชื่อที่แสดง");
    const password = String(req.body.password || "");
    if (password.length < 8) throw new ApiError(400, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
    const exists = await env.DB.prepare("SELECT id FROM users WHERE lower(email) = ? OR lower(username) = ?").bind(email, email).first();
    if (exists) throw new ApiError(409, "อีเมลนี้มีบัญชีอยู่แล้ว");
    const base = email.split("@")[0].replace(/[^A-Za-z0-9_.-]/g, "").slice(0, 20) || "user";
    let username = base;
    for (let i = 0; i < 5; i++) {
      const taken = await env.DB.prepare("SELECT id FROM users WHERE lower(username) = ?").bind(username.toLowerCase()).first();
      if (!taken) break;
      username = base + randomHex(2);
    }
    const pass = await makePassword(password);
    const row = await env.DB.prepare("INSERT INTO users (username, display_name, email, password_hash, salt, role) VALUES (?,?,?,?,?,'user') RETURNING *")
      .bind(username, displayName, email, pass.hash, pass.salt)
      .first();
    const token = await createSession(row.id);
    res.status(201).json({ token: token, user: mapUser(row) });
  })
);

app.post(
  "/api/auth/login",
  h(async (req, res) => {
    await ready();
    const identifier = String(req.body.email || req.body.username || req.body.identifier || "").trim().toLowerCase();
    const password = String(req.body.password || "");
    if (!identifier || !password) throw new ApiError(400, "กรุณากรอกอีเมลและรหัสผ่าน");
    const user = await env.DB.prepare("SELECT * FROM users WHERE lower(email) = ? OR lower(username) = ?").bind(identifier, identifier).first();
    if (!user) throw new ApiError(401, "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    const ok = await verifyPassword(password, user.password_hash, user.salt);
    if (!ok) throw new ApiError(401, "อีเมลหรือรหัสผ่านไม่ถูกต้อง");
    const token = await createSession(user.id);
    res.json({ token: token, user: mapUser(user) });
  })
);

app.post(
  "/api/auth/logout",
  h(async (req, res) => {
    await ready();
    const header = req.headers.authorization || "";
    const token = header.startsWith("Bearer ") ? header.slice(7) : "";
    if (token) await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(token).run();
    res.json({ ok: true });
  })
);

app.get(
  "/api/auth/me",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    res.json({ user: mapUser(user) });
  })
);

app.post(
  "/api/auth/forgot",
  h(async (req, res) => {
    await ready();
    const email = cleanEmail(req.body.email);
    const user = await env.DB.prepare("SELECT id, email FROM users WHERE lower(email) = ?").bind(email).first();
    if (user) {
      const existing = await env.DB.prepare("SELECT id FROM password_reset_requests WHERE user_id = ? AND status = 'pending'").bind(user.id).first();
      if (!existing) await env.DB.prepare("INSERT INTO password_reset_requests (user_id, email) VALUES (?,?)").bind(user.id, email).run();
    }
    res.json({ ok: true, message: "ส่งคำขอลืมรหัสผ่านแล้ว ผู้ดูแลระบบจะตรวจสอบและติดต่อกลับ" });
  })
);

app.put(
  "/api/profile",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const displayName = cleanText(req.body.display_name, 80, true, "ชื่อที่แสดง");
    const phone = cleanText(req.body.phone, 40, false, "เบอร์โทร");
    const bio = cleanText(req.body.bio, 500, false, "แนะนำตัว");
    const avatar = cleanImage(req.body.avatar, 350000, "รูปโปรไฟล์");
    const row = await env.DB.prepare("UPDATE users SET display_name = ?, phone = ?, bio = ?, avatar = ?, updated_at = datetime('now') WHERE id = ? RETURNING *")
      .bind(displayName, phone, bio, avatar, user.id)
      .first();
    res.json({ user: mapUser(row) });
  })
);

app.put(
  "/api/profile/password",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const current = String(req.body.current_password || "");
    const next = String(req.body.new_password || "");
    if (next.length < 8) throw new ApiError(400, "รหัสผ่านใหม่ต้องมีอย่างน้อย 8 ตัวอักษร");
    const ok = await verifyPassword(current, user.password_hash, user.salt);
    if (!ok) throw new ApiError(400, "รหัสผ่านปัจจุบันไม่ถูกต้อง");
    const pass = await makePassword(next);
    await env.DB.prepare("UPDATE users SET password_hash = ?, salt = ?, updated_at = datetime('now') WHERE id = ?").bind(pass.hash, pass.salt, user.id).run();
    res.json({ ok: true });
  })
);

app.get(
  "/api/favorites",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const rows = await env.DB.prepare(REST_SELECT + " JOIN favorites fav ON fav.restaurant_id = r.id AND fav.user_id = ? WHERE r.approved = 1 ORDER BY fav.created_at DESC").bind(user.id).all();
    const items = rows.results.map((r) => {
      const m = mapRestaurant(r);
      m.favorite = true;
      return m;
    });
    res.json(items);
  })
);

app.post(
  "/api/favorites/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    const row = await env.DB.prepare("SELECT id, province FROM restaurants WHERE id = ? AND approved = 1").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    await env.DB.prepare("INSERT OR IGNORE INTO favorites (user_id, restaurant_id) VALUES (?,?)").bind(user.id, id).run();
    await addPassportStamp(user.id, row.province, id);
    const missionResult = await evaluateMissions(user.id);
    res.status(201).json({ ok: true, unlocked_badges: missionResult.newly_earned });
  })
);

app.delete(
  "/api/favorites/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    await env.DB.prepare("DELETE FROM favorites WHERE user_id = ? AND restaurant_id = ?").bind(user.id, Number(req.params.id)).run();
    res.status(204).end();
  })
);

async function saveRestaurantBasics(restaurantId, body, existing) {
  const name = body.name !== undefined ? cleanText(body.name, 150, true, "ชื่อร้าน") : existing.name;
  const province = body.province !== undefined ? cleanText(body.province, 80, true, "จังหวัด") : existing.province;
  if (!PROVINCES.includes(province)) throw new ApiError(400, "กรุณาเลือกจังหวัดจากรายการ 77 จังหวัด");
  const district = body.district !== undefined ? cleanText(body.district, 100, false, "อำเภอ/เขต") : existing.district || "";
  const subdistrict = body.subdistrict !== undefined ? cleanText(body.subdistrict, 100, false, "ตำบล/แขวง") : existing.subdistrict || "";
  const address = body.address !== undefined ? cleanText(body.address, 400, false, "ที่อยู่") : existing.address || "";
  const hours = body.hours !== undefined ? cleanText(body.hours, 100, false, "เวลาเปิด-ปิด") : existing.hours || "";
  const phone = body.phone !== undefined ? cleanText(body.phone, 40, false, "เบอร์โทร") : existing.phone || "";
  const about = body.about !== undefined ? cleanText(body.about, 1500, false, "รายละเอียดร้าน") : existing.about || "";
  const openStatus = body.open_status !== undefined ? String(body.open_status || "") : existing.open_status || "";
  if (!["", "open", "closed"].includes(openStatus)) throw new ApiError(400, "สถานะเปิดให้บริการไม่ถูกต้อง");
  const cover = body.cover_image !== undefined ? cleanImage(body.cover_image, 700000, "ภาพร้าน") : existing.cover_image || "";
  const coords = body.lat !== undefined || body.lng !== undefined ? cleanCoords(body.lat, body.lng) : { lat: existing.lat === null || existing.lat === undefined ? null : Number(existing.lat), lng: existing.lng === null || existing.lng === undefined ? null : Number(existing.lng) };
  const price = body.price_min !== undefined || body.price_max !== undefined ? cleanPriceRange(body.price_min, body.price_max) : { min: Number(existing.price_min || 0), max: Number(existing.price_max || 0) };
  return { name: name, province: province, district: district, subdistrict: subdistrict, address: address, hours: hours, phone: phone, about: about, open_status: openStatus, cover_image: cover, lat: coords.lat, lng: coords.lng, price_min: price.min, price_max: price.max };
}

async function saveRestaurantImages(restaurantId, images, maxCount) {
  if (!Array.isArray(images) || !images.length) return;
  const existingCount = await env.DB.prepare("SELECT COUNT(*) AS c FROM restaurant_images WHERE restaurant_id = ?").bind(restaurantId).first();
  const canAdd = Math.max(0, maxCount - (existingCount ? existingCount.c : 0));
  const list = images.slice(0, canAdd);
  const statements = [];
  for (const raw of list) {
    const img = typeof raw === "string" ? raw : raw && raw.image;
    const caption = typeof raw === "object" && raw ? String(raw.caption || "").slice(0, 200) : "";
    if (!img) continue;
    const clean = cleanImage(img, 500000, "ภาพร้าน");
    statements.push(env.DB.prepare("INSERT INTO restaurant_images (restaurant_id, image, caption) VALUES (?,?,?)").bind(restaurantId, clean, caption));
  }
  if (statements.length) await runStatements(env.DB, statements);
}

async function saveCategoriesForBody(restaurantId, body) {
  if (body.category_ids !== undefined) {
    await ensureRestaurantCategories(env.DB, restaurantId, body.category_ids);
    return;
  }
  if (body.categories !== undefined) {
    await ensureRestaurantCategories(env.DB, restaurantId, body.categories);
    return;
  }
  if (body.category_id !== undefined) {
    await ensureRestaurantCategories(env.DB, restaurantId, [body.category_id]);
  }
}

function parseCategoryIds(body) {
  if (Array.isArray(body.category_ids)) return body.category_ids;
  if (Array.isArray(body.categories)) return body.categories;
  if (body.category_id !== undefined && body.category_id !== "") return [body.category_id];
  return [];
}

app.post(
  "/api/restaurants",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const body = req.body || {};
    const base = await saveRestaurantBasics(0, body, { name: "", province: "", district: "", subdistrict: "", address: "", hours: "", phone: "", about: "", open_status: "", cover_image: "", lat: null, lng: null, price_min: 0, price_max: 0 });
    const catIds = parseCategoryIds(body);
    if (!catIds.length) throw new ApiError(400, "กรุณาเลือกประเภทอาหารอย่างน้อย 1 ประเภท");
    const dup = await env.DB.prepare("SELECT id FROM restaurants WHERE lower(name) = lower(?) AND province = ? AND (address = ? OR (? IS NOT NULL AND lat IS NOT NULL AND ABS(lat - ?) < 0.0005 AND ABS(lng - ?) < 0.0005))")
      .bind(base.name, base.province, base.address, base.lat, base.lat, base.lng)
      .first();
    if (dup) throw new ApiError(409, "พบร้านอาหารชื่อและพื้นที่นี้ในระบบแล้ว กรุณาตรวจสอบข้อมูลซ้ำ");
    const row = await env.DB.prepare("INSERT INTO restaurants (name, province, district, subdistrict, address, lat, lng, hours, phone, about, cover_image, price_min, price_max, open_status, source, moderation_status, approved, owner_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,'user','pending',0,?) RETURNING *")
      .bind(base.name, base.province, base.district, base.subdistrict, base.address, base.lat, base.lng, base.hours, base.phone, base.about, base.cover_image, base.price_min, base.price_max, base.open_status, user.id)
      .first();
    await ensureRestaurantCategories(env.DB, row.id, catIds);
    await ensureArea(env.DB, base.province, base.district, base.subdistrict);
    await saveRestaurantImages(row.id, body.images || [], 8);
    await ensureHalalRow(env.DB, row.id);
    const wantsCert = body.cert_issuer || body.cert_no || body.cert_document || body.cert_valid_from || body.cert_valid_until;
    if (wantsCert) {
      const issuer = cleanText(body.cert_issuer, 200, true, "หน่วยงานผู้ออกใบรับรอง");
      const certNo = cleanText(body.cert_no, 120, true, "เลขที่ใบรับรอง");
      const validFrom = cleanText(body.cert_valid_from, 20, false, "วันที่ออกใบรับรอง");
      const validUntil = cleanText(body.cert_valid_until, 20, false, "วันหมดอายุ");
      const doc = cleanDocument(body.cert_document, 1500000, "เอกสารรับรอง");
      await env.DB.prepare("UPDATE halal_certifications SET status = 'pending', issuer = ?, cert_no = ?, valid_from = ?, valid_until = ?, document_image = ?, reject_reason = '', updated_at = datetime('now') WHERE restaurant_id = ?")
        .bind(issuer, certNo, validFrom, validUntil, doc, row.id)
        .run();
    }
    await env.DB.prepare("INSERT INTO owner_claims (user_id, restaurant_id, message) VALUES (?,?,?)").bind(user.id, row.id, "ผู้ใช้เป็นผู้เสนอเพิ่มร้าน").run();
    const full = mapRestaurant(await fetchRestaurantRow(row.id));
    res.status(201).json({ restaurant: full });
  })
);

app.post(
  "/api/restaurants/:id/reviews",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    const rest = await env.DB.prepare("SELECT id, owner_id, name FROM restaurants WHERE id = ? AND approved = 1").bind(id).first();
    if (!rest) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    if (rest.owner_id === user.id) throw new ApiError(403, "เจ้าของร้านไม่สามารถรีวิวร้านของตนเองได้");
    const rating = Number(req.body.rating);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) throw new ApiError(400, "กรุณาให้คะแนน 1-5 ดาว");
    const comment = cleanText(req.body.comment, 1000, false, "ความคิดเห็น");
    const images = Array.isArray(req.body.images) ? req.body.images.slice(0, 3).map((x) => cleanImage(x, 400000, "ภาพประกอบรีวิว")) : [];
    const recent = await env.DB.prepare("SELECT id FROM reviews WHERE user_id = ? AND restaurant_id = ? AND created_at > datetime('now', '-1 day')").bind(user.id, id).first();
    if (recent) throw new ApiError(429, "คุณเพิ่งรีวิวร้านนี้ไปแล้ว กรุณารออย่างน้อย 24 ชั่วโมงก่อนรีวิวซ้ำ");
    const daily = await env.DB.prepare("SELECT COUNT(*) AS c FROM reviews WHERE user_id = ? AND created_at > datetime('now', '-1 day')").bind(user.id).first();
    if (daily && daily.c >= 10) throw new ApiError(429, "คุณรีวิวหลายรายการในหนึ่งวันเกินกำหนด กรุณาลองใหม่ภายหลัง");
    const row = await env.DB.prepare("INSERT INTO reviews (restaurant_id, user_id, display_name, rating, comment) VALUES (?,?,?,?,?) RETURNING *")
      .bind(id, user.id, user.display_name || user.username, rating, comment)
      .first();
    if (images.length) await runStatements(env.DB, images.map((img) => env.DB.prepare("INSERT INTO review_images (review_id, image) VALUES (?,?)").bind(row.id, img)));
    res.status(201).json({ review: row, images: images });
  })
);

app.delete(
  "/api/reviews/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    const row = await env.DB.prepare("SELECT * FROM reviews WHERE id = ?").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบรีวิวนี้");
    if (row.user_id !== user.id && user.role !== "admin") throw new ApiError(403, "คุณไม่มีสิทธิ์ลบรีวิวนี้");
    await runStatements(env.DB, [
      env.DB.prepare("DELETE FROM review_images WHERE review_id = ?").bind(id),
      env.DB.prepare("DELETE FROM review_reports WHERE review_id = ?").bind(id),
      env.DB.prepare("DELETE FROM reviews WHERE id = ?").bind(id),
    ]);
    if (user.role === "admin" && row.user_id !== user.id) await writeAdminLog(user.id, "delete_review", "review", id, "ลบรีวิวของ " + (row.display_name || row.user_id));
    res.status(204).end();
  })
);

app.post(
  "/api/reviews/:id/report",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    const row = await env.DB.prepare("SELECT id FROM reviews WHERE id = ?").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบรีวิวนี้");
    const reason = cleanText(req.body.reason || req.body.message, 500, true, "เหตุผลที่รายงาน");
    const info = await env.DB.prepare("INSERT INTO review_reports (review_id, reporter_id, reason) VALUES (?,?,?)").bind(id, user.id, reason).run();
    res.status(201).json({ id: info.meta.last_row_id });
  })
);

app.post(
  "/api/reports",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    const message = cleanText(req.body.message, 1500, true, "รายละเอียดปัญหา");
    if (message.length < 5) throw new ApiError(400, "กรุณาอธิบายปัญหาให้ชัดเจนขึ้น");
    const contact = cleanText(req.body.contact, 120, false, "ช่องทางติดต่อ");
    let restaurantId = req.body.restaurant_id ? Number(req.body.restaurant_id) : null;
    if (restaurantId) {
      const rest = await env.DB.prepare("SELECT id FROM restaurants WHERE id = ?").bind(restaurantId).first();
      if (!rest) throw new ApiError(404, "ไม่พบร้านอาหารที่ต้องการแจ้ง");
    }
    const type = restaurantId ? "restaurant" : "app";
    const row = await env.DB.prepare("INSERT INTO restaurant_reports (restaurant_id, user_id, report_type, message, contact) VALUES (?,?,?,?,?) RETURNING *")
      .bind(restaurantId, user ? user.id : null, type, message, contact)
      .first();
    res.status(201).json({ report: row });
  })
);

app.get(
  "/api/owner/restaurants",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const rows = await env.DB.prepare(REST_SELECT + " WHERE r.owner_id = ? ORDER BY r.id DESC").bind(user.id).all();
    const list = [];
    for (const row of rows.results) {
      const rest = mapRestaurant(row);
      const menus = await env.DB.prepare("SELECT m.*, fc.name AS category_name FROM menus m LEFT JOIN food_categories fc ON fc.id = m.category_id WHERE m.restaurant_id = ? ORDER BY m.id DESC").bind(rest.id).all();
      const images = await env.DB.prepare("SELECT id, image, caption, created_at FROM restaurant_images WHERE restaurant_id = ? ORDER BY id").bind(rest.id).all();
      const reviews = await env.DB.prepare("SELECT id, display_name, rating, comment, created_at FROM reviews WHERE restaurant_id = ? ORDER BY id DESC LIMIT 50").bind(rest.id).all();
      rest.menus = menus.results.map(mapMenu);
      rest.images = images.results;
      rest.reviews = reviews.results;
      list.push(rest);
    }
    res.json(list);
  })
);

app.put(
  "/api/owner/restaurants/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    await ownerOfRestaurant(user, id);
    const existing = await env.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(id).first();
    const body = req.body || {};
    const base = await saveRestaurantBasics(id, body, existing);
    const majorChanged = base.name !== existing.name || base.province !== existing.province || base.district !== (existing.district || "") || base.subdistrict !== (existing.subdistrict || "") || base.address !== (existing.address || "") || base.lat !== (existing.lat === null || existing.lat === undefined ? null : Number(existing.lat)) || base.lng !== (existing.lng === null || existing.lng === undefined ? null : Number(existing.lng));
    const nextModeration = user.role === "admin" ? existing.moderation_status : (majorChanged ? "pending" : existing.moderation_status);
    const nextApproved = user.role === "admin" ? existing.approved : (majorChanged ? 0 : existing.approved);
    const updated = await env.DB.prepare("UPDATE restaurants SET name = ?, province = ?, district = ?, subdistrict = ?, address = ?, lat = ?, lng = ?, hours = ?, phone = ?, about = ?, cover_image = ?, price_min = ?, price_max = ?, open_status = ?, moderation_status = ?, approved = ?, updated_at = datetime('now') WHERE id = ? RETURNING *")
      .bind(base.name, base.province, base.district, base.subdistrict, base.address, base.lat, base.lng, base.hours, base.phone, base.about, base.cover_image, base.price_min, base.price_max, base.open_status, nextModeration, nextApproved, id)
      .first();
    await saveCategoriesForBody(id, body);
    if (body.images !== undefined) await saveRestaurantImages(id, body.images, 8);
    await ensureArea(env.DB, base.province, base.district, base.subdistrict);
    res.json({ restaurant: mapRestaurant(await fetchRestaurantRow(id)), major_changed: majorChanged && user.role !== "admin" });
  })
);

app.post(
  "/api/owner/restaurants/:id/menus",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    await ownerOfRestaurant(user, id);
    const name = cleanText(req.body.name, 150, true, "ชื่อเมนู");
    const description = cleanText(req.body.description, 1000, false, "คำอธิบายเมนู");
    const price = Number(req.body.price || 0);
    if (Number.isNaN(price) || price < 0) throw new ApiError(400, "ราคาไม่ถูกต้อง");
    let categoryId = req.body.category_id ? Number(req.body.category_id) : null;
    if (categoryId) {
      const fc = await env.DB.prepare("SELECT id FROM food_categories WHERE id = ?").bind(categoryId).first();
      if (!fc) categoryId = null;
    }
    const image = cleanImage(req.body.image, 400000, "ภาพเมนู");
    const available = req.body.available === undefined ? 1 : (req.body.available ? 1 : 0);
    const defaultSource = user.role === "admin" ? "ผู้ดูแลระบบ" : "เจ้าของร้าน";
    const sourceName = cleanText(req.body.source_name, 200, false, "แหล่งที่มาของเมนู") || defaultSource;
    const sourceUrl = cleanText(req.body.source_url, 400, false, "ลิงก์แหล่งที่มาของเมนู");
    const row = await env.DB.prepare("INSERT INTO menus (restaurant_id, name, description, price, image, category_id, available, source_name, source_url) VALUES (?,?,?,?,?,?,?,?,?) RETURNING *")
      .bind(id, name, description, Math.round(price * 100) / 100, image, categoryId, available, sourceName, sourceUrl)
      .first();
    res.status(201).json({ menu: mapMenu(row) });
  })
);

app.put(
  "/api/owner/menus/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    const menu = await env.DB.prepare("SELECT * FROM menus WHERE id = ?").bind(id).first();
    if (!menu) throw new ApiError(404, "ไม่พบเมนูนี้");
    await ownerOfRestaurant(user, menu.restaurant_id);
    const body = req.body || {};
    const name = body.name !== undefined ? cleanText(body.name, 150, true, "ชื่อเมนู") : menu.name;
    const description = body.description !== undefined ? cleanText(body.description, 1000, false, "คำอธิบายเมนู") : menu.description || "";
    let price = body.price !== undefined ? Number(body.price) : Number(menu.price || 0);
    if (Number.isNaN(price) || price < 0) throw new ApiError(400, "ราคาไม่ถูกต้อง");
    let categoryId = body.category_id !== undefined ? (body.category_id ? Number(body.category_id) : null) : menu.category_id;
    if (categoryId) {
      const fc = await env.DB.prepare("SELECT id FROM food_categories WHERE id = ?").bind(categoryId).first();
      if (!fc) categoryId = null;
    }
    const image = body.image !== undefined ? cleanImage(body.image, 400000, "ภาพเมนู") : menu.image || "";
    const available = body.available !== undefined ? (body.available ? 1 : 0) : menu.available;
    const sourceName = body.source_name !== undefined ? cleanText(body.source_name, 200, false, "แหล่งที่มาของเมนู") : menu.source_name || (user.role === "admin" ? "ผู้ดูแลระบบ" : "เจ้าของร้าน");
    const sourceUrl = body.source_url !== undefined ? cleanText(body.source_url, 400, false, "ลิงก์แหล่งที่มาของเมนู") : menu.source_url || "";
    const row = await env.DB.prepare("UPDATE menus SET name = ?, description = ?, price = ?, image = ?, category_id = ?, available = ?, source_name = ?, source_url = ?, updated_at = datetime('now') WHERE id = ? RETURNING *")
      .bind(name, description, Math.round(price * 100) / 100, image, categoryId, available, sourceName, sourceUrl, id)
      .first();
    res.json({ menu: mapMenu(row) });
  })
);

app.delete(
  "/api/owner/menus/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    const menu = await env.DB.prepare("SELECT id, restaurant_id FROM menus WHERE id = ?").bind(id).first();
    if (!menu) throw new ApiError(404, "ไม่พบเมนูนี้");
    await ownerOfRestaurant(user, menu.restaurant_id);
    await env.DB.prepare("DELETE FROM menus WHERE id = ?").bind(id).run();
    res.status(204).end();
  })
);

app.post(
  "/api/owner/restaurants/:id/images",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    await ownerOfRestaurant(user, id);
    const count = await env.DB.prepare("SELECT COUNT(*) AS c FROM restaurant_images WHERE restaurant_id = ?").bind(id).first();
    if (count && count.c >= 8) throw new ApiError(400, "เพิ่มรูปภาพร้านได้สูงสุด 8 รูป");
    const image = cleanImage(req.body.image, 500000, "ภาพร้าน");
    if (!image) throw new ApiError(400, "กรุณาเลือกรูปภาพ");
    const caption = cleanText(req.body.caption, 200, false, "คำบรรยายภาพ");
    const row = await env.DB.prepare("INSERT INTO restaurant_images (restaurant_id, image, caption) VALUES (?,?,?) RETURNING *").bind(id, image, caption).first();
    res.status(201).json({ image: row });
  })
);

app.delete(
  "/api/owner/restaurants/:id/images/:imageId",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    await ownerOfRestaurant(user, id);
    await env.DB.prepare("DELETE FROM restaurant_images WHERE id = ? AND restaurant_id = ?").bind(Number(req.params.imageId), id).run();
    res.status(204).end();
  })
);

app.post(
  "/api/owner/restaurants/:id/cert",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const id = Number(req.params.id);
    await ownerOfRestaurant(user, id);
    const issuer = cleanText(req.body.issuer, 200, true, "หน่วยงานผู้ออกใบรับรอง");
    const certNo = cleanText(req.body.cert_no, 120, true, "เลขที่ใบรับรอง");
    const validFrom = cleanText(req.body.valid_from, 20, false, "วันที่ออกใบรับรอง");
    const validUntil = cleanText(req.body.valid_until, 20, false, "วันหมดอายุ");
    const cur = await env.DB.prepare("SELECT document_image FROM halal_certifications WHERE restaurant_id = ?").bind(id).first();
    const doc = req.body.document_image !== undefined ? cleanDocument(req.body.document_image, 1500000, "เอกสารรับรอง") : (cur ? cur.document_image || "" : "");
    await ensureHalalRow(env.DB, id);
    const row = await env.DB.prepare("UPDATE halal_certifications SET status = 'pending', issuer = ?, cert_no = ?, valid_from = ?, valid_until = ?, document_image = ?, verified_at = '', verified_by = '', reject_reason = '', updated_at = datetime('now') WHERE restaurant_id = ? RETURNING *")
      .bind(issuer, certNo, validFrom, validUntil, doc, id)
      .first();
    res.json({ halal: row });
  })
);

app.get(
  "/api/notifications",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const rows = await env.DB.prepare("SELECT * FROM notifications WHERE user_id = ? ORDER BY id DESC LIMIT 50").bind(user.id).all();
    const unread = await env.DB.prepare("SELECT COUNT(*) AS c FROM notifications WHERE user_id = ? AND is_read = 0").bind(user.id).first();
    res.json({ items: rows.results, unread: unread ? unread.c : 0 });
  })
);

app.put(
  "/api/notifications/:id/read",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    await env.DB.prepare("UPDATE notifications SET is_read = 1 WHERE id = ? AND user_id = ?").bind(Number(req.params.id), user.id).run();
    res.json({ ok: true });
  })
);

app.put(
  "/api/notifications/read-all",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    await env.DB.prepare("UPDATE notifications SET is_read = 1 WHERE user_id = ?").bind(user.id).run();
    res.json({ ok: true });
  })
);

app.post(
  "/api/journeys",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const body = req.body || {};
    const restaurantId = Number(body.restaurant_id);
    const rest = await env.DB.prepare("SELECT id, name, province, district FROM restaurants WHERE id = ? AND approved = 1").bind(restaurantId).first();
    if (!rest) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    let menuId = body.menu_id ? Number(body.menu_id) : null;
    let menuName = "";
    if (menuId) {
      const menu = await env.DB.prepare("SELECT id, name FROM menus WHERE id = ? AND restaurant_id = ?").bind(menuId, restaurantId).first();
      if (!menu) throw new ApiError(400, "เมนูอาหารไม่ตรงกับร้านที่เลือก");
      menuName = menu.name;
    } else {
      menuName = cleanText(body.menu_name, 150, false, "ชื่อเมนูอาหาร");
    }
    if (!menuName) throw new ApiError(400, "กรุณาเลือกหรือกรอกเมนูอาหารที่รับประทาน");
    const feeling = String(body.feeling || "").trim();
    if (!JOURNEY_FEELINGS.includes(feeling)) throw new ApiError(400, "กรุณาเลือกความรู้สึกหลังรับประทาน");
    const note = cleanText(body.note, 500, false, "บันทึกเพิ่มเติม");
    const image = cleanImage(body.image, 600000, "ภาพอาหาร");
    const row = await env.DB.prepare("INSERT INTO food_journeys (user_id, restaurant_id, menu_id, menu_name, province, feeling, note, image) VALUES (?,?,?,?,?,?,?,?) RETURNING *")
      .bind(user.id, restaurantId, menuId, menuName, rest.province, feeling, note, image)
      .first();
    await addPassportStamp(user.id, rest.province, restaurantId);
    const missionResult = await evaluateMissions(user.id);
    res.status(201).json({
      journey: { ...row, restaurant_name: rest.name, district: rest.district || "" },
      stamp_province: rest.province,
      unlocked_badges: missionResult.newly_earned,
    });
  })
);

app.get(
  "/api/journeys",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const rows = await env.DB.prepare(
      "SELECT j.*, r.name AS restaurant_name, r.province AS restaurant_province, r.district, r.cover_image, m.price AS menu_price FROM food_journeys j LEFT JOIN restaurants r ON r.id = j.restaurant_id LEFT JOIN menus m ON m.id = j.menu_id WHERE j.user_id = ? ORDER BY j.id DESC LIMIT 200"
    ).bind(user.id).all();
    res.json(rows.results.map((j) => ({
      id: j.id,
      restaurant_id: j.restaurant_id,
      restaurant_name: j.restaurant_name || "",
      restaurant_image: j.cover_image || "",
      province: j.province || j.restaurant_province || "",
      district: j.district || "",
      menu_id: j.menu_id || null,
      menu_name: j.menu_name || "",
      menu_price: j.menu_price === null || j.menu_price === undefined ? null : Number(j.menu_price),
      feeling: j.feeling || "",
      note: j.note || "",
      image: j.image || "",
      created_at: j.created_at || "",
    })));
  })
);

app.delete(
  "/api/journeys/:id",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const row = await env.DB.prepare("SELECT id, user_id FROM food_journeys WHERE id = ?").bind(Number(req.params.id)).first();
    if (!row) throw new ApiError(404, "ไม่พบประสบการณ์นี้");
    if (row.user_id !== user.id) throw new ApiError(403, "คุณไม่มีสิทธิ์ลบประสบการณ์นี้");
    await env.DB.prepare("DELETE FROM food_journeys WHERE id = ?").bind(row.id).run();
    res.status(204).end();
  })
);

app.get(
  "/api/passport",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const stamps = await env.DB.prepare(
      "SELECT ps.province, ps.restaurant_id, ps.created_at, r.name AS restaurant_name, r.lat, r.lng FROM passport_stamps ps LEFT JOIN restaurants r ON r.id = ps.restaurant_id WHERE ps.user_id = ? ORDER BY ps.created_at DESC"
    ).bind(user.id).all();
    const visitedRows = await env.DB.prepare(
      REST_SELECT + " WHERE r.approved = 1 AND r.id IN (SELECT restaurant_id FROM food_journeys WHERE user_id = ? UNION SELECT restaurant_id FROM favorites WHERE user_id = ?) ORDER BY r.name"
    ).bind(user.id, user.id).all();
    const journeyCount = await env.DB.prepare("SELECT COUNT(*) AS c FROM food_journeys WHERE user_id = ?").bind(user.id).first();
    res.json({
      stamps: stamps.results,
      province_count: new Set(stamps.results.map((s) => s.province)).size,
      total_provinces: 77,
      journey_count: journeyCount ? journeyCount.c : 0,
      visited_restaurants: visitedRows.results.map(mapRestaurant),
    });
  })
);

app.post(
  "/api/quiz/results",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const personality = String(req.body.personality || "").trim();
    if (!QUIZ_PERSONALITIES.includes(personality)) throw new ApiError(400, "ผลแบบทดสอบไม่ถูกต้อง");
    const answers = Array.isArray(req.body.answers) ? req.body.answers.slice(0, 20) : [];
    const row = await env.DB.prepare("INSERT INTO quiz_results (user_id, answers, personality) VALUES (?,?,?) RETURNING *")
      .bind(user.id, JSON.stringify(answers), personality)
      .first();
    res.status(201).json({ result: { ...row, answers: answers } });
  })
);

app.get(
  "/api/quiz/results",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const rows = await env.DB.prepare("SELECT * FROM quiz_results WHERE user_id = ? ORDER BY id DESC LIMIT 50").bind(user.id).all();
    res.json(rows.results.map((r) => ({ id: r.id, personality: r.personality, answers: parseJson(r.answers, []), created_at: r.created_at })));
  })
);

app.get(
  "/api/surprise",
  h(async (req, res) => {
    await ready();
    const province = String(req.query.province || "").trim();
    const district = String(req.query.district || "").trim();
    const category = String(req.query.category || "").trim();
    const excludeId = req.query.exclude_id ? Number(req.query.exclude_id) : null;
    let sql = "SELECT r.id FROM restaurants r WHERE r.approved = 1";
    const params = [];
    if (province) {
      sql += " AND r.province = ?";
      params.push(province);
    }
    if (district) {
      sql += " AND r.district = ?";
      params.push(district);
    }
    if (category) {
      sql += " AND EXISTS (SELECT 1 FROM restaurant_category_links l JOIN restaurant_categories rc ON rc.id = l.category_id WHERE l.restaurant_id = r.id AND (rc.slug = ? OR rc.name = ? OR CAST(rc.id AS TEXT) = ?))";
      params.push(category, category, category);
    }
    if (excludeId) {
      sql += " AND r.id != ?";
      params.push(excludeId);
    }
    sql += " ORDER BY RANDOM() LIMIT 1";
    const pick = await env.DB.prepare(sql).bind(...params).first();
    if (!pick) throw new ApiError(404, "ยังไม่พบร้านอาหารที่ตรงกับเงื่อนไข ลองเปลี่ยนจังหวัดหรือประเภทอาหาร");
    const row = await fetchRestaurantRow(pick.id);
    const menusRows = await env.DB.prepare("SELECT m.*, fc.name AS category_name FROM menus m LEFT JOIN food_categories fc ON fc.id = m.category_id WHERE m.restaurant_id = ? ORDER BY fc.sort_order, m.id").bind(pick.id).all();
    res.json({ restaurant: mapRestaurant(row), menus: menusRows.results.map(mapMenu) });
  })
);

app.get(
  "/api/place-photo",
  h(async (req, res) => {
    await ready();
    const key = env.GOOGLE_PLACES_API_KEY;
    if (!key) throw new ApiError(404, "ไม่ได้ตั้งค่าบริการภาพจาก Google Places");
    const ref = String(req.query.ref || "");
    if (!/^places\/[^/]+\/photos\/[^/]+$/.test(ref)) throw new ApiError(400, "รหัสภาพไม่ถูกต้อง");
    const resp = await fetch("https://places.googleapis.com/v1/" + ref + "/media?maxWidthPx=800&key=" + encodeURIComponent(key));
    if (!resp.ok) throw new ApiError(404, "ไม่พบภาพนี้");
    const buf = await resp.arrayBuffer();
    res.setHeader("Content-Type", resp.headers.get("content-type") || "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.end(new Uint8Array(buf));
  })
);

app.get(
  "/api/missions",
  h(async (req, res) => {
    await ready();
    const user = await requireUser(req);
    const data = await evaluateMissions(user.id);
    res.json(data);
  })
);

async function importGooglePlacesProvince(admin, province) {
  const key = env.GOOGLE_PLACES_API_KEY;
  if (!key) throw new ApiError(400, "ยังไม่ได้ตั้งค่า GOOGLE_PLACES_API_KEY กรุณาตั้งค่าใน .dev.vars สำหรับรันในเครื่อง หรือ Cloudflare secret สำหรับออนไลน์ก่อน");
  if (!PROVINCES.includes(province)) throw new ApiError(400, "กรุณาเลือกจังหวัดจากรายการ 77 จังหวัด");
  const center = PROVINCE_CENTERS[province] || [13.7563, 100.5018];
  const resp = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": key,
      "X-Goog-FieldMask": "places.id,places.displayName,places.location,places.formattedAddress,places.rating,places.userRatingCount,places.nationalPhoneNumber,places.internationalPhoneNumber,places.regularOpeningHours,places.photos",
    },
    body: JSON.stringify({
      textQuery: "halal restaurant ร้านอาหารฮาลาล ใน" + province + " ประเทศไทย",
      languageCode: "th",
      regionCode: "TH",
      maxResultCount: 20,
      locationBias: { circle: { center: { latitude: center[0], longitude: center[1] }, radius: 50000 } },
    }),
  });
  if (!resp.ok) {
    let detail = "";
    try {
      const err = await resp.json();
      detail = err && err.error && err.error.message ? ": " + err.error.message : "";
    } catch {}
    throw new ApiError(502, "Google Places API ผิดพลาด (" + resp.status + ")" + detail);
  }
  const data = await resp.json();
  const places = Array.isArray(data.places) ? data.places : [];
  const db = env.DB;
  let inserted = 0;
  let updated = 0;
  for (const p of places) {
    const name = String((p.displayName && p.displayName.text) || p.displayName || "").trim();
    const lat = p.location ? Number(p.location.latitude) : NaN;
    const lng = p.location ? Number(p.location.longitude) : NaN;
    if (!name || Number.isNaN(lat) || Number.isNaN(lng)) continue;
    const ext = "gplace:" + p.id;
    const address = String(p.formattedAddress || "").slice(0, 400);
    const phone = String(p.nationalPhoneNumber || p.internationalPhoneNumber || "").slice(0, 40);
    const hours = (p.regularOpeningHours && Array.isArray(p.regularOpeningHours.weekdayDescriptions) ? p.regularOpeningHours.weekdayDescriptions.join("; ") : "").slice(0, 400);
    const rating = Number(p.rating || 0);
    const reviewCount = Number(p.userRatingCount || 0);
    const photoRef = p.photos && p.photos[0] && p.photos[0].name ? String(p.photos[0].name) : "";
    const about = "ข้อมูลร้านอาหารจาก Google Places (แหล่งข้อมูลสาธารณะ) • ยังไม่ได้รับการตรวจสอบสถานะการรับรองฮาลาลจากผู้ดูแลระบบ";
    const sourceUrl = "https://www.google.com/maps/place/?q=place_id:" + p.id;
    const existing = await db.prepare("SELECT id FROM restaurants WHERE source = 'google_places' AND external_id = ?").bind(ext).first();
    if (existing) {
      await db.prepare("UPDATE restaurants SET name = ?, province = ?, address = ?, lat = ?, lng = ?, hours = ?, phone = ?, about = ?, photo_ref = ?, source_url = ?, source_rating = ?, source_review_count = ?, moderation_status = 'approved', approved = 1, updated_at = datetime('now') WHERE id = ?")
        .bind(name.slice(0, 150), province, address, lat, lng, hours, phone, about, photoRef, sourceUrl, rating, reviewCount, existing.id)
        .run();
      updated++;
    } else {
      const row = await db.prepare("INSERT INTO restaurants (name, province, district, subdistrict, address, lat, lng, hours, phone, about, source, external_id, source_url, source_rating, source_review_count, photo_ref, moderation_status, approved) VALUES (?,?,?,?,?,?,?,?,?,?,'google_places',?,?,?,?,?,'approved',1) RETURNING *")
        .bind(name.slice(0, 150), province, "", "", address, lat, lng, hours, phone, about, ext, sourceUrl, rating, reviewCount, photoRef)
        .first();
      await ensureArea(db, province, "", "");
      await ensureHalalRow(db, row.id);
      inserted++;
    }
  }
  await writeAdminLog(admin.id, "import_google_places", "restaurant", null, "จังหวัด " + province + ": เพิ่ม " + inserted + " อัปเดต " + updated);
  await recordSourceSync("google_places", "ซิงก์จังหวัด " + province + ": เพิ่ม " + inserted + " อัปเดต " + updated, inserted + updated);
  return { province: province, inserted: inserted, updated: updated, total: places.length };
}

app.post(
  "/api/admin/import-google-places",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const province = String((req.body && req.body.province) || "").trim();
    const result = await importGooglePlacesProvince(admin, province);
    res.json(result);
  })
);

app.get(
  "/api/admin/sources",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const rows = await env.DB.prepare("SELECT * FROM data_sources ORDER BY id").all();
    const counts = await env.DB.prepare("SELECT source, COUNT(*) AS count FROM restaurants WHERE approved = 1 GROUP BY source").all();
    const countMap = {};
    counts.results.forEach((c) => {
      countMap[c.source] = c.count;
    });
    const menuCount = await env.DB.prepare("SELECT COUNT(*) AS c FROM menus").first();
    res.json({ sources: rows.results, counts: countMap, menu_count: menuCount ? menuCount.c : 0, google_places_configured: !!env.GOOGLE_PLACES_API_KEY });
  })
);

app.post(
  "/api/admin/import-osm",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const result = await importOsmRestaurants(admin);
    res.json(result);
  })
);

app.get(
  "/api/admin/overview",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const count = async (sql, ...params) => {
      const row = await env.DB.prepare(sql).bind(...params).first();
      return row ? row.c : 0;
    };
    const data = {
      restaurants: await count("SELECT COUNT(*) AS c FROM restaurants"),
      approved: await count("SELECT COUNT(*) AS c FROM restaurants WHERE approved = 1"),
      pending_restaurants: await count("SELECT COUNT(*) AS c FROM restaurants WHERE moderation_status = 'pending'"),
      certified: await count("SELECT COUNT(*) AS c FROM halal_certifications WHERE status = 'verified' AND (valid_until = '' OR valid_until >= ?)", todayStr()),
      expired_certs: await count("SELECT COUNT(*) AS c FROM halal_certifications WHERE status = 'expired' OR (status = 'verified' AND valid_until != '' AND valid_until < ?)", todayStr()),
      pending_certs: await count("SELECT COUNT(*) AS c FROM halal_certifications WHERE status = 'pending'"),
      users: await count("SELECT COUNT(*) AS c FROM users"),
      reviews: await count("SELECT COUNT(*) AS c FROM reviews"),
      new_restaurants: await count("SELECT COUNT(*) AS c FROM restaurants WHERE created_at >= datetime('now', '-30 day')"),
      open_reports: await count("SELECT COUNT(*) AS c FROM restaurant_reports WHERE status = 'open'"),
      open_review_reports: await count("SELECT COUNT(*) AS c FROM review_reports WHERE status = 'open'"),
      password_requests: await count("SELECT COUNT(*) AS c FROM password_reset_requests WHERE status = 'pending'"),
      recall_certs: await count("SELECT COUNT(*) AS c FROM halal_certifications WHERE status = 'verified' AND valid_until != '' AND valid_until <= date('now', '+30 day')"),
    };
    res.json({ stats: data, admin: mapUser(admin) });
  })
);

app.get(
  "/api/admin/restaurants",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const search = String(req.query.search || "").trim();
    const status = String(req.query.status || "").trim();
    let sql = REST_SELECT + " WHERE 1=1";
    const params = [];
    if (search) {
      const w = "%" + search + "%";
      sql += " AND (r.name LIKE ? OR r.province LIKE ? OR r.district LIKE ?)";
      params.push(w, w, w);
    }
    if (status && ["pending", "approved", "rejected", "suspended"].includes(status)) {
      sql += " AND r.moderation_status = ?";
      params.push(status);
    }
    sql += " ORDER BY r.id DESC LIMIT 500";
    const rows = await env.DB.prepare(sql).bind(...params).all();
    const list = rows.results.map((row) => {
      const m = mapRestaurant(row);
      m.owner_username = null;
      return m;
    });
    const owners = await env.DB.prepare("SELECT id, username, display_name, email FROM users").all();
    const umap = new Map(owners.results.map((u) => [u.id, u]));
    list.forEach((r) => {
      const u = r.owner_id ? umap.get(r.owner_id) : null;
      r.owner = u ? { id: u.id, username: u.username, display_name: u.display_name, email: u.email } : null;
    });
    const menuRows = await env.DB.prepare("SELECT m.*, fc.name AS category_name FROM menus m LEFT JOIN food_categories fc ON fc.id = m.category_id ORDER BY m.id DESC").all();
    const menuMap = new Map();
    menuRows.results.forEach((m) => {
      if (!menuMap.has(m.restaurant_id)) menuMap.set(m.restaurant_id, []);
      menuMap.get(m.restaurant_id).push(mapMenu(m));
    });
    list.forEach((r) => {
      r.menus = menuMap.get(r.id) || [];
    });
    res.json(list);
  })
);

app.post(
  "/api/admin/restaurants",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const body = req.body || {};
    const base = await saveRestaurantBasics(0, body, { name: "", province: "", district: "", subdistrict: "", address: "", hours: "", phone: "", about: "", open_status: "", cover_image: "", lat: null, lng: null, price_min: 0, price_max: 0 });
    const catIds = parseCategoryIds(body);
    if (!catIds.length) throw new ApiError(400, "กรุณาเลือกประเภทอาหารอย่างน้อย 1 ประเภท");
    const dup = await env.DB.prepare("SELECT id FROM restaurants WHERE lower(name) = lower(?) AND province = ?").bind(base.name, base.province).first();
    if (dup) throw new ApiError(409, "มีร้านอาหารชื่อนี้ในจังหวัดนี้อยู่แล้ว");
    const ownerId = body.owner_id ? Number(body.owner_id) : null;
    const row = await env.DB.prepare("INSERT INTO restaurants (name, province, district, subdistrict, address, lat, lng, hours, phone, about, cover_image, price_min, price_max, open_status, source, moderation_status, approved, owner_id) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,'admin','approved',1,?) RETURNING *")
      .bind(base.name, base.province, base.district, base.subdistrict, base.address, base.lat, base.lng, base.hours, base.phone, base.about, base.cover_image, base.price_min, base.price_max, base.open_status, ownerId)
      .first();
    await ensureRestaurantCategories(env.DB, row.id, catIds);
    await ensureArea(env.DB, base.province, base.district, base.subdistrict);
    await saveRestaurantImages(row.id, body.images || [], 8);
    await ensureHalalRow(env.DB, row.id);
    await writeAdminLog(admin.id, "create_restaurant", "restaurant", row.id, "เพิ่มร้าน " + base.name);
    res.status(201).json({ restaurant: mapRestaurant(await fetchRestaurantRow(row.id)) });
  })
);

app.put(
  "/api/admin/restaurants/:id",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const existing = await env.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(id).first();
    if (!existing) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    const body = req.body || {};
    const base = await saveRestaurantBasics(id, body, existing);
    const nextStatus = body.moderation_status && ["pending", "approved", "rejected", "suspended"].includes(body.moderation_status) ? body.moderation_status : existing.moderation_status || "approved";
    const approved = nextStatus === "approved" ? 1 : 0;
    await env.DB.prepare("UPDATE restaurants SET name = ?, province = ?, district = ?, subdistrict = ?, address = ?, lat = ?, lng = ?, hours = ?, phone = ?, about = ?, cover_image = ?, price_min = ?, price_max = ?, open_status = ?, moderation_status = ?, approved = ?, updated_at = datetime('now') WHERE id = ?")
      .bind(base.name, base.province, base.district, base.subdistrict, base.address, base.lat, base.lng, base.hours, base.phone, base.about, base.cover_image, base.price_min, base.price_max, base.open_status, nextStatus, approved, id)
      .run();
    await saveCategoriesForBody(id, body);
    await ensureArea(env.DB, base.province, base.district, base.subdistrict);
    if (nextStatus === "approved" && existing.owner_id && existing.moderation_status !== "approved") {
      await env.DB.prepare("UPDATE users SET role = 'owner' WHERE id = ? AND role = 'user'").bind(existing.owner_id).run();
      await env.DB.prepare("UPDATE owner_claims SET status = 'approved', reviewed_by = ?, reviewed_at = datetime('now') WHERE restaurant_id = ? AND status = 'pending'").bind(admin.id, id).run();
      await notifyUser(existing.owner_id, "ร้านอาหารได้รับการอนุมัติ", "ร้าน " + base.name + " เผยแพร่บนแพลตฟอร์มแล้ว");
    }
    await writeAdminLog(admin.id, "update_restaurant", "restaurant", id, "แก้ไขข้อมูลร้าน " + base.name);
    res.json({ restaurant: mapRestaurant(await fetchRestaurantRow(id)) });
  })
);

app.post(
  "/api/admin/restaurants/:id/status",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const row = await env.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    const action = String(req.body.action || "");
    const reason = cleanText(req.body.reason, 500, false, "เหตุผล");
    let next = row.moderation_status || "pending";
    if (action === "approve") next = "approved";
    else if (action === "reject") {
      next = "rejected";
      if (!reason) throw new ApiError(400, "กรุณาระบุเหตุผลที่ปฏิเสธ");
    } else if (action === "suspend") next = "suspended";
    else if (action === "restore") next = "approved";
    else throw new ApiError(400, "คำสั่งไม่ถูกต้อง");
    const approved = next === "approved" ? 1 : 0;
    await env.DB.prepare("UPDATE restaurants SET moderation_status = ?, approved = ?, rejected_reason = ?, updated_at = datetime('now') WHERE id = ?").bind(next, approved, next === "rejected" ? reason : "", id).run();
    if (next === "approved" && row.owner_id) {
      await env.DB.prepare("UPDATE users SET role = 'owner' WHERE id = ? AND role = 'user'").bind(row.owner_id).run();
      await env.DB.prepare("UPDATE owner_claims SET status = 'approved', reviewed_by = ?, reviewed_at = datetime('now') WHERE restaurant_id = ? AND status = 'pending'").bind(admin.id, id).run();
      await notifyUser(row.owner_id, "ร้านอาหารได้รับการอนุมัติ", "ร้าน " + row.name + " เผยแพร่บนแพลตฟอร์มแล้ว");
    } else if (next === "rejected" && row.owner_id) {
      await env.DB.prepare("UPDATE owner_claims SET status = 'rejected', reviewed_by = ?, reviewed_at = datetime('now') WHERE restaurant_id = ? AND status = 'pending'").bind(admin.id, id).run();
      await notifyUser(row.owner_id, "ร้านอาหารไม่ผ่านการอนุมัติ", "ร้าน " + row.name + " ถูกปฏิเสธ: " + reason);
    } else if (next === "suspended" && row.owner_id) {
      await notifyUser(row.owner_id, "ร้านอาหารถูกระงับการแสดงผล", "ร้าน " + row.name + " ถูกระงับ: " + (reason || "ข้อมูลผิดพลาด"));
    } else if (next === "approved" && row.owner_id) {
      await notifyUser(row.owner_id, "ร้านอาหารกลับมาแสดงผลแล้ว", "ร้าน " + row.name + " เปิดให้ค้นหาได้อีกครั้ง");
    }
    await writeAdminLog(admin.id, "restaurant_status_" + action, "restaurant", id, action + (reason ? ": " + reason : ""));
    res.json({ restaurant: mapRestaurant(await fetchRestaurantRow(id)) });
  })
);

app.delete(
  "/api/admin/restaurants/:id",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const row = await env.DB.prepare("SELECT name FROM restaurants WHERE id = ?").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    const tables = ["menus", "restaurant_images", "restaurant_category_links", "halal_certifications", "favorites", "owner_claims", "reviews", "restaurant_reports"];
    const deletes = tables.map((t) => {
      if (t === "reviews") return env.DB.prepare("DELETE FROM review_images WHERE review_id IN (SELECT id FROM reviews WHERE restaurant_id = ?)").bind(id);
      return env.DB.prepare("DELETE FROM " + t + " WHERE restaurant_id = ?").bind(id);
    });
    deletes.push(env.DB.prepare("DELETE FROM reviews WHERE restaurant_id = ?").bind(id));
    deletes.push(env.DB.prepare("DELETE FROM restaurants WHERE id = ?").bind(id));
    await runStatements(env.DB, deletes);
    await writeAdminLog(admin.id, "delete_restaurant", "restaurant", id, "ลบร้าน " + row.name);
    res.status(204).end();
  })
);

app.get(
  "/api/admin/halal",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const rows = await env.DB.prepare(
      "SELECT h.*, r.name AS restaurant_name, r.province, r.district, r.subdistrict, r.owner_id, r.approved FROM halal_certifications h JOIN restaurants r ON r.id = h.restaurant_id ORDER BY CASE h.status WHEN 'pending' THEN 0 WHEN 'verified' THEN 1 WHEN 'expired' THEN 2 ELSE 3 END, h.updated_at DESC LIMIT 500"
    ).all();
    res.json(rows.results);
  })
);

app.put(
  "/api/admin/halal/:restaurantId",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const rid = Number(req.params.restaurantId);
    const rest = await env.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(rid).first();
    if (!rest) throw new ApiError(404, "ไม่พบร้านอาหารนี้");
    await ensureHalalRow(env.DB, rid);
    const cur = await env.DB.prepare("SELECT * FROM halal_certifications WHERE restaurant_id = ?").bind(rid).first();
    const body = req.body || {};
    const action = String(body.action || "update");
    const issuer = body.issuer !== undefined ? cleanText(body.issuer, 200, false, "หน่วยงานผู้ออกใบรับรอง") : cur.issuer || "";
    const certNo = body.cert_no !== undefined ? cleanText(body.cert_no, 120, false, "เลขที่ใบรับรอง") : cur.cert_no || "";
    const validFrom = body.valid_from !== undefined ? cleanText(body.valid_from, 20, false, "วันที่ออกใบรับรอง") : cur.valid_from || "";
    const validUntil = body.valid_until !== undefined ? cleanText(body.valid_until, 20, false, "วันหมดอายุ") : cur.valid_until || "";
    const doc = body.document_image !== undefined ? cleanDocument(body.document_image, 1500000, "เอกสารรับรอง") : cur.document_image || "";
    const reason = cleanText(body.reason || body.reject_reason, 500, false, "เหตุผล");
    let status = cur.status || "unverified";
    let verifiedAt = cur.verified_at || "";
    let verifiedBy = cur.verified_by || "";
    if (action === "verify") {
      if (!issuer || !certNo || !validFrom) throw new ApiError(400, "กรุณากรอกหน่วยงานผู้ออก เลขที่ใบรับรอง และวันที่ออกใบรับรองให้ครบ");
      status = "verified";
      verifiedAt = new Date().toISOString().slice(0, 19).replace("T", " ");
      verifiedBy = admin.display_name || admin.username;
    } else if (action === "reject") {
      if (!reason) throw new ApiError(400, "กรุณาระบุเหตุผลที่ปฏิเสธเอกสาร");
      status = "unverified";
      verifiedAt = "";
      verifiedBy = "";
    } else if (action === "expire") {
      status = "expired";
    } else if (action === "pending") {
      status = "pending";
      verifiedAt = "";
      verifiedBy = "";
    } else if (action !== "update") {
      throw new ApiError(400, "คำสั่งไม่ถูกต้อง");
    }
    const row = await env.DB.prepare("UPDATE halal_certifications SET status = ?, issuer = ?, cert_no = ?, valid_from = ?, valid_until = ?, document_image = ?, verified_at = ?, verified_by = ?, reject_reason = ?, updated_at = datetime('now') WHERE restaurant_id = ? RETURNING *")
      .bind(status, issuer, certNo, validFrom, validUntil, doc, verifiedAt, verifiedBy, action === "reject" ? reason : "", rid)
      .first();
    if (action === "verify") {
      await notifyUser(rest.owner_id, "ข้อมูลฮาลาลได้รับการยืนยัน", "ร้าน " + rest.name + " ได้รับการยืนยันสถานะ Certified จากผู้ดูแลระบบ");
    } else if (action === "reject") {
      await notifyUser(rest.owner_id, "เอกสารฮาลาลถูกปฏิเสธ", "ร้าน " + rest.name + ": " + reason);
    } else if (action === "expire") {
      await notifyUser(rest.owner_id, "ใบรับรองฮาลาลหมดอายุ", "ร้าน " + rest.name + " กรุณาส่งเอกสารต่ออายุ");
    }
    await writeAdminLog(admin.id, "halal_" + action, "restaurant", rid, action + (reason ? ": " + reason : ""));
    res.json({ halal: row });
  })
);

app.get(
  "/api/admin/users",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const search = String(req.query.search || "").trim();
    let sql = "SELECT * FROM users";
    const params = [];
    if (search) {
      const w = "%" + search + "%";
      sql += " WHERE username LIKE ? OR display_name LIKE ? OR email LIKE ?";
      params.push(w, w, w);
    }
    sql += " ORDER BY id DESC LIMIT 300";
    const rows = await env.DB.prepare(sql).bind(...params).all();
    const requests = await env.DB.prepare("SELECT pr.*, u.username, u.display_name, u.email AS user_email FROM password_reset_requests pr JOIN users u ON u.id = pr.user_id WHERE pr.status = 'pending' ORDER BY pr.id DESC").all();
    res.json({ users: rows.results.map(mapUser), password_requests: requests.results });
  })
);

app.put(
  "/api/admin/users/:id/role",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const role = String(req.body.role || "");
    if (!["user", "owner", "admin"].includes(role)) throw new ApiError(400, "สิทธิ์ผู้ใช้ไม่ถูกต้อง");
    const target = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
    if (!target) throw new ApiError(404, "ไม่พบผู้ใช้งานนี้");
    if (target.id === admin.id && role !== "admin") {
      const admins = await env.DB.prepare("SELECT COUNT(*) AS c FROM users WHERE role = 'admin'").first();
      if (admins && admins.c <= 1) throw new ApiError(400, "ต้องมีผู้ดูแลระบบอย่างน้อย 1 บัญชี");
    }
    const row = await env.DB.prepare("UPDATE users SET role = ?, updated_at = datetime('now') WHERE id = ? RETURNING *").bind(role, id).first();
    await writeAdminLog(admin.id, "change_role", "user", id, target.username + " -> " + role);
    res.json({ user: mapUser(row) });
  })
);

app.put(
  "/api/admin/users/:id/password",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const password = String(req.body.password || "");
    if (password.length < 8) throw new ApiError(400, "รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
    const target = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(id).first();
    if (!target) throw new ApiError(404, "ไม่พบผู้ใช้งานนี้");
    const pass = await makePassword(password);
    await env.DB.prepare("UPDATE users SET password_hash = ?, salt = ?, updated_at = datetime('now') WHERE id = ?").bind(pass.hash, pass.salt, id).run();
    await env.DB.prepare("UPDATE password_reset_requests SET status = 'resolved', resolved_at = datetime('now') WHERE user_id = ? AND status = 'pending'").bind(id).run();
    await env.DB.prepare("DELETE FROM sessions WHERE user_id = ?").bind(id).run();
    await notifyUser(id, "รหัสผ่านของคุณถูกตั้งใหม่", "ผู้ดูแลระบบได้ตั้งรหัสผ่านใหม่ให้บัญชีของคุณ กรุณาเข้าสู่ระบบด้วยรหัสผ่านใหม่");
    await writeAdminLog(admin.id, "reset_password", "user", id, "รีเซ็ตรหัสผ่าน " + target.username);
    res.json({ ok: true });
  })
);

app.put(
  "/api/admin/password-requests/:id/resolve",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    await env.DB.prepare("UPDATE password_reset_requests SET status = 'resolved', resolved_at = datetime('now') WHERE id = ?").bind(id).run();
    await writeAdminLog(admin.id, "resolve_password_request", "password_reset_request", id, "ปิดคำขอลืมรหัสผ่าน");
    res.json({ ok: true });
  })
);

app.get(
  "/api/admin/reviews",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const rows = await env.DB.prepare(
      "SELECT rv.*, r.name AS restaurant_name, (SELECT COUNT(*) FROM review_reports rr WHERE rr.review_id = rv.id AND rr.status = 'open') AS open_reports FROM reviews rv JOIN restaurants r ON r.id = rv.restaurant_id ORDER BY (open_reports > 0) DESC, rv.id DESC LIMIT 300"
    ).all();
    const reports = await env.DB.prepare("SELECT rr.*, u.display_name AS reporter_name, u.username AS reporter_username FROM review_reports rr LEFT JOIN users u ON u.id = rr.reporter_id ORDER BY rr.id DESC LIMIT 500").all();
    const rpmap = {};
    reports.results.forEach((rep) => {
      if (!rpmap[rep.review_id]) rpmap[rep.review_id] = [];
      rpmap[rep.review_id].push(rep);
    });
    const reviews = rows.results.map((rv) => ({ ...rv, reports: rpmap[rv.id] || [] }));
    res.json({ reviews: reviews, reports: reports.results });
  })
);

app.put(
  "/api/admin/review-reports/:id",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const status = String(req.body.status || "");
    if (!["resolved", "dismissed"].includes(status)) throw new ApiError(400, "สถานะไม่ถูกต้อง");
    const row = await env.DB.prepare("UPDATE review_reports SET status = ?, resolved_at = datetime('now') WHERE id = ? RETURNING *").bind(status, id).first();
    if (!row) throw new ApiError(404, "ไม่พบรายงานรีวิวนี้");
    await writeAdminLog(admin.id, "review_report_" + status, "review_report", id, status);
    res.json({ report: row });
  })
);

app.get(
  "/api/admin/reports",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const rows = await env.DB.prepare(
      "SELECT rr.*, u.username AS reporter_username, u.display_name AS reporter_name, r.name AS restaurant_name FROM restaurant_reports rr LEFT JOIN users u ON u.id = rr.user_id LEFT JOIN restaurants r ON r.id = rr.restaurant_id ORDER BY CASE rr.status WHEN 'open' THEN 0 ELSE 1 END, rr.id DESC LIMIT 300"
    ).all();
    res.json(rows.results);
  })
);

app.put(
  "/api/admin/reports/:id",
  h(async (req, res) => {
    await ready();
    const admin = await requireAdmin(req);
    const id = Number(req.params.id);
    const row = await env.DB.prepare("SELECT * FROM restaurant_reports WHERE id = ?").bind(id).first();
    if (!row) throw new ApiError(404, "ไม่พบรายงานนี้");
    const status = ["open", "resolved", "dismissed"].includes(req.body.status) ? req.body.status : row.status;
    const reply = req.body.admin_reply !== undefined ? cleanText(req.body.admin_reply, 1000, false, "คำตอบ") : row.admin_reply || "";
    const updated = await env.DB.prepare("UPDATE restaurant_reports SET status = ?, admin_reply = ?, resolved_at = ? WHERE id = ? RETURNING *")
      .bind(status, reply, status === "open" ? "" : new Date().toISOString().slice(0, 19).replace("T", " "), id)
      .first();
    if (row.user_id && status !== "open") {
      await notifyUser(row.user_id, "ผู้ดูแลระบบตอบกลับรายงานของคุณ", reply || "รายงานหมายเลข #" + id + " ได้รับการตรวจสอบแล้ว");
    }
    await writeAdminLog(admin.id, "report_" + status, "report", id, reply || status);
    res.json({ report: updated });
  })
);

app.get(
  "/api/admin/logs",
  h(async (req, res) => {
    await ready();
    await requireAdmin(req);
    const rows = await env.DB.prepare("SELECT l.*, u.username AS admin_username, u.display_name AS admin_name FROM admin_logs l LEFT JOIN users u ON u.id = l.admin_id ORDER BY l.id DESC LIMIT 200").all();
    res.json(rows.results);
  })
);

app.use((req, res) => {
  res.status(404).json({ error: "ไม่พบ API ที่ร้องขอ" });
});

app.use((err, req, res, next) => {
  if (err && err.type === "entity.too.large") {
    res.status(413).json({ error: "ข้อมูลหรือไฟล์มีขนาดใหญ่เกินกำหนด" });
    return;
  }
  res.status(400).json({ error: "ข้อมูลที่ส่งมาไม่ถูกต้อง" });
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
