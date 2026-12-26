let TOKEN = localStorage.getItem("halal_food_token") || "";
let ME = null;
let META = null;
let COORDS = null;
let ADMIN_TAB = "overview";
let NOTIF_UNREAD = 0;
let toastTimer = null;

let LANG = localStorage.getItem("halal_food_lang") === "en" ? "en" : "th";

const PROVINCE_EN = {
  "กรุงเทพมหานคร": "Bangkok", "กระบี่": "Krabi", "กาญจนบุรี": "Kanchanaburi", "กาฬสินธุ์": "Kalasin",
  "กำแพงเพชร": "Kamphaeng Phet", "ขอนแก่น": "Khon Kaen", "จันทบุรี": "Chanthaburi", "ฉะเชิงเทรา": "Chachoengsao",
  "ชลบุรี": "Chonburi", "ชัยนาท": "Chai Nat", "ชัยภูมิ": "Chaiyaphum", "ชุมพร": "Chumphon",
  "เชียงราย": "Chiang Rai", "เชียงใหม่": "Chiang Mai", "ตรัง": "Trang", "ตราด": "Trat", "ตาก": "Tak",
  "นครนายก": "Nakhon Nayok", "นครปฐม": "Nakhon Pathom", "นครพนม": "Nakhon Phanom", "นครราชสีมา": "Nakhon Ratchasima",
  "นครศรีธรรมราช": "Nakhon Si Thammarat", "นครสวรรค์": "Nakhon Sawan", "นนทบุรี": "Nonthaburi", "นราธิวาส": "Narathiwat",
  "น่าน": "Nan", "บึงกาฬ": "Bueng Kan", "บุรีรัมย์": "Buri Ram", "ปทุมธานี": "Pathum Thani",
  "ประจวบคีรีขันธ์": "Prachuap Khiri Khan", "ปราจีนบุรี": "Prachin Buri", "ปัตตานี": "Pattani",
  "พระนครศรีอยุธยา": "Phra Nakhon Si Ayutthaya", "พะเยา": "Phayao", "พังงา": "Phang Nga", "พัทลุง": "Phatthalung",
  "พิจิตร": "Phichit", "พิษณุโลก": "Phitsanulok", "เพชรบุรี": "Phetchaburi", "เพชรบูรณ์": "Phetchabun",
  "แพร่": "Phrae", "ภูเก็ต": "Phuket", "มหาสารคาม": "Maha Sarakham", "มุกดาหาร": "Mukdahan",
  "แม่ฮ่องสอน": "Mae Hong Son", "ยโสธร": "Yasothon", "ยะลา": "Yala", "ระยอง": "Rayong",
  "ร้อยเอ็ด": "Roi Et", "ระนอง": "Ranong", "ราชบุรี": "Ratchaburi", "ลพบุรี": "Lop Buri", "ลำปาง": "Lampang",
  "ลำพูน": "Lamphun", "เลย": "Loei", "ศรีสะเกษ": "Si Sa Ket", "สกลนคร": "Sakon Nakhon", "สงขลา": "Songkhla",
  "สตูล": "Satun", "สมุทรปราการ": "Samut Prakan", "สมุทรสงคราม": "Samut Songkhram", "สมุทรสาคร": "Samut Sakhon",
  "สระแก้ว": "Sa Kaeo", "สระบุรี": "Saraburi", "สิงห์บุรี": "Sing Buri", "สุโขทัย": "Sukhothai",
  "สุพรรณบุรี": "Suphan Buri", "สุราษฎร์ธานี": "Surat Thani", "สุรินทร์": "Surin", "หนองคาย": "Nong Khai",
  "หนองบัวลำภู": "Nong Bua Lam Phu", "อ่างทอง": "Ang Thong", "อำนาจเจริญ": "Amnat Charoen", "อุดรธานี": "Udon Thani",
  "อุตรดิตถ์": "Uttaradit", "อุทัยธานี": "Uthai Thani", "อุบลราชธานี": "Ubon Ratchathani"
};

const CATEGORY_EN = {
  "อาหารไทย": "Thai Food", "อาหารว่าง": "Snacks", "อาหารใต้": "Southern Thai", "อาหารอีสาน": "Isan Food",
  "อาหารเหนือ": "Northern Thai", "อาหารเกาหลี": "Korean Food", "อาหารญี่ปุ่น": "Japanese Food", "อาหารจีน": "Chinese Food",
  "อาหารทะเล": "Seafood", "ร้านกาแฟ": "Coffee Shop", "คาเฟ่": "Cafe", "ของหวาน": "Desserts", "อาหารริมทะเล": "Seaside Food",
  "เมนูไทยยอดนิยม": "Popular Thai dishes", "ของว่างและอาหารเบา ๆ": "Snacks and light bites",
  "รสจัดจ้านแบบปักษ์ใต้": "Bold southern flavours", "เมนูอีสานรสแซ่บ": "Spicy Isan dishes",
  "เมนูเหนือรสกลมกล่อม": "Mellow northern dishes", "เมนูเกาหลี": "Korean dishes", "เมนูญี่ปุ่น": "Japanese dishes",
  "เมนูจีน": "Chinese dishes", "เมนูจากทะเล": "Seafood dishes", "กาแฟและเครื่องดื่ม": "Coffee and drinks",
  "คาเฟ่และของหวาน": "Cafes and desserts", "ขนมไทยและขนมหวาน": "Thai sweets and desserts",
  "อาหารริมทะเลและร้านท้องถิ่น": "Seaside and local eateries", "อาหารจานหลัก": "Main dishes",
  "ข้าวและก๋วยเตี๋ยว": "Rice & noodles", "ซุปและต้ม": "Soups & curries", "สลัดและยำ": "Salads & spicy salads",
  "เครื่องดื่ม": "Drinks"
};

const TH_EN = {
  "หน้าแรก": "Home", "ค้นหาร้าน": "Find Restaurants", "ค้นหาร้านอาหาร": "Find Restaurants",
  "ค้นหาร้านอาหารฮาลาล": "Find Halal Restaurants", "ใกล้ฉัน": "Near Me", "ค้นหาร้านใกล้ฉัน": "Near Me",
  "ค้นหาร้านอาหารใกล้ฉัน": "Near Me", "แผนที่": "Map", "แผนที่ร้านอาหาร": "Restaurant Map",
  "แผนที่ร้านอาหารฮาลาล": "Halal Restaurant Map", "หมวดหมู่": "Categories", "หมวดหมู่อาหาร": "Food Categories",
  "กิจกรรมพิเศษ": "Fun & Games", "ร้านโปรด": "Favorites", "เพิ่มร้านอาหาร": "Add Restaurant",
  "เพิ่มร้านอาหารเข้าสู่ระบบ": "Add a Restaurant", "จัดการร้าน": "Manage Restaurant",
  "จัดการร้านของฉัน": "My Restaurant", "ผู้ดูแลระบบ": "Administrator", "แดชบอร์ดผู้ดูแลระบบ": "Admin Dashboard",
  "เข้าสู่ระบบ": "Log In", "สมัครสมาชิก": "Sign Up", "ออกจากระบบ": "Log Out", "โปรไฟล์": "Profile",
  "โปรไฟล์ผู้ใช้งาน": "User Profile", "การแจ้งเตือน": "Notifications", "เมนูหลัก": "Main Menu",
  "เปิดเมนู": "Open menu", "ปิดเมนู": "Close menu", "เปลี่ยนภาษา": "Change language",
  "เกี่ยวกับ HALAL FIND": "About HALAL FIND", "ติดต่อเรา": "Contact Us", "นโยบายความเป็นส่วนตัว": "Privacy Policy",
  "เงื่อนไขการใช้งาน": "Terms of Use", "เกี่ยวกับ": "About", "ช่วยเหลือ": "Help",
  "แจ้งข้อมูลร้านอาหาร": "Report Restaurant Info", "แจ้งปัญหาการใช้งาน": "Report an Issue",
  "แพลตฟอร์มค้นหาและรวบรวมข้อมูลร้านอาหารฮาลาลทั่วประเทศไทย แพลตฟอร์มนี้ไม่ใช่หน่วยงานออกใบรับรองฮาลาล และไม่รับรองร้านอาหารโดยอัตโนมัติ": "A platform for discovering and collecting halal restaurant information across Thailand. This platform is not a halal certification body and does not automatically certify restaurants.",
  "เปิดให้บริการ": "Open", "ปิดให้บริการ": "Closed", "ยังไม่ระบุประเภทอาหาร": "Cuisine not specified",
  "ยังไม่มีข้อมูลช่วงราคา": "No price range yet", "ยังไม่มีรีวิว": "No reviews yet",
  "รอตรวจสอบ": "Pending review", "เผยแพร่แล้ว": "Published", "ถูกปฏิเสธ": "Rejected", "ถูกระงับ": "Suspended",
  "สมาชิกทั่วไป": "Member", "เจ้าของร้าน": "Restaurant owner", "ไม่ระบุแหล่งข้อมูล": "Source unknown",
  "ผู้ใช้เสนอเพิ่ม": "User submission", "administrator": "Administrator",
  "ได้รับการรับรองฮาลาล (Certified)": "Halal Certified", "อยู่ระหว่างการตรวจสอบข้อมูล": "Verification pending",
  "ใบรับรองหมดอายุ": "Certificate expired", "ยังไม่มีข้อมูลยืนยันสถานะการรองรับฮาลาล": "Halal status unverified",
  "ยังไม่มีข้อมูลยืนยันสถานะการรับรองฮาลาล": "Halal certification unverified",
  "ได้รับการรับรอง (Certified)": "Certified", "อยู่ระหว่างการตรวจสอบ": "Under verification", "ยังไม่มีข้อมูลยืนยัน": "Unverified",
  "Certified": "Certified", "Pending": "Pending",
  "Discover Halal Food Across Thailand": "Discover Halal Food Across Thailand",
  "ค้นพบร้านอาหารฮาลาลทั่วประเทศไทย": "Discover Halal Restaurants Across Thailand",
  "ค้นหาร้านอาหารฮาลาลใกล้คุณ หรือสำรวจร้านอาหารในจังหวัดต่าง ๆ ทั่วประเทศไทยได้ง่าย ๆ ในที่เดียว": "Find halal restaurants near you or explore restaurants in every province across Thailand, all in one place.",
  "ค้นหาร้านอาหาร เมนูอาหาร หรือจังหวัด…": "Search restaurants, dishes, or provinces…",
  "ค้นหาร้านอาหาร เมนูอาหาร หรือจังหวัด": "Search restaurants, dishes, or provinces",
  "ค้นหา": "Search", "สำรวจแผนที่": "Explore Map",
  "แพลตฟอร์มค้นหาร้านอาหารฮาลาล": "Halal Restaurant Discovery Platform",
  "ค้นหาด้วยชื่อร้าน เมนู หรือพื้นที่ ครอบคลุม 77 จังหวัด พร้อมแสดงสถานะข้อมูลฮาลาลอย่างโปร่งใส": "Search by restaurant, dish, or area across all 77 provinces with transparent halal status.",
  "ร้านที่เผยแพร่": "Published restaurants", "ร้าน Certified": "Certified restaurants", "จังหวัดทั่วไทย": "Provinces covered",
  "หมวดหมู่อาหารยอดนิยม": "Popular Food Categories", "ดูทั้งหมด": "View all",
  "ร้านอาหารแนะนำ": "Recommended Restaurants", "สำรวจตามจังหวัด": "Explore by Province",
  "ซ่อนรายชื่อจังหวัด": "Hide province list", "ค้นหาจังหวัด...": "Search provinces...", "ค้นหาจังหวัด": "Search provinces",
  "เพิ่มเข้าสู่ระบบล่าสุด": "Recently Added", "ยังไม่มีร้านอาหารที่เผยแพร่": "No published restaurants yet",
  "เมื่อมีร้านอาหารผ่านการตรวจสอบและอนุมัติ จะแสดงรายการแนะนำที่นี่": "Recommended restaurants will appear here once they are verified and approved.",
  "ยังไม่มีร้านอาหารที่เพิ่มเข้าสู่ระบบ": "No restaurants added yet",
  "ยังไม่มีข้อมูลร้านอาหารที่เพิ่มเข้าสู่ระบบ": "No restaurant data has been added yet.",
  "เสนอเพิ่มร้านอาหาร": "Suggest a restaurant", "ฟีเจอร์พิเศษ HALAL MEAL FOOD": "HALAL MEAL FOOD Special Features",
  "สะสมประสบการณ์อาหาร พาสปอร์ต ภารกิจ และสุ่มร้านอร่อยกับ Halal Buddy": "Collect food journeys, passport stamps, missions, and random picks with Halal Buddy.",
  "ค้นหาด้วยชื่อร้าน เมนูอาหาร ประเภทอาหาร หรือเลือกพื้นที่จังหวัด อำเภอ ตำบล": "Search by restaurant name, dish, cuisine, or choose a province, district, or subdistrict.",
  "ค้นหาชื่อร้าน ประเภทอาหาร ชื่อเมนู เช่น ข้าวมันไก่ ข้าวหมกไก่ โรตี ต้มยำ หรือจังหวัด...": "Search restaurant names, cuisines, dishes such as chicken rice, biryani, roti, tom yum, or provinces...",
  "คำค้นหา": "Search keyword", "จังหวัด": "Province", "อำเภอ/เขต": "District", "ตำบล/แขวง": "Subdistrict",
  "ประเภทอาหาร": "Food category", "ทุกจังหวัด": "All provinces", "ทุกอำเภอ/เขต": "All districts",
  "ทุกตำบล/แขวง": "All subdistricts", "ทุกประเภท": "All categories", "ทุกประเภทอาหาร": "All food categories",
  "ทุกช่วงราคา": "All price ranges", "ต่ำกว่า 100 บาท": "Under ฿100", "100 - 300 บาท": "฿100 - ฿300",
  "มากกว่า 300 บาท": "Over ฿300", "ช่วงราคา": "Price range", "คะแนนรีวิว": "Rating", "ทุกคะแนน": "All ratings",
  "4 ดาวขึ้นไป": "4 stars & up", "3 ดาวขึ้นไป": "3 stars & up", "สถานะฮาลาล": "Halal status",
  "ทุกสถานะ": "All statuses", "สถานะเปิดให้บริการ": "Operating status", "เรียงตาม": "Sort by",
  "เกี่ยวข้องกับคำค้นหา": "Relevance", "ใกล้ที่สุด": "Nearest", "คะแนนรีวิวสูงสุด": "Highest rated",
  "เพิ่มล่าสุด": "Newest", "ราคาต่ำไปสูง": "Price: low to high", "ราคาสูงไปต่ำ": "Price: high to low",
  "รัศมีค้นหา (กม.)": "Search radius (km)", "ไม่กำหนด": "Any", "ใช้ตัวกรอง": "Apply filters",
  "ล้างตัวกรอง": "Clear filters", "กำลังโหลดหน้าค้นหาร้าน...": "Loading search page...",
  "กำลังค้นหาร้านอาหาร...": "Searching restaurants...", "กำลังขอตำแหน่งของคุณ...": "Getting your location...",
  "ไม่พบร้านอาหารที่ตรงกับการค้นหาของคุณ": "No restaurants match your search",
  "ลองเปลี่ยนคำค้นหาหรือเลือกพื้นที่อื่น": "Try a different keyword or area.",
  "ใช้ตำแหน่งของคุณในการคำนวณระยะทาง": "Using your location to calculate distances.",
  "ยังไม่ได้ใช้ตำแหน่งของคุณ เลือกจังหวัดหรือกดค้นหาร้านใกล้ฉัน": "Your location is not being used yet. Choose a province or use Near Me.",
  "จุดสีน้ำเงินคือตำแหน่งของคุณ และหมุดสีเขียวคือร้านอาหารในผลการค้นหา": "The blue dot is your location and green pins are restaurants in the results.",
  "กดปุ่มค้นหาร้านใกล้ฉันเพื่อใช้ตำแหน่งของคุณบนแผนที่และคำนวณระยะทาง": "Press Near Me to use your location on the map and calculate distances.",
  "กดปุ่มค้นหาร้านใกล้ฉันในหน้าค้นหาเพื่อแสดงตำแหน่งของคุณบนแผนที่": "Press Near Me on the search page to show your location on the map.",
  "จุดสีน้ำเงินคือตำแหน่งของคุณ": "The blue dot is your location.",
  "จุดสีน้ำเงินคือตำแหน่งของคุณ และหมุดสีเขียวคือร้านอาหารในระยะที่เลือก": "The blue dot is your location and green pins are restaurants within the selected radius.",
  "แผนที่ผลการค้นหา": "Search Results Map", "แผนที่ผลการค้นหาร้านอาหาร": "Map of restaurant results",
  "ดูรายละเอียดร้าน": "View details", "ดูบนแผนที่": "View on map", "นำทาง": "Directions",
  "นำทางด้วย Google Maps": "Open in Google Maps", "นำทางไปยังร้าน": "Get directions",
  "ยังไม่มีภาพร้าน": "No photo yet", "ยังไม่มีภาพ": "No photo", "ยังไม่มีข้อมูลเมนูอาหาร": "No menu data yet",
  "ยังไม่มีรายละเอียดร้าน": "No description yet", "ยังไม่มีข้อมูล": "Not available",
  "ยังไม่มีข้อมูลพิกัด": "Coordinates not available", "มีพิกัดบนแผนที่": "On map",
  "ร้านนี้ยังไม่มีข้อมูลพิกัด จึงไม่แสดงบนแผนที่": "This restaurant has no coordinates, so it is not shown on the map.",
  "บันทึกเป็นร้านโปรด": "Save to favorites", "ลบออกจากร้านโปรด": "Remove from favorites",
  "บันทึกเป็นร้านโปรดแล้ว": "Saved to favorites", "ลบออกจากร้านโปรดแล้ว": "Removed from favorites",
  "บันทึกร้านโปรด": "Save favorite", "กรุณาเข้าสู่ระบบก่อนบันทึกร้านโปรด": "Please log in to save favorites.",
  "กำลังโหลดข้อมูล...": "Loading...", "ลองโหลดอีกครั้ง": "Try again", "เกิดข้อผิดพลาด": "Something went wrong",
  "ต้องเข้าสู่ระบบก่อนใช้งาน": "Please log in first",
  "เข้าสู่ระบบเพื่อใช้งานส่วนนี้ของคุณ": "Log in to use this feature.",
  "ค้นหาร้านอาหารฮาลาลใกล้ฉัน": "Halal Restaurants Near Me",
  "ขออนุญาตใช้ตำแหน่ง GPS เพื่อค้นหาร้านรอบตัว แสดงระยะทาง เรียงจากใกล้สุด และเลือกค้นหาในระยะ 1, 3, 5, 10 หรือ 20 กม.": "Allow GPS access to find restaurants around you, show distances, sort by nearest, and choose a 1, 3, 5, 10 or 20 km radius.",
  "ค้นหาชื่อร้าน เมนู หรือประเภทอาหารใกล้ฉัน...": "Search restaurants, dishes, or cuisines near me...",
  "ระยะค้นหา": "Search radius", "ขอตำแหน่งปัจจุบัน / อัปเดตตำแหน่ง": "Get / update current location",
  "เลือกจังหวัดด้วยตนเอง": "Choose province manually", "กำลังขออนุญาตเข้าถึงตำแหน่ง GPS ของคุณ...": "Requesting GPS access...",
  "กำลังค้นหาร้านอาหารฮาลาลใกล้คุณ...": "Searching halal restaurants near you...",
  "กำลังโหลดระบบค้นหาร้านใกล้ฉัน...": "Loading Near Me...", "ยังไม่ได้ตำแหน่งของคุณ": "Location not set yet",
  "กดปุ่มขอตำแหน่งปัจจุบันเพื่อค้นหาร้านอาหารฮาลาลใกล้คุณ ภายในระยะ 3, 5, 10 หรือ 20 กม.": "Press Get current location to find halal restaurants near you within 1, 3, 5, 10 or 20 km.",
  "ขอตำแหน่งปัจจุบัน": "Get current location", "ลองขอตำแหน่งอีกครั้ง": "Try location again",
  "ไม่สามารถใช้ตำแหน่งของคุณได้": "Unable to use your location",
  "ค้นหาด้วยจังหวัด/อำเภอ": "Search by province/district",
  "แผนที่ร้านอาหารใกล้คุณ": "Restaurants Near You",
  "ลองเพิ่มระยะค้นหาเป็น 5, 10 หรือ 20 กม. หรือเลือกจังหวัดด้วยตนเอง": "Try a larger radius such as 5, 10 or 20 km, or choose a province manually.",
  "แสดงหมุดร้านอาหารตามพิกัดจริงที่ร้านหรือผู้เสนอเพิ่มไว้ หากร้านไม่มีพิกัดจะไม่แสดงบนแผนที่": "Shows restaurant pins at the real coordinates provided. Restaurants without coordinates are not shown on the map.",
  "ค้นหาชื่อร้านหรือพื้นที่...": "Search restaurant or area...", "ค้นหาบนแผนที่": "Search on map", "รีเซ็ต": "Reset",
  "ข้อมูลแผนที่จาก OpenStreetMap • ตำแหน่งร้านเป็นพิกัดที่บันทึกไว้ในฐานข้อมูล ไม่ได้สร้างพิกัดขึ้นเอง": "Map data from OpenStreetMap • Restaurant locations are coordinates stored in the database, not made up.",
  "ไม่พบร้านอาหารที่ตรงเงื่อนไข": "No restaurants match the filters", "กำลังโหลด...": "Loading...",
  "กำลังโหลดแผนที่...": "Loading map...", "เลือกหมวดหมู่เพื่อค้นหาร้านอาหารที่ตรงกับประเภทที่คุณต้องการ": "Choose a category to find restaurants matching the cuisine you want.",
  "กำลังโหลดหมวดหมู่...": "Loading categories...", "กำลังโหลดข้อมูลหมวดหมู่...": "Loading category...",
  "ย้อนกลับ": "Back", "ค้นหาพร้อมตัวกรองพื้นที่": "Search with area filters",
  "หมวดหมู่ทั้งหมด": "All categories", "ยังไม่มีร้านอาหารในหมวดนี้": "No restaurants in this category yet",
  "ยังไม่มีข้อมูลเมนูอาหารของร้านในหมวดนี้": "No menu data for restaurants in this category yet",
  "แสดงเมนูจากร้านอาหารที่อยู่ในหมวดนี้": "Showing dishes from restaurants in this category",
  "กำลังโหลดรายชื่อร้านอาหารในจังหวัด...": "Loading restaurants in this province...",
  "กำลังโหลดข้อมูลจังหวัด...": "Loading province...", "ค้นหาในหน้าค้นหาร้าน": "Search page",
  "ค้นหาชื่อร้าน เมนูอาหาร หรือพื้นที่ในจังหวัด...": "Search restaurants, dishes, or areas in this province...",
  "ค้นหาร้านในจังหวัด": "Search in province",
  "ลองเปลี่ยนคำค้นหาหรือตัวกรอง หรือเสนอเพิ่มร้านอาหารในจังหวัดนี้": "Try different keywords or filters, or suggest a restaurant in this province.",
  "ยังไม่ระบุอำเภอ/เขต": "District not specified", "ไม่ระบุอำเภอ/เขต": "District not specified",
  "ร้านอาหาร": "Restaurant", "เกี่ยวกับร้าน": "About This Restaurant", "ที่อยู่": "Address", "พื้นที่": "Area",
  "เบอร์โทร": "Phone", "เวลาเปิด-ปิด": "Opening hours", "สถานะเปิด-ปิด": "Status",
  "แหล่งข้อมูล": "Data source", "อัปเดตล่าสุด": "Last updated", "เมนูอาหาร": "Menu",
  "สถานะข้อมูลฮาลาล": "Halal Status", "ตำแหน่งร้าน": "Restaurant Location",
  "HALAL MEAL FOOD เป็นแพลตฟอร์มค้นหาและรวบรวมข้อมูล ไม่ใช่หน่วยงานออกใบรับรองฮาลาล ข้อมูล Certified ต้องผ่านการตรวจสอบจากผู้ดูแลระบบและมีเอกสารประกอบ ผู้ใช้ควรตรวจสอบกับหน่วยงานผู้ออกใบรับรองเมื่อจำเป็น": "HALAL MEAL FOOD is a discovery and information platform, not a halal certification body. Certified entries are verified by administrators with supporting documents. Users should confirm with the certifying body when needed.",
  "ยังไม่มีข้อมูลพิกัดของร้านนี้ ระบบจึงไม่แสดงตำแหน่งบนแผนที่": "No coordinates are available for this restaurant, so its location is not shown on the map.",
  "พร้อมจำหน่าย": "Available", "ไม่พร้อมจำหน่าย": "Unavailable", "ยังไม่ระบุราคา": "Price not specified",
  "ยังไม่มีคำอธิบายเมนู": "No description", "ยังไม่มีข้อมูลเมนูอาหารของร้านนี้": "No menu data for this restaurant yet",
  "ยังไม่มีรีวิวสำหรับร้านนี้": "No reviews yet", "ยังไม่มีเอกสารประกอบที่เปิดเผย": "No supporting document published",
  "ดูเอกสารประกอบ": "View document", "หน่วยงานผู้ออก": "Issuer", "เลขที่ใบรับรอง": "Certificate No.",
  "วันที่ออก": "Issued date", "วันหมดอายุ": "Expiry date", "ไม่มีข้อมูลวันหมดอายุ": "No expiry date",
  "ตรวจสอบล่าสุด": "Last verified", "โดย": "by", "หน่วยงานที่แจ้ง": "Reported issuer",
  "เลขที่แจ้ง": "Reported No.", "ใบรับรองหมดอายุแล้ว": "Certificate expired", "เมื่อวันที่": "on",
  "ควรตรวจสอบกับร้านหรือหน่วยงานผู้ออกใบรับรองก่อนใช้บริการ": "Please confirm with the restaurant or certifying body before visiting.",
  "เหตุผลที่เอกสารถูกปฏิเสธ:": "Rejection reason:", "เขียนรีวิวร้านนี้": "Write a Review",
  "เพื่อเขียนรีวิวและเพิ่มภาพประกอบ": "to write a review and add photos.",
  "เจ้าของร้านไม่สามารถรีวิวร้านของตนเองได้": "Restaurant owners cannot review their own restaurant.",
  "คุณเคยรีวิวร้านนี้แล้ว ระบบจำกัดการรีวิวซ้ำภายใน 24 ชั่วโมง": "You already reviewed this restaurant. Repeat reviews are limited to once every 24 hours.",
  "คะแนน *": "Rating *", "5 ดาว": "5 stars", "4 ดาว": "4 stars", "3 ดาว": "3 stars", "2 ดาว": "2 stars", "1 ดาว": "1 star",
  "ภาพประกอบ (ไม่บังคับ สูงสุด 3 รูป)": "Photos (optional, up to 3)", "ความคิดเห็น": "Comment",
  "เล่าประสบการณ์ของคุณกับร้านนี้": "Share your experience at this restaurant", "ส่งรีวิว": "Submit review",
  "กำลังส่งรีวิว...": "Submitting review...", "ส่งรีวิวเรียบร้อย": "Review submitted", "ลบรีวิว": "Delete review",
  "รายงานรีวิว": "Report review", "(ไม่มีข้อความ)": "(No comment)", "ผู้ใช้": "User", "แชร์ร้าน": "Share",
  "แชร์ไม่สำเร็จ กรุณาคัดลอกลิงก์จากแถบที่อยู่": "Sharing failed. Please copy the link from the address bar.",
  "คัดลอกลิงก์ร้านแล้ว": "Restaurant link copied", "แจ้งข้อมูลไม่ถูกต้อง": "Report incorrect info",
  "ค้นหาร้านอื่น": "Find other restaurants", "ลบรีวิวนี้?": "Delete this review?", "ลบรีวิวแล้ว": "Review deleted",
  "กำลังโหลดรายละเอียดร้าน...": "Loading restaurant details...", "ลบออกจากร้านโปรด": "Remove from favorites",
  "ค้นหาร้านอาหาร": "Find Restaurants",
  "กดปุ่มหัวใจบนการ์ดร้านอาหารหรือหน้าดูรายละเอียดร้านเพื่อบันทึกไว้ที่นี่": "Tap the heart button on a restaurant card or detail page to save it here.",
  "เข้าสู่ระบบเพื่อบันทึกและดูรายชื่อร้านอาหารโปรดของคุณ": "Log in to save and view your favorite restaurants.",
  "กำลังโหลดร้านโปรด...": "Loading favorites...", "ยังไม่มีร้านโปรด": "No favorites yet",
  "เข้าสู่ระบบเพื่อดูการแจ้งเตือนสถานะร้านและเอกสารของคุณ": "Log in to see notifications about your restaurants and documents.",
  "เมื่อมีความคืบหน้าเกี่ยวกับร้านอาหารหรือรายงานของคุณ ระบบจะแสดงที่นี่": "Updates about your restaurants or reports will appear here.",
  "ทำเครื่องหมายว่าอ่านทั้งหมดแล้ว": "Mark all as read", "ทำเครื่องหมายว่าอ่านแล้ว": "Mark as read",
  "กำลังโหลดการแจ้งเตือน...": "Loading notifications...", "ยังไม่มีการแจ้งเตือน": "No notifications yet",
  "เข้าสู่ระบบเพื่อแก้ไขโปรไฟล์ เปลี่ยนรหัสผ่าน และจัดการบัญชีของคุณ": "Log in to edit your profile, change your password, and manage your account.",
  "รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน": "Passwords do not match", "สมัครสมาชิกเรียบร้อย": "Registration successful",
  "เข้าสู่ระบบเรียบร้อย": "Logged in successfully", "ออกจากระบบแล้ว": "Logged out",
  "ผู้ดูแลระบบจะตรวจสอบข้อมูลและเอกสารก่อนเผยแพร่ คุณสามารถติดตามสถานะและจัดการเมนูได้ที่หน้าจัดการร้านของฉัน": "Administrators will review the information and documents before publishing. You can track status and manage menus on My Restaurant.",
  "เข้าสู่ระบบก่อนเสนอเพิ่มร้านอาหาร เพื่อให้ผู้ดูแลตรวจสอบและติดตามสถานะได้": "Log in before suggesting a restaurant so administrators can review and track its status.",
  "ส่งข้อมูลร้านเรียบร้อย รอการตรวจสอบ": "Restaurant submitted and awaiting review.", "กำลังโหลดแบบฟอร์ม...": "Loading form...",
  "กำลังส่งข้อมูล...": "Submitting...", "ส่งข้อมูลร้านเพื่อรอตรวจสอบ": "Submit restaurant for review",
  "กรุณากรอกชื่อร้านอาหาร": "Please enter the restaurant name.",
  "กรุณาเลือกประเภทอาหารอย่างน้อย 1 ประเภท": "Please select at least one food category.",
  "ร้านของคุณอยู่ในสถานะ Pending Approval": "Your restaurant is pending approval.",
  "เติมพิกัดจากตำแหน่งปัจจุบันแล้ว": "Coordinates filled from your current location.",
  "ไม่มีอีเมล": "No email", "บันทึกโปรไฟล์เรียบร้อย": "Profile saved", "เปลี่ยนรหัสผ่านเรียบร้อย": "Password changed",
  "กรุณากรอกชื่อที่แสดง": "Please enter a display name.",
  "ไม่ระบุหมวดหมู่": "No category", "รายละเอียดร้านอาหาร": "Restaurant Details",
  "ร้านอาหารตามจังหวัด": "Restaurants by Province", "ไม่พบหน้า": "Page not found",
  "ปิด": "Close",
  "คุณยังสามารถเลือกจังหวัดและอำเภอเพื่อค้นหาร้านด้วยตนเองได้": "You can still choose a province and district to search manually.",
  "ค้นหาในหน้าค้นหาร้าน": "Search page", "นำเข้าข้อมูลร้านอาหารจริงจาก OpenStreetMap": "Import real restaurants from OpenStreetMap",
  "กำลังนำเข้าข้อมูลจาก OpenStreetMap...": "Importing data from OpenStreetMap...",
  "ผู้ดูแลระบบจะตรวจสอบและดำเนินการต่อไป": "Administrators will review and take action.",
  "ขอบคุณที่ช่วยรักษาคุณภาพของข้อมูล": "Thank you for helping keep the data accurate."
};

const TH_EN_PATTERNS = [
  [/^สำรวจทุกจังหวัด \((\d+) จังหวัด\)$/, "Explore all provinces ($1 provinces)"],
  [/^สำรวจทุกจังหวัด \((\d+) จังหวัด\)$/, "Explore all provinces ($1 provinces)"],
  [/^(\d+) ร้านในระบบ$/, "$1 restaurants"],
  [/^ห่าง ([\d.]+) กม\.$/, "$1 km away"],
  [/^([\d.]+) กม\.$/, "$1 km"],
  [/^(\d+) เมนู$/, "$1 menu items"],
  [/^([★☆]+) ([\d.]+) \((\d+) รีวิวจากแหล่งข้อมูล\)$/, "$1 $2 ($3 source reviews)"],
  [/^([★☆]+) ([\d.]+) \((\d+) รีวิว\)$/, "$1 $2 ($3 reviews)"],
  [/^รีวิวและคะแนน \((\d+)\)$/, "Reviews & ratings ($1)"],
  [/^ร้านอาหารฮาลาลในจังหวัด(.+)$/, (m, p) => "Halal Restaurants in " + (PROVINCE_EN[p] || p)],
  [/^แผนที่ร้านอาหารในจังหวัด(.+)$/, (m, p) => "Restaurant map in " + (PROVINCE_EN[p] || p)],
  [/^ไม่พบร้านอาหารฮาลาลในจังหวัด(.+)$/, (m, p) => "No halal restaurants found in " + (PROVINCE_EN[p] || p)],
  [/^แสดงรายชื่อร้านอาหารในแต่ละอำเภอ\/เขตของจังหวัด(.+?) คลิก(.+)$/, (m, p) => "Restaurants by district in " + (PROVINCE_EN[p] || p) + ". Click a restaurant for details, photos, menus, prices, address, phone, and opening hours."],
  [/^ร้านอาหารในหมวด(.+)$/, (m, c) => "Restaurants in " + (CATEGORY_EN[c] || c)],
  [/^เมนูอาหารในหมวด(.+)$/, (m, c) => "Dishes in " + (CATEGORY_EN[c] || c)],
  [/^เมื่อมีร้านอาหารในหมวด (.+?) ได้รับการอนุมัติ จะแสดงรายชื่อและเมนูที่นี่$/, (m, c) => "Restaurants and dishes in " + (CATEGORY_EN[c] || c) + " will appear here once approved."],
  [/^อำเภอ\/เขต(.+?) \((\d+) ร้าน\)$/, (m, d, n) => "District " + d + " (" + n + " restaurants)"],
  [/^ยังไม่ระบุอำเภอ\/เขต \((\d+) ร้าน\)$/, "District not specified ($1 restaurants)"],
  [/^(.+?) \((\d+) ร้าน\)$/, (m, d, n) => (TH_EN[d] || d) + " (" + n + " restaurants)"],
  [/^พบร้านอาหาร ([\d,]+) ร้าน ภายในระยะ ([\d.]+) กม\. เรียงตามระยะทางจากตำแหน่งของคุณ$/, "Found $1 restaurants within $2 km, sorted by distance from you"],
  [/^ไม่พบร้านอาหารฮาลาลในระยะ ([\d.]+) กม\.$/, "No halal restaurants found within $1 km"],
  [/^พบร้านอาหาร ([\d,]+) ร้าน( \(ไม่มีพิกัด (\d+) ร้าน และจะไม่แสดงบนแผนที่\))?( เรียงตามระยะทาง)?$/, (m, n, p1, p3, p4) => "Found " + n + " restaurants" + (p3 ? " (" + p3 + " without coordinates, not shown on map)" : "") + (p4 ? ", sorted by distance" : "")],
  [/^พบร้านอาหาร ([\d,]+) ร้าน(.*)$/, (m, n, rest) => "Found " + n + " restaurants" + rest.replace(" เรียงตามระยะทาง", " sorted by distance")],
  [/^อยู่ระหว่างการตรวจสอบข้อมูล$/, "Verification pending"],
  [/^ร้านอาหาร (.+) \((.+)\)$/ , "$1 ($2)"],
  [/^([^•]+) • (.+)$/, (m, first, rest) => (PROVINCE_EN[first.trim()] || CATEGORY_EN[first.trim()] || TH_EN[first.trim()] || first) + " • " + rest],
  [/^ยินดีต้อนรับ (.+)$/, "Welcome, $1"],
  [/^(.*)ข้อมูลร้านอาหารบางส่วนจาก (.*) และ Google Places • ข้อมูลร้านอาหารต้องผ่านการตรวจสอบก่อนเผยแพร่$/, "$1some restaurant data from $2 and Google Places • Restaurant data is reviewed before publishing"],
  [/^HALAL MEAL FOOD หน้าแรก$/, "HALAL MEAL FOOD Home"]
];

const TH_EN_GLOBAL = [
  [/• ห่าง ([\d.]+) กม\./g, "• $1 km away"],
  [/(^|• |: )ยังไม่มีข้อมูล(?= •|:|$)/g, "$1Not available"],
  [/\((\d+) ร้าน\)/g, "($1 restaurants)"],
  [/พบร้านอาหาร ([\d,]+) ร้าน/g, "Found $1 restaurants"],
  [/ และเมนู (\d+) รายการ/g, " and $1 menu items"],
  [/ ในประเภทที่เลือก/g, " in the selected category"],
  [/ ในอำเภอ\/เขตที่เลือก/g, " in the selected district"],
  [/ • แสดงระยะทางและตำแหน่งของคุณบนแผนที่/g, " • Showing distance and your location on the map"],
  [/ เรียงตามระยะทาง/g, " sorted by distance"],
  [/ \(\d+ รีวิว\)/g, (m) => m.replace("รีวิว", "reviews")],
  [/ \(\d+ รีวิวจากแหล่งข้อมูล\)/g, (m) => m.replace("รีวิวจากแหล่งข้อมูล", "source reviews")],
  [/ พบร้านอาหาร (\d+) ร้าน และเมนู (\d+) รายการ/g, "Found $1 restaurants and $2 menu items"],
  [/• พบร้านอาหาร (\d+) ร้าน และเมนู (\d+) รายการ/g, "• Found $1 restaurants and $2 menu items"]
];

const TH_EN_PHRASES = [
  ["พื้นที่: ", "Area: "],
  ["ที่อยู่: ", "Address: "],
  ["แหล่งข้อมูล: ", "Source: "],
  [" • เวลา: ", " • Hours: "],
  [" • โทร: ", " • Tel: "],
  ["เวลา: ", "Hours: "],
  ["โทร: ", "Tel: "],
  ["เมนู: ", "Menus: "],
  ["เริ่มต้น ฿", "From ฿"],
  ["ไม่เกิน ฿", "Up to ฿"],
  ["ภาพร้าน ", "Photo of "],
  ["ภาพเมนู ", "Dish photo: "],
  ["ภาพประกอบรีวิว", "Review photo"],
  ["ภาพเพิ่มเติมของ ", "More photos of "],
  ["ตำแหน่งของคุณ", "Your location"],
  ["ตำแหน่งร้าน ", "Restaurant location "],
  ["ซูมเข้า", "Zoom in"],
  ["ซูมออก", "Zoom out"],
  ["ยังไม่มีข้อมูลช่วงราคา", "No price range yet"]
].sort((a, b) => b[0].length - a[0].length);

const SKIP_I18N_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, CODE: 1, SVG: 1, CANVAS: 1 };

function translateCore(core) {
  if (Object.prototype.hasOwnProperty.call(TH_EN, core)) return TH_EN[core];
  if (Object.prototype.hasOwnProperty.call(CATEGORY_EN, core)) return CATEGORY_EN[core];
  if (Object.prototype.hasOwnProperty.call(PROVINCE_EN, core)) return PROVINCE_EN[core];
  let out = core;
  for (const [re, repl] of TH_EN_PATTERNS) {
    if (re.test(out)) {
      out = out.replace(re, repl);
      break;
    }
  }
  for (const [re, repl] of TH_EN_GLOBAL) out = out.replace(re, repl);
  for (const [th, en] of TH_EN_PHRASES) {
    if (out.includes(th)) out = out.split(th).join(en);
  }
  if (out.startsWith("Area: ")) {
    const rest = out.slice(6);
    const cut = rest.indexOf(" •");
    const name = cut === -1 ? rest : rest.slice(0, cut);
    if (PROVINCE_EN[name]) out = "Area: " + PROVINCE_EN[name] + (cut === -1 ? "" : rest.slice(cut));
  }
  return out;
}

function tr(value) {
  if (LANG !== "en") return value;
  const m = String(value).match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!m || !m[2] || !/[\u0e00-\u0e7f]/.test(m[2])) return value;
  const next = translateCore(m[2]);
  return next === m[2] ? value : m[1] + next + m[3];
}

function isRawNode(node) {
  const el = node && node.nodeType === 1 ? node : node && node.parentElement;
  return !!(el && el.closest && el.closest("[data-raw], .no-translate"));
}

function applyI18n(root) {
  if (LANG !== "en") return;
  const scope = root || document.body;
  if (!scope) return;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !/[\u0e00-\u0e7f]/.test(node.nodeValue)) return NodeFilter.FILTER_REJECT;
      const parent = node.parentElement;
      if (!parent || SKIP_I18N_TAGS[parent.tagName] || isRawNode(node)) return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const textNodes = [];
  while (walker.nextNode()) textNodes.push(walker.currentNode);
  textNodes.forEach((node) => {
    const next = tr(node.nodeValue);
    if (next !== node.nodeValue) node.nodeValue = next;
  });
  const attrNodes = scope.querySelectorAll("[placeholder], [aria-label], [title], [alt]");
  attrNodes.forEach((el) => {
    if (isRawNode(el) || el.closest("svg")) return;
    ["placeholder", "aria-label", "title", "alt"].forEach((attr) => {
      if (!el.hasAttribute(attr)) return;
      const val = el.getAttribute(attr);
      if (!val || !/[\u0e00-\u0e7f]/.test(val)) return;
      const next = tr(val);
      if (next !== val) el.setAttribute(attr, next);
    });
  });
}

let i18nScheduled = false;
function scheduleI18n() {
  if (LANG !== "en" || i18nScheduled) return;
  i18nScheduled = true;
  Promise.resolve().then(() => {
    i18nScheduled = false;
    applyI18n(document.body);
  });
}

function startI18nObserver() {
  if (!window.MutationObserver) return;
  const hasThai = /[\u0e00-\u0e7f]/;
  const observer = new MutationObserver((mutations) => {
    if (LANG !== "en") return;
    for (const m of mutations) {
      if (m.type === "characterData") {
        if (hasThai.test(m.target.nodeValue || "")) {
          scheduleI18n();
          return;
        }
      } else if (m.type === "attributes") {
        const val = m.target.getAttribute(m.attributeName) || "";
        if (hasThai.test(val)) {
          scheduleI18n();
          return;
        }
      } else {
        for (const node of m.addedNodes) {
          if (hasThai.test(node.nodeType === 3 ? node.nodeValue || "" : node.textContent || "")) {
            scheduleI18n();
            return;
          }
        }
      }
    }
  });
  observer.observe(document.body, {
    childList: true,
    subtree: true,
    characterData: true,
    attributes: true,
    attributeFilter: ["placeholder", "aria-label", "title", "alt"]
  });
}

function syncLangUI() {
  document.documentElement.lang = LANG;
  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    if (btn.id === "lang-toggle-drawer") btn.textContent = LANG === "en" ? "ภาษาไทย" : "English";
    else btn.textContent = LANG === "en" ? "ไทย" : "EN";
    btn.setAttribute("aria-label", LANG === "en" ? "Switch to Thai" : "เปลี่ยนเป็นภาษาอังกฤษ");
    btn.title = LANG === "en" ? "Switch to Thai" : "Change language to English";
  });
}

function setLang(lang) {
  LANG = lang === "en" ? "en" : "th";
  localStorage.setItem("halal_food_lang", LANG);
  syncLangUI();
  if (LANG === "th") {
    location.reload();
    return;
  }
  applyI18n(document.body);
  scheduleI18n();
  if (typeof route === "function") route();
}


const ROLE_LABEL = { user: "สมาชิกทั่วไป", owner: "เจ้าของร้าน", admin: "ผู้ดูแลระบบ" };
const HALAL_LABEL = {
  verified: "ได้รับการรับรองฮาลาล (Certified)",
  pending: "อยู่ระหว่างการตรวจสอบข้อมูล",
  expired: "ใบรับรองหมดอายุ",
  unverified: "ยังไม่มีข้อมูลยืนยันสถานะการรองรับฮาลาล",
};
const MOD_LABEL = { pending: "รอตรวจสอบ", approved: "เผยแพร่แล้ว", rejected: "ถูกปฏิเสธ", suspended: "ถูกระงับ" };

function byId(id) {
  return document.getElementById(id);
}

function esc(s) {
  return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function fmtDate(value) {
  return value ? String(value).replace("T", " ").slice(0, 16) : "ยังไม่มีข้อมูล";
}

function starsText(rating) {
  const r = Math.max(0, Math.min(5, Math.round(Number(rating || 0))));
  return "★".repeat(r) + "☆".repeat(5 - r);
}

function halalBadge(status) {
  const st = status || "unverified";
  return '<span class="badge badge-' + esc(st) + '">' + esc(HALAL_LABEL[st] || HALAL_LABEL.unverified) + "</span>";
}

function modBadge(status) {
  const st = status || "pending";
  return '<span class="badge badge-info">' + esc(MOD_LABEL[st] || st) + "</span>";
}

function openBadge(openStatus) {
  if (openStatus === "open") return '<span class="badge badge-open">เปิดให้บริการ</span>';
  if (openStatus === "closed") return '<span class="badge badge-closed">ปิดให้บริการ</span>';
  return "";
}

function categoryBadges(categories) {
  if (!categories || !categories.length) return '<span class="badge badge-cat">ยังไม่ระบุประเภทอาหาร</span>';
  return categories.map((c) => '<span class="badge badge-cat">' + esc(c.name) + "</span>").join("");
}

function priceText(r) {
  const min = Number(r.price_min || 0);
  const max = Number(r.price_max || 0);
  if (!min && !max) return "ยังไม่มีข้อมูลช่วงราคา";
  if (min && max) return "฿" + min + " - ฿" + max;
  if (min) return "เริ่มต้น ฿" + min;
  return "ไม่เกิน ฿" + max;
}

function ratingHTML(r) {
  if (r.review_count > 0) {
    return '<span class="stars" aria-label="คะแนน ' + r.rating + ' จาก 5">' + starsText(r.rating) + '</span> <span>' + r.rating + " (" + r.review_count + " รีวิว)</span>";
  }
  if (Number(r.source_rating || 0) > 0) {
    return '<span class="stars" aria-label="คะแนนจากแหล่งข้อมูล ' + r.source_rating + ' จาก 5">' + starsText(r.source_rating) + '</span> <span>' + r.source_rating + " (" + Number(r.source_review_count || 0) + " รีวิวจากแหล่งข้อมูล)</span>";
  }
  return '<span class="rest-meta">ยังไม่มีรีวิว</span>';
}

function toast(msg) {
  const el = byId("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

async function api(path, opts = {}) {
  const headers = { "Content-Type": "application/json" };
  if (TOKEN) headers.Authorization = "Bearer " + TOKEN;
  const res = await fetch(path, {
    method: opts.method || "GET",
    headers: headers,
    body: opts.body !== undefined ? JSON.stringify(opts.body) : undefined,
  });
  if (res.status === 204) return null;
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    if (res.status === 401 && TOKEN) {
      setToken("");
      ME = null;
      syncAuthUI();
    }
    throw new Error((data && data.error) || "เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ (" + res.status + ")");
  }
  return data;
}

function setToken(token) {
  TOKEN = token || "";
  if (TOKEN) localStorage.setItem("halal_food_token", TOKEN);
  else localStorage.removeItem("halal_food_token");
}

function loadingHTML(text) {
  return '<div class="state-box"><div class="spinner"></div><p>' + esc(text || "กำลังโหลดข้อมูล...") + "</p></div>";
}

function emptyHTML(title, text, action) {
  return (
    '<div class="state-box">' +
    '<svg class="empty-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>' +
    "<h3>" + esc(title) + "</h3><p>" + esc(text) + "</p>" + (action || "") + "</div>"
  );
}

function errorHTML(message, buttonId) {
  return (
    '<div class="state-box"><h3>เกิดข้อผิดพลาด</h3><p>' + esc(message) + "</p>" +
    '<button type="button" class="btn btn-primary btn-sm" id="' + esc(buttonId || "retry-btn") + '">ลองโหลดอีกครั้ง</button></div>'
  );
}

function loginRequiredHTML(text) {
  return emptyHTML(
    "ต้องเข้าสู่ระบบก่อนใช้งาน",
    text || "เข้าสู่ระบบเพื่อใช้งานส่วนนี้ของคุณ",
    '<a class="btn btn-primary" href="#/login">เข้าสู่ระบบ</a><a class="btn btn-outline" href="#/register">สมัครสมาชิก</a>'
  );
}

async function ensureMeta(force) {
  if (META && !force) return META;
  META = await api("/api/meta");
  return META;
}

function provinceOptions(selected, emptyLabel) {
  const list = (META && META.provinces) || [];
  return '<option value="">' + esc(emptyLabel || "ทุกจังหวัด") + "</option>" + list.map((p) => '<option value="' + esc(p.name_th) + '"' + (p.name_th === selected ? " selected" : "") + ">" + esc(p.name_th) + "</option>").join("");
}

function foodCategoryOptions(selected) {
  const list = (META && META.food_categories) || [];
  return '<option value="">ไม่ระบุหมวดหมู่</option>' + list.map((c) => '<option value="' + c.id + '"' + (Number(selected) === c.id ? " selected" : "") + ">" + esc(c.name) + "</option>").join("");
}

function categoryChecks(selectedIds) {
  const selected = new Set((selectedIds || []).map(Number));
  return ((META && META.categories) || [])
    .map((c) => '<label class="check-chip"><input type="checkbox" name="category_ids" value="' + c.id + '"' + (selected.has(c.id) ? " checked" : "") + "> " + esc(c.name) + "</label>")
    .join("");
}

function syncAuthUI() {
  const logged = !!ME;
  const loginBtn = byId("btn-login");
  const regBtn = byId("btn-register");
  const userMenu = byId("user-menu");
  if (loginBtn) loginBtn.hidden = logged;
  if (regBtn) regBtn.hidden = logged;
  if (userMenu) userMenu.hidden = !logged;
  if (logged) {
    const avatar = byId("user-avatar");
    if (avatar) {
      if (ME.avatar) avatar.innerHTML = '<img src="' + esc(ME.avatar) + '" alt="รูปโปรไฟล์">';
      else avatar.textContent = (ME.display_name || ME.username || "?").trim().charAt(0).toUpperCase();
    }
    const nameEl = byId("user-name");
    if (nameEl) nameEl.textContent = ME.display_name || ME.username;
  }
  const isAdmin = logged && ME.role === "admin";
  const isOwner = logged && (ME.role === "owner" || isAdmin);
  const ownerNav = byId("nav-owner");
  const adminNav = byId("nav-admin");
  if (ownerNav) ownerNav.hidden = !isOwner;
  if (adminNav) adminNav.hidden = !isAdmin;
  const dOwner = byId("drawer-nav-owner");
  const dAdmin = byId("drawer-nav-admin");
  const dNotif = byId("drawer-nav-notif");
  if (dOwner) dOwner.hidden = !isOwner;
  if (dAdmin) dAdmin.hidden = !isAdmin;
  if (dNotif) dNotif.hidden = !logged;
  const drawerAuth = byId("drawer-auth");
  if (drawerAuth) {
    drawerAuth.innerHTML = logged
      ? '<a class="btn btn-outline btn-block" href="#/notifications">การแจ้งเตือน</a><a class="btn btn-outline btn-block" href="#/profile">โปรไฟล์ของฉัน</a><button type="button" class="btn btn-primary btn-block" id="drawer-logout">ออกจากระบบ</button>'
      : '<a class="btn btn-outline btn-block" href="#/login">เข้าสู่ระบบ</a><a class="btn btn-primary btn-block" href="#/register">สมัครสมาชิก</a>';
    const lo = byId("drawer-logout");
    if (lo) lo.addEventListener("click", logout);
  }
  const dot = byId("notif-dot");
  if (dot) dot.hidden = !(logged && NOTIF_UNREAD > 0);
}

async function refreshNotifDot() {
  if (!ME) {
    NOTIF_UNREAD = 0;
    syncAuthUI();
    return;
  }
  try {
    const data = await api("/api/notifications");
    NOTIF_UNREAD = data.unread || 0;
    syncAuthUI();
  } catch {}
}

async function logout() {
  try {
    await api("/api/auth/logout", { method: "POST" });
  } catch {}
  setToken("");
  ME = null;
  NOTIF_UNREAD = 0;
  syncAuthUI();
  toast("ออกจากระบบแล้ว");
  location.hash = "#/";
}

function setPage(pageId) {
  document.querySelectorAll(".page").forEach((p) => {
    p.hidden = true;
    if (p.id !== "page-" + pageId) p.innerHTML = "";
  });
  const el = byId("page-" + pageId);
  if (el) el.hidden = false;
  return el;
}

function closeDrawer() {
  document.body.classList.remove("drawer-open");
  const ov = byId("drawer-overlay");
  if (ov) ov.hidden = true;
}

function openDrawer() {
  document.body.classList.add("drawer-open");
  const ov = byId("drawer-overlay");
  if (ov) ov.hidden = false;
}

function syncNav(name) {
  document.querySelectorAll("[data-nav]").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === name);
  });
}

function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("อ่านไฟล์ไม่สำเร็จ"));
    reader.readAsDataURL(file);
  });
}

function compressImageFile(file, maxDim, maxLen, quality = 0.78) {
  return new Promise((resolve, reject) => {
    if (!file) return resolve("");
    if (!/^image\/(png|jpeg|jpg|webp|gif)$/i.test(file.type)) {
      reject(new Error("รองรับเฉพาะไฟล์รูปภาพ JPG, PNG, WEBP หรือ GIF"));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("อ่านไฟล์รูปภาพไม่สำเร็จ"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("ไฟล์รูปภาพไม่ถูกต้อง"));
      img.onload = () => {
        const draw = (maxW, maxH) => {
          const canvas = document.createElement("canvas");
          const scale = Math.min(1, maxW / img.width, maxH / img.height);
          canvas.width = Math.max(1, Math.round(img.width * scale));
          canvas.height = Math.max(1, Math.round(img.height * scale));
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          return canvas;
        };
        let canvas = draw(maxDim, maxDim);
        let q = quality;
        let out = canvas.toDataURL("image/jpeg", q);
        while (out.length > maxLen && q > 0.36) {
          q -= 0.1;
          out = canvas.toDataURL("image/jpeg", q);
        }
        if (out.length > maxLen) {
          canvas = draw(Math.round(canvas.width * 0.7), Math.round(canvas.height * 0.7));
          out = canvas.toDataURL("image/jpeg", 0.62);
        }
        if (out.length > maxLen) reject(new Error("รูปภาพมีขนาดใหญ่เกินกำหนด กรุณาเลือกรูปที่เล็กลง"));
        else resolve(out);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function docFileToData(file, maxPdfBytes) {
  if (!file) return "";
  if (file.type === "application/pdf") {
    if (file.size > maxPdfBytes) throw new Error("ไฟล์ PDF มีขนาดใหญ่เกินกำหนด (ไม่เกิน 1 MB)");
    return readFileAsDataURL(file);
  }
  if (/^image\//i.test(file.type)) return compressImageFile(file, 1400, 900000, 0.78);
  throw new Error("รองรับเฉพาะไฟล์รูปภาพหรือ PDF");
}

function showLightbox(src) {
  const box = byId("lightbox");
  const img = byId("lightbox-img");
  if (!box || !img || !src) return;
  img.src = src;
  box.hidden = false;
}

function getPosition() {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error("อุปกรณ์นี้ไม่รองรับการระบุตำแหน่ง"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        COORDS = { lat: Number(pos.coords.latitude.toFixed(6)), lng: Number(pos.coords.longitude.toFixed(6)) };
        resolve(COORDS);
      },
      () => reject(new Error("ไม่สามารถเข้าถึงตำแหน่งได้ กรุณาอนุญาตตำแหน่งหรือเลือกจังหวัดด้วยตนเอง")),
      { timeout: 9000, maximumAge: 60000 }
    );
  });
}

function sourceLabel(source) {
  if (source === "openstreetmap") return "OpenStreetMap (ODbL)";
  if (source === "google_places") return "Google Places";
  if (source === "user") return "ผู้ใช้เสนอเพิ่ม";
  if (source === "admin") return "ผู้ดูแลระบบ";
  if (source === "owner") return "เจ้าของร้าน";
  return source || "ไม่ระบุแหล่งข้อมูล";
}

function restaurantCardHTML(r) {
  const fav = r.favorite ? " active" : "";
  const img = r.cover_image
    ? '<img src="' + esc(r.cover_image) + '" alt="ภาพร้าน ' + esc(r.name) + '" loading="lazy" onerror="this.style.display=\'none\'">'
    : "ยังไม่มีภาพร้าน";
  const distance = typeof r.distance === "number" ? '<span class="badge badge-info">ห่าง ' + r.distance + " กม.</span>" : "";
  const open = openBadge(r.open_status);
  const menuBadge = typeof r.menu_count === "number" ? '<span class="badge badge-cat">' + r.menu_count + " เมนู</span>" : "";
  const menus = Array.isArray(r.menus) ? r.menus : [];
  const menusHtml = menus.length
    ? '<div class="card-menus"><strong>เมนู:</strong> ' + menus.slice(0, 4).map((m) => '<span class="menu-chip" data-raw>' + esc(m.name) + (m.price > 0 ? " ฿" + m.price : "") + "</span>").join("") + (menus.length > 4 ? '<span class="menu-chip">+' + (menus.length - 4) + "</span>" : "") + "</div>"
    : '<p class="rest-meta">ยังไม่มีข้อมูลเมนูอาหาร</p>';
  return (
    '<article class="rest-card" data-rest-card="' + r.id + '">' +
    '<div class="rest-cover">' + img +
    '<button type="button" class="fav-toggle' + fav + '" data-fav="' + r.id + '" aria-label="' + (r.favorite ? "ลบออกจากร้านโปรด" : "บันทึกเป็นร้านโปรด") + '" aria-pressed="' + (r.favorite ? "true" : "false") + '">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.5-9-9c-1.5-3.5 1-7 4.5-7 2 0 3.5 1 4.5 2.5C13 5 14.5 4 16.5 4 20 4 22.5 7.5 21 11c-2 4.5-9 9-9 9z" fill="currentColor"/></svg></button>' +
    "</div>" +
    '<div class="rest-body">' +
    '<div class="badge-row">' + halalBadge(r.halal_status) + categoryBadges(r.categories) + menuBadge + open + distance + "</div>" +
    '<h3 data-raw><a href="#/restaurant/' + r.id + '">' + esc(r.name) + "</a></h3>" +
    '<p class="rest-meta">พื้นที่: ' + esc(r.province || "") + (r.district ? " • " + esc(r.district) : "") + (r.subdistrict ? " • " + esc(r.subdistrict) : "") + "</p>" +
    (r.address ? '<p class="rest-meta">ที่อยู่: ' + esc(r.address) + "</p>" : "") +
    (r.hours || r.phone ? '<p class="rest-meta">' + (r.hours ? "เวลา: " + esc(r.hours) : "") + (r.hours && r.phone ? " • " : "") + (r.phone ? 'โทร: <a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a>" : "") + "</p>" : "") +
    '<div class="rating-line">' + ratingHTML(r) + "</div>" +
    (r.about ? '<p class="rest-desc" data-raw>' + esc(r.about) + "</p>" : '<p class="rest-meta">ยังไม่มีรายละเอียดร้าน</p>') +
    '<p class="rest-meta">' + esc(priceText(r)) + "</p>" +
    menusHtml +
    '<p class="rest-meta">แหล่งข้อมูล: ' + esc(sourceLabel(r.source)) + "</p>" +
    '<div class="card-link"><a class="btn btn-outline btn-sm" href="#/restaurant/' + r.id + '">ดูรายละเอียดร้าน</a> <a class="btn btn-ghost btn-sm" href="#/map?province=' + encodeURIComponent(r.province || "") + '">ดูบนแผนที่</a>' +
    (typeof r.lat === "number" && typeof r.lng === "number" ? ' <a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + r.lat + "," + r.lng + '">นำทาง</a>' : "") +
    "</div>" +
    "</div></article>"
  );
}

async function toggleFavorite(id, btn) {
  if (!ME) {
    toast("กรุณาเข้าสู่ระบบก่อนบันทึกร้านโปรด");
    location.hash = "#/login";
    return;
  }
  const active = btn.classList.contains("active");
  try {
    let res = null;
    if (active) await api("/api/favorites/" + id, { method: "DELETE" });
    else res = await api("/api/favorites/" + id, { method: "POST" });
    btn.classList.toggle("active", !active);
    btn.setAttribute("aria-pressed", !active ? "true" : "false");
    if (!btn.querySelector("svg")) {
      btn.textContent = !active ? "บันทึกเป็นร้านโปรดแล้ว" : "บันทึกร้านโปรด";
      btn.setAttribute("aria-label", !active ? "ลบออกจากร้านโปรด" : "บันทึกเป็นร้านโปรด");
    }
    const unlocked = res && Array.isArray(res.unlocked_badges) ? res.unlocked_badges : [];
    toast(!active ? "บันทึกเป็นร้านโปรดแล้ว" : "ลบออกจากร้านโปรดแล้ว");
    if (unlocked.length) {
      toast("ได้รับเหรียญตรา: " + unlocked.map((b) => b.badge_name).join(", "));
      refreshNotifDot();
    }
  } catch (e) {
    toast(e.message);
  }
}

const RESULT_CARDS = {};
let resultCardSeq = 0;

const JOURNEY_FEELINGS = ["อร่อยมาก", "ชอบมาก", "อยากกลับมากินอีก", "ประทับใจ", "คุ้มค่า"];
const QUIZ_PERSONALITIES = {
  spicy: { name: "นักชิมสายแซ่บ", badge: "Spicy Buddy", desc: "คุณชอบรสชาติจัดจ้านและเมนูที่มีเอกลักษณ์ เหมาะกับอาหารอีสาน อาหารใต้ และอาหารไทยรสเข้มข้น", categories: ["isan", "southern", "thai"], mood: "star" },
  sweet: { name: "นักชิมสายหวาน", badge: "Sweet Buddy", desc: "คุณหลงรักของหวานและบรรยากาศนุ่มนวล เหมาะกับของหวาน คาเฟ่ และเครื่องดื่ม", categories: ["dessert", "cafe", "coffee"], mood: "wink" },
  seaside: { name: "นักล่าสายทะเล", badge: "Sea Buddy", desc: "คุณชอบอาหารทะเลสด ๆ และมื้ออาหารริมทะเล เหมาะกับอาหารทะเล อาหารริมทะเล และอาหารญี่ปุ่น", categories: ["seafood", "seaside", "japanese"], mood: "happy" },
  cafe: { name: "สายชิลคาเฟ่", badge: "Cafe Buddy", desc: "คุณชอบนั่งชิลในคาเฟ่และของว่างเบา ๆ เหมาะกับคาเฟ่ ร้านกาแฟ และอาหารว่าง", categories: ["cafe", "coffee", "snack"], mood: "happy" },
  classic: { name: "นักชิมสายคลาสสิก", badge: "Classic Buddy", desc: "คุณชอบเมนูคลาสสิกที่คุ้นเคยและรสชาติกลมกล่อม เหมาะกับอาหารไทย อาหารจีน และอาหารเกาหลี", categories: ["thai", "chinese", "korean"], mood: "wow" },
};

const QUIZ_QUESTIONS = [
  {
    q: "ถ้าต้องเลือกจานแรกในมื้อนี้ คุณอยากได้อะไร?",
    options: [
      { text: "ต้มยำรสแซ่บ", sub: "เผ็ดจัดจ้าน", art: "spicy", scores: { spicy: 2, classic: 1 } },
      { text: "เค้กนุ่ม ๆ", sub: "หวานละมุน", art: "sweet", scores: { sweet: 2, cafe: 1 } },
      { text: "ปลาย่างสด ๆ", sub: "รสทะเล", art: "seaside", scores: { seaside: 2, cafe: 0 } },
      { text: "ข้าวหน้าไก่", sub: "คลาสสิก", art: "rice", scores: { classic: 2, spicy: 1 } },
    ],
  },
  {
    q: "บรรยากาศร้านแบบไหนที่คุณชอบที่สุด?",
    options: [
      { text: "ร้านริมทะเล", sub: "ลมเย็น ชิล ๆ", art: "seaside", scores: { seaside: 2, cafe: 1 } },
      { text: "คาเฟ่น่านั่ง", sub: "กาแฟหอม ๆ", art: "cafe", scores: { cafe: 2, sweet: 1 } },
      { text: "ร้านท้องถิ่นสุดคึกคัก", sub: "รสจัดจ้าน", art: "spicy", scores: { spicy: 2, classic: 1 } },
      { text: "ร้านอาหาร famiglia", sub: "อบอุ่นคลาสสิก", art: "rice", scores: { classic: 2, sweet: 1 } },
    ],
  },
  {
    q: "ของหวานหลังมื้ออาหารที่คุณอยากได้คือ?",
    options: [
      { text: "ขนมไทยหวานน้อย", sub: "หอมกะทิ", art: "sweet", scores: { sweet: 2, classic: 1 } },
      { text: "ชาเย็นหวานฉ่ำ", sub: "สดชื่น", art: "tea", scores: { cafe: 2, sweet: 1 } },
      { text: "ผลไม้สด", sub: "เบาสบาย", art: "leaf", scores: { seaside: 1, cafe: 1, classic: 1 } },
      { text: "ไม่เอาของหวาน", sub: "ขอเมนูเผ็ดต่อ", art: "spicy", scores: { spicy: 2, seaside: 1 } },
    ],
  },
  {
    q: "ถ้าไปเที่ยวจังหวัดใหม่ คุณจะเลือกกินอะไรก่อน?",
    options: [
      { text: "อาหารท้องถิ่นรสจัด", sub: "ตามรอยวัฒนธรรม", art: "spicy", scores: { spicy: 2, classic: 1 } },
      { text: "คาเฟ่บรรยากาศดี", sub: "ถ่ายรูปสวย", art: "cafe", scores: { cafe: 2, sweet: 1 } },
      { text: "ซีฟู้ดสด ๆ", sub: "ใกล้ทะเล", art: "seaside", scores: { seaside: 2, classic: 1 } },
      { text: "เมนูคลาสสิกอร่อยชัวร์", sub: "ไม่ผิดหวัง", art: "rice", scores: { classic: 2, sweet: 1 } },
    ],
  },
];

function mascotSVG(mood, cls) {
  const m = mood || "happy";
  const leaf =
    '<path d="M80 14c15 7 25 18 29 33-15 2-31-6-40-19 2-6 6-11 11-14z" fill="#16A36A" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M80 14c-2 9 1 18 8 25" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/>';
  const body =
    '<path d="M80 38c-28 0-50 21-50 52 0 36 22 60 50 60s50-24 50-60c0-31-22-52-50-52z" fill="#FFFFFF" stroke="#14532D" stroke-width="5"/>' +
    '<path d="M40 118h80v20H40z" fill="#16A36A"/>' +
    '<ellipse cx="34" cy="120" rx="12" ry="9" fill="#FFFFFF" stroke="#14532D" stroke-width="4"/>' +
    '<ellipse cx="126" cy="120" rx="12" ry="9" fill="#FFFFFF" stroke="#14532D" stroke-width="4"/>' +
    '<ellipse cx="66" cy="158" rx="15" ry="8" fill="#FFFFFF" stroke="#14532D" stroke-width="4"/>' +
    '<ellipse cx="94" cy="158" rx="15" ry="8" fill="#FFFFFF" stroke="#14532D" stroke-width="4"/>';
  const cheeks = '<ellipse cx="49" cy="99" rx="9" ry="6" fill="#FFB3B3" opacity="0.8"/><ellipse cx="111" cy="99" rx="9" ry="6" fill="#FFB3B3" opacity="0.8"/>';
  let eyes = '<circle cx="60" cy="84" r="6.5" fill="#14532D"/><circle cx="100" cy="84" r="6.5" fill="#14532D"/><circle cx="62" cy="82" r="2" fill="#FFFFFF"/><circle cx="102" cy="82" r="2" fill="#FFFFFF"/>';
  if (m === "star") eyes = '<path d="M60 76l3.5 7 7.5 1-5.5 5 1.5 7.5-7-4-7 4 1.5-7.5-5.5-5 7.5-1z" fill="#14532D"/><path d="M100 76l3.5 7 7.5 1-5.5 5 1.5 7.5-7-4-7 4 1.5-7.5-5.5-5 7.5-1z" fill="#14532D"/>';
  if (m === "wink") eyes = '<circle cx="60" cy="84" r="6.5" fill="#14532D"/><path d="M92 84q8-7 16 0" fill="none" stroke="#14532D" stroke-width="5" stroke-linecap="round"/>';
  if (m === "chef") eyes = '<circle cx="60" cy="84" r="6.5" fill="#14532D"/><circle cx="100" cy="84" r="6.5" fill="#14532D"/><circle cx="62" cy="82" r="2" fill="#FFFFFF"/><circle cx="102" cy="82" r="2" fill="#FFFFFF"/>';
  let mouth = '<path d="M68 101q12 13 24 0" fill="none" stroke="#14532D" stroke-width="5" stroke-linecap="round"/>';
  if (m === "wow") mouth = '<ellipse cx="80" cy="106" rx="9" ry="11" fill="#14532D"/><ellipse cx="80" cy="109" rx="5" ry="5" fill="#FF9B9B"/>';
  if (m === "star") mouth = '<path d="M66 101q14 17 28 0" fill="none" stroke="#14532D" stroke-width="5" stroke-linecap="round"/>';
  const hat = m === "chef" ? '<path d="M52 38c-8-16 6-30 20-22 4-14 24-14 28 0 14-8 28 6 20 22z" fill="#FFFFFF" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/><rect x="52" y="36" width="68" height="12" rx="6" fill="#FFFFFF" stroke="#14532D" stroke-width="4"/>' : "";
  return (
    '<svg class="mascot-svg ' + esc(cls || "") + '" viewBox="0 0 160 180" role="img" aria-label="Halal Buddy ตัวการ์ตูนประจำ HALAL MEAL FOOD">' +
    '<ellipse cx="80" cy="172" rx="46" ry="7" fill="#14532D" opacity="0.12"/>' +
    body + leaf + cheeks + eyes + mouth + hat + "</svg>"
  );
}

function specialIcon(kind) {
  const icons = {
    journey: '<path d="M12 5h9a3 3 0 0 1 3 3v13H12a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm12 0h9a3 3 0 0 1 3 3v13h-9a3 3 0 0 0-3-3V8a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15 10h6M15 14h6M27 10h6M27 14h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    passport: '<rect x="6" y="4" width="24" height="28" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="18" cy="14" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M11 24h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    quiz: '<circle cx="18" cy="18" r="13" fill="none" stroke="currentColor" stroke-width="2"/><path d="M14 14a4 4 0 1 1 6 3.5c-1.5.8-2 1.5-2 3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="25" r="1.5" fill="currentColor"/>',
    surprise: '<rect x="5" y="5" width="26" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="2" fill="currentColor"/><circle cx="24" cy="12" r="2" fill="currentColor"/><circle cx="18" cy="18" r="2" fill="currentColor"/><circle cx="12" cy="24" r="2" fill="currentColor"/><circle cx="24" cy="24" r="2" fill="currentColor"/>',
    missions: '<path d="M10 6h16v8a8 8 0 0 1-16 0z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9H6a4 4 0 0 0 4 5M26 9h4a4 4 0 0 1-4 5M18 22v5M12 30h12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    map: '<path d="M6 9l8-4 8 4 8-4v22l-8 4-8-4-8 4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M14 5v22M22 9v22" stroke="currentColor" stroke-width="2"/>',
  };
  return '<svg viewBox="0 0 36 36" aria-hidden="true">' + (icons[kind] || icons.surprise) + "</svg>";
}

function quizIllustration(kind) {
  const arts = {
    spicy: '<svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="54" r="31" fill="#FFF1E6" stroke="#14532D" stroke-width="4"/><path d="M25 54h50c0 16-11 26-25 26S25 70 25 54z" fill="#EF4444" stroke="#14532D" stroke-width="4"/><path d="M37 40c4-7 10-7 13 0M52 36c3-5 8-5 11 0" fill="none" stroke="#16A36A" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="64" r="4" fill="#fff"/><circle cx="58" cy="62" r="4" fill="#fff"/></svg>',
    sweet: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M27 46h46l-5 34H32z" fill="#FDE68A" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/><path d="M28 46c0-10 9-15 22-15s22 5 22 15" fill="#FFB6C1" stroke="#14532D" stroke-width="4"/><circle cx="50" cy="22" r="7" fill="#EF4444" stroke="#14532D" stroke-width="3"/><circle cx="42" cy="61" r="3" fill="#14532D"/><circle cx="58" cy="61" r="3" fill="#14532D"/><path d="M44 69q6 7 12 0" fill="none" stroke="#14532D" stroke-width="3.5" stroke-linecap="round"/></svg>',
    seaside: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M12 68q10-10 20 0t20 0 20 0 16 0" fill="none" stroke="#38BDF8" stroke-width="5" stroke-linecap="round"/><path d="M28 58c3-20 22-30 44-22-8 4-14 10-18 18 9-2 16 1 22 7-18 8-38 6-48-3z" fill="#93C5FD" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/><circle cx="66" cy="38" r="3.5" fill="#14532D"/><path d="M70 43q5 3 7 8" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/></svg>',
    cafe: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M24 38h44v22a18 18 0 0 1-18 18h-8a18 18 0 0 1-18-18z" fill="#FFF8E8" stroke="#14532D" stroke-width="4"/><path d="M68 44h6a9 9 0 0 1 0 18h-6" fill="none" stroke="#14532D" stroke-width="4"/><path d="M38 28q-5-8 0-14M50 28q-5-8 0-14" fill="none" stroke="#16A36A" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="57" r="3" fill="#14532D"/><circle cx="54" cy="57" r="3" fill="#14532D"/><path d="M42 65q6 6 12 0" fill="none" stroke="#14532D" stroke-width="3" stroke-linecap="round"/></svg>',
    rice: '<svg viewBox="0 0 100 100" aria-hidden="true"><ellipse cx="50" cy="58" rx="34" ry="22" fill="#FFF8E8" stroke="#14532D" stroke-width="4"/><path d="M28 52c4-10 18-14 30-9 8 3 14 8 16 14-15 4-32 3-46-5z" fill="#FDE68A" stroke="#14532D" stroke-width="4"/><circle cx="44" cy="46" r="5" fill="#FCA5A5" stroke="#14532D" stroke-width="3"/><path d="M20 74h60" stroke="#14532D" stroke-width="4" stroke-linecap="round"/></svg>',
    leaf: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M78 22C48 22 26 40 24 74c32 2 52-18 54-52z" fill="#86EFAC" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/><path d="M24 76c14-20 30-34 48-44M38 58l2 14M50 46l2 12" fill="none" stroke="#14532D" stroke-width="3.5" stroke-linecap="round"/></svg>',
    tea: '<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M32 30h36l-5 44H37z" fill="#FFF1D6" stroke="#14532D" stroke-width="4" stroke-linejoin="round"/><path d="M32 30h36M50 30V16M50 16l12-4" fill="none" stroke="#14532D" stroke-width="4" stroke-linecap="round"/><circle cx="43" cy="78" r="5" fill="#14532D"/><circle cx="53" cy="84" r="4" fill="#14532D"/><circle cx="60" cy="76" r="4" fill="#14532D"/><circle cx="46" cy="52" r="3" fill="#14532D"/><circle cx="55" cy="52" r="3" fill="#14532D"/></svg>',
  };
  return arts[kind] || arts.spicy;
}

function registerResultCard(data) {
  resultCardSeq += 1;
  const key = "rc" + resultCardSeq;
  RESULT_CARDS[key] = data;
  return key;
}

function cartoonResultHTML(data) {
  const key = registerResultCard(data);
  const date = data.date || fmtDate(new Date().toISOString());
  const details = Array.isArray(data.details) ? data.details.join(" • ") : data.details || "";
  const badges = (data.badges || []).length
    ? '<div class="badge-collection" style="margin-top:0.55rem">' + (data.badges || []).map((b) => '<span class="badge-pill"><span class="mission-coin">' + esc(String(b.badge_name || b).slice(0, 2)) + "</span>" + esc(b.badge_name || b) + "</span>").join("") + "</div>"
    : "";
  return (
    '<div class="result-card-cartoon" data-result-card="' + key + '">' +
    '<div class="rc-top">' + mascotSVG(data.mood || "happy", "small mascot-bounce") +
    '<div><span class="rc-activity">' + esc(data.activity || "HALAL MEAL FOOD") + "</span>" +
    "<h3>" + esc(data.title || "") + "</h3>" +
    '<p class="rc-result">' + esc(data.result || "") + "</p>" +
    (details ? '<p class="rc-details">' + esc(details) + "</p>" : "") +
    '<p class="rc-date">' + esc(date) + "</p></div></div>" + badges +
    (data.image ? '<div class="rc-photo"><img src="' + esc(data.image) + '" alt="ภาพประกอบกิจกรรม"></div>' : "") +
    '<div class="rc-actions"><button type="button" class="btn btn-primary btn-sm" data-save-card="' + key + '">บันทึกภาพ</button><button type="button" class="btn btn-outline btn-sm" data-share-card="' + key + '">แชร์</button></div>' +
    '<p class="rc-footer">HALAL MEAL FOOD • Discover Halal Food Across Thailand</p></div>'
  );
}

function drawRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawMascotCanvas(ctx, x, y, s, mood) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.fillStyle = "rgba(20,83,45,0.12)";
  ctx.beginPath();
  ctx.ellipse(80, 172, 46, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.strokeStyle = "#14532D";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(80, 38);
  ctx.bezierCurveTo(51, 38, 30, 59, 30, 90);
  ctx.bezierCurveTo(30, 126, 52, 150, 80, 150);
  ctx.bezierCurveTo(108, 150, 130, 126, 130, 90);
  ctx.bezierCurveTo(130, 59, 109, 38, 80, 38);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#16A36A";
  ctx.fillRect(40, 118, 80, 20);
  ctx.beginPath();
  ctx.ellipse(34, 120, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(126, 120, 12, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#16A36A";
  ctx.beginPath();
  ctx.moveTo(80, 14);
  ctx.bezierCurveTo(95, 21, 105, 32, 109, 47);
  ctx.bezierCurveTo(94, 49, 78, 41, 69, 28);
  ctx.bezierCurveTo(71, 22, 75, 17, 80, 14);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#FFB3B3";
  ctx.beginPath();
  ctx.ellipse(49, 99, 9, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(111, 99, 9, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#14532D";
  if (mood === "wink") {
    ctx.beginPath();
    ctx.arc(60, 84, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(92, 84);
    ctx.quadraticCurveTo(100, 77, 108, 84);
    ctx.strokeStyle = "#14532D";
    ctx.lineWidth = 5;
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(60, 84, 6.5, 0, Math.PI * 2);
    ctx.arc(100, 84, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath();
    ctx.arc(62, 82, 2, 0, Math.PI * 2);
    ctx.arc(102, 82, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = "#14532D";
  ctx.lineWidth = 5;
  if (mood === "wow") {
    ctx.fillStyle = "#14532D";
    ctx.beginPath();
    ctx.ellipse(80, 106, 9, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#FF9B9B";
    ctx.beginPath();
    ctx.ellipse(80, 109, 5, 5, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.beginPath();
    ctx.moveTo(68, 101);
    ctx.quadraticCurveTo(80, 114, 92, 101);
    ctx.stroke();
  }
  ctx.restore();
}

function loadCanvasImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("โหลดภาพไม่สำเร็จ"));
    img.src = src;
  });
}

function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
  const words = String(text || "").split(/\s+/);
  const lines = [];
  let line = "";
  const pushLine = () => {
    if (line) lines.push(line);
    line = "";
  };
  words.forEach((word) => {
    const test = line ? line + " " + word : word;
    if (ctx.measureText(test).width <= maxWidth) {
      line = test;
    } else {
      if (line) pushLine();
      if (ctx.measureText(word).width <= maxWidth) {
        line = word;
      } else {
        let chunk = "";
        for (const ch of word) {
          if (ctx.measureText(chunk + ch).width > maxWidth) {
            lines.push(chunk);
            chunk = ch;
          } else chunk += ch;
        }
        line = chunk;
      }
    }
  });
  pushLine();
  const out = lines.slice(0, maxLines || 4);
  if (lines.length > out.length) out[out.length - 1] = out[out.length - 1].slice(0, -1) + "…";
  out.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
  return y + out.length * lineHeight;
}

async function buildResultCardCanvas(data) {
  const canvas = document.createElement("canvas");
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#FFF8E8";
  ctx.fillRect(0, 0, 900, 1200);
  ctx.fillStyle = "rgba(22,163,106,0.10)";
  ctx.beginPath();
  ctx.arc(810, 120, 140, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(110, 1090, 150, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#14532D";
  ctx.lineWidth = 8;
  drawRoundRect(ctx, 28, 28, 844, 1144, 42);
  ctx.stroke();
  drawMascotCanvas(ctx, 70, 62, 1.55, data.mood || "happy");
  ctx.fillStyle = "#14532D";
  drawRoundRect(ctx, 350, 110, 470, 54, 27);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  ctx.font = "bold 26px Anuphan, Sarabun, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(String(data.activity || "HALAL MEAL FOOD").slice(0, 34), 585, 147);
  ctx.textAlign = "left";
  ctx.fillStyle = "#14532D";
  ctx.font = "bold 44px Anuphan, Sarabun, sans-serif";
  let y = wrapCanvasText(ctx, data.title || "", 350, 225, 470, 54, 2);
  ctx.fillStyle = "#0F7A4E";
  ctx.font = "bold 34px Anuphan, Sarabun, sans-serif";
  y = wrapCanvasText(ctx, data.result || "", 72, Math.max(380, y + 40), 756, 46, 3);
  ctx.fillStyle = "#1F2937";
  ctx.font = "500 27px Anuphan, Sarabun, sans-serif";
  const details = Array.isArray(data.details) ? data.details.join(" • ") : data.details || "";
  y = wrapCanvasText(ctx, details, 72, y + 20, 756, 40, 5);
  if (data.image) {
    try {
      const img = await loadCanvasImage(data.image);
      const maxW = 756;
      const maxH = 300;
      const ratio = Math.min(maxW / img.width, maxH / img.height);
      const w = img.width * ratio;
      const h = img.height * ratio;
      const ix = 72 + (maxW - w) / 2;
      const iy = Math.min(900, y + 35);
      ctx.save();
      drawRoundRect(ctx, ix, iy, w, h, 22);
      ctx.clip();
      ctx.drawImage(img, ix, iy, w, h);
      ctx.restore();
      ctx.strokeStyle = "#FFFFFF";
      ctx.lineWidth = 6;
      drawRoundRect(ctx, ix, iy, w, h, 22);
      ctx.stroke();
    } catch {}
  }
  ctx.fillStyle = "#6B7280";
  ctx.font = "500 24px Anuphan, Sarabun, sans-serif";
  ctx.fillText(data.date || fmtDate(new Date().toISOString()), 72, 1118);
  ctx.fillStyle = "#14532D";
  ctx.font = "bold 24px Anuphan, Sarabun, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("HALAL MEAL FOOD", 828, 1118);
  ctx.textAlign = "left";
  return canvas;
}

async function saveResultCard(key) {
  const data = RESULT_CARDS[key];
  if (!data) return;
  try {
    const canvas = await buildResultCardCanvas(data);
    await new Promise((resolve) => canvas.toBlob((blob) => {
      if (!blob) {
        toast("บันทึกภาพไม่สำเร็จ");
        resolve();
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "halal-meal-food-card.png";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1200);
      toast("บันทึกภาพการ์ดแล้ว");
      resolve();
    }, "image/png"));
  } catch (e) {
    toast(e.message || "บันทึกภาพไม่สำเร็จ");
  }
}

async function shareResultCard(key) {
  const data = RESULT_CARDS[key];
  if (!data) return;
  try {
    const canvas = await buildResultCardCanvas(data);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    if (blob && navigator.canShare && typeof File === "function") {
      const file = new File([blob], "halal-meal-food-card.png", { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: data.activity || "HALAL MEAL FOOD", text: (data.title || "") + " — " + (data.result || "") });
        return;
      }
    }
    if (navigator.share) {
      await navigator.share({ title: data.activity || "HALAL MEAL FOOD", text: (data.title || "") + " — " + (data.result || "") + " • HALAL MEAL FOOD", url: location.href });
      return;
    }
    await saveResultCard(key);
  } catch (e) {
    if (e && e.name === "AbortError") return;
    toast("แชร์ไม่สำเร็จ กรุณาบันทึกภาพและส่งต่อเอง");
  }
}

function renderTileMap(container, markers, opts = {}) {
  if (!container) return null;
  const Z_MIN = 4;
  const Z_MAX = 18;
  const state = {
    z: opts.zoom || (markers.length === 1 ? 13 : 6),
    center: {
      lat: opts.lat !== undefined ? opts.lat : markers.length === 1 ? markers[0].lat : 13.75,
      lng: opts.lng !== undefined ? opts.lng : markers.length === 1 ? markers[0].lng : 100.5,
    },
    markers: markers.filter((m) => typeof m.lat === "number" && typeof m.lng === "number"),
    activeId: null,
    user: opts.user && typeof opts.user.lat === "number" && typeof opts.user.lng === "number" ? opts.user : null,
  };

  container.innerHTML =
    '<div class="tile-layer"></div><div class="marker-layer"></div>' +
    '<div class="map-controls"><button type="button" data-map-zoom="in" aria-label="ซูมเข้า">+</button><button type="button" data-map-zoom="out" aria-label="ซูมออก">−</button></div>' +
    '<div class="map-attribution">© OpenStreetMap contributors</div>';

  const layer = container.querySelector(".tile-layer");
  const markerLayer = container.querySelector(".marker-layer");

  function project(lat, lng) {
    const size = 256 * Math.pow(2, state.z);
    const clamped = Math.max(-85.0511, Math.min(85.0511, lat));
    const x = ((lng + 180) / 360) * size;
    const rad = (clamped * Math.PI) / 180;
    const y = ((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * size;
    return { x: x, y: y, size: size };
  }

  function unproject(x, y) {
    const size = 256 * Math.pow(2, state.z);
    const lng = (x / size) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * y) / size;
    const lat = (Math.atan(Math.sinh(n)) * 180) / Math.PI;
    return { lat: lat, lng: lng };
  }

  function draw() {
    const w = container.clientWidth || 600;
    const h = container.clientHeight || 480;
    const c = project(state.center.lat, state.center.lng);
    const left = c.x - w / 2;
    const top = c.y - h / 2;
    const maxTile = Math.pow(2, state.z) - 1;
    const tx0 = Math.max(0, Math.floor(left / 256));
    const tx1 = Math.min(maxTile, Math.floor((left + w) / 256));
    const ty0 = Math.max(0, Math.floor(top / 256));
    const ty1 = Math.min(maxTile, Math.floor((top + h) / 256));
    const tiles = [];
    for (let tx = tx0; tx <= tx1; tx++) {
      for (let ty = ty0; ty <= ty1; ty++) {
        tiles.push('<img src="https://tile.openstreetmap.org/' + state.z + "/" + tx + "/" + ty + '.png" alt="" draggable="false" style="left:' + (tx * 256 - left) + "px;top:" + (ty * 256 - top) + 'px">');
      }
    }
    layer.innerHTML = tiles.join("");
    const userHtml = state.user
      ? (() => {
          const p = project(state.user.lat, state.user.lng);
          const ux = p.x - left;
          const uy = p.y - top;
          if (ux < -20 || ux > w + 20 || uy < -20 || uy > h + 20) return "";
          return '<div class="map-user-dot" style="left:' + ux + "px;top:" + uy + 'px" title="ตำแหน่งของคุณ" aria-label="ตำแหน่งของคุณ"></div>';
        })()
      : "";
    markerLayer.innerHTML = state.markers
      .map((m) => {
        const p = project(m.lat, m.lng);
        const x = p.x - left;
        const y = p.y - top;
        if (x < -40 || x > w + 40 || y < -50 || y > h + 40) return "";
        return (
          '<button type="button" class="map-marker' + (state.activeId === m.id ? " active" : "") + '" data-marker="' + m.id + '" style="left:' + x + "px;top:" + y + 'px" aria-label="ตำแหน่งร้าน ' + esc(m.name) + '" title="' + esc(m.name) + '">' +
          '<svg viewBox="0 0 26 34" aria-hidden="true"><path d="M13 1C6.9 1 2 5.9 2 12c0 8 11 21 11 21s11-13 11-21c0-6.1-4.9-11-11-11z" fill="#16A36A" stroke="#14532D" stroke-width="2"/><circle cx="13" cy="12" r="4" fill="#FFFFFF"/></svg></button>'
        );
      })
      .join("") + userHtml;
  }

  function setCenter(lat, lng, zoom) {
    if (typeof lat === "number" && typeof lng === "number") state.center = { lat: lat, lng: lng };
    if (zoom) state.z = Math.max(Z_MIN, Math.min(Z_MAX, zoom));
    draw();
  }

  function selectMarker(id) {
    state.activeId = id;
    draw();
    if (opts.onSelect) opts.onSelect(id);
  }

  container.addEventListener("click", (e) => {
    const zoomBtn = e.target.closest("[data-map-zoom]");
    if (zoomBtn) {
      state.z = Math.max(Z_MIN, Math.min(Z_MAX, state.z + (zoomBtn.dataset.mapZoom === "in" ? 1 : -1)));
      draw();
      return;
    }
    const marker = e.target.closest("[data-marker]");
    if (marker) {
      e.stopPropagation();
      selectMarker(Number(marker.dataset.marker));
    }
  });

  container.addEventListener("wheel", (e) => {
    e.preventDefault();
    state.z = Math.max(Z_MIN, Math.min(Z_MAX, state.z + (e.deltaY < 0 ? 1 : -1)));
    draw();
  }, { passive: false });

  let drag = null;
  container.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button")) return;
    drag = { x: e.clientX, y: e.clientY, center: project(state.center.lat, state.center.lng) };
    container.classList.add("dragging");
    container.setPointerCapture(e.pointerId);
  });
  container.addEventListener("pointermove", (e) => {
    if (!drag) return;
    const next = unproject(drag.center.x - (e.clientX - drag.x), drag.center.y - (e.clientY - drag.y));
    state.center = { lat: Math.max(-85, Math.min(85, next.lat)), lng: Math.max(-180, Math.min(180, next.lng)) };
    draw();
  });
  const endDrag = (e) => {
    if (!drag) return;
    drag = null;
    container.classList.remove("dragging");
    if (e && e.pointerId !== undefined && container.hasPointerCapture && container.hasPointerCapture(e.pointerId)) container.releasePointerCapture(e.pointerId);
  };
  container.addEventListener("pointerup", endDrag);
  container.addEventListener("pointercancel", endDrag);

  const ro = new ResizeObserver(() => {
    if (!container.isConnected) {
      ro.disconnect();
      return;
    }
    draw();
  });
  ro.observe(container);
  draw();
  return { setCenter: setCenter, select: selectMarker, redraw: draw, setUser: (u) => { state.user = u && typeof u.lat === "number" && typeof u.lng === "number" ? u : null; draw(); }, state: state };
}

async function renderHome() {
  const el = setPage("home");
  el.innerHTML = loadingHTML("กำลังโหลดหน้าแรก...");
  try {
    const meta = await ensureMeta(true);
    const [featured, recent] = await Promise.all([
      api("/api/restaurants?sort=rating&limit=6&with_menus=1"),
      api("/api/restaurants?sort=newest&limit=6&with_menus=1"),
    ]);
    const stats = meta.stats || { restaurants: 0, certified: 0, provinces: 77 };
    const cats = (meta.categories || [])
      .map((c) => '<a class="category-card" href="#/category/' + encodeURIComponent(c.slug) + '"><span class="category-icon">' + esc(c.name.charAt(0)) + "</span><strong>" + esc(c.name) + "</strong><small>" + c.count + " ร้านในระบบ</small></a>")
      .join("");
    const provinces = (meta.provinces || [])
      .map((p) => '<button type="button" class="province-btn" data-province="' + esc(p.name_th) + '">' + esc(p.name_th) + "<span>" + p.count + "</span></button>")
      .join("");
    const featuredHtml = featured.items.length
      ? '<div class="rest-grid">' + featured.items.map(restaurantCardHTML).join("") + "</div>"
      : emptyHTML("ยังไม่มีร้านอาหารที่เผยแพร่", "เมื่อมีร้านอาหารผ่านการตรวจสอบและอนุมัติ จะแสดงรายการแนะนำที่นี่", '<a class="btn btn-primary" href="#/add">เพิ่มร้านอาหาร</a>');
    const recentHtml = recent.items.length
      ? '<div class="rest-grid">' + recent.items.map(restaurantCardHTML).join("") + "</div>"
      : emptyHTML("ยังไม่มีร้านอาหารที่เพิ่มเข้าสู่ระบบ", "ยังไม่มีข้อมูลร้านอาหารที่เพิ่มเข้าสู่ระบบ", '<a class="btn btn-primary" href="#/add">เสนอเพิ่มร้านอาหาร</a>');
    const specialHtml =
      '<section class="home-special"><div class="home-special-head">' + mascotSVG("happy", "tiny mascot-bounce") +
      '<div><h2>ฟีเจอร์พิเศษ HALAL MEAL FOOD</h2><p>สะสมประสบการณ์อาหาร พาสปอร์ต ภารกิจ และสุ่มร้านอร่อยกับ Halal Buddy</p></div></div>' +
      '<div class="feature-row">' +
      '<a class="special-link" href="#/journey"><span class="special-dot">' + specialIcon("journey") + "</span>My Food Journey</a>" +
      '<a class="special-link" href="#/passport"><span class="special-dot">' + specialIcon("passport") + "</span>Food Passport</a>" +
      '<a class="special-link" href="#/quiz"><span class="special-dot">' + specialIcon("quiz") + "</span>Personality Quiz</a>" +
      '<a class="special-link" href="#/surprise"><span class="special-dot">' + specialIcon("surprise") + "</span>Surprise Me</a>" +
      '<a class="special-link" href="#/missions"><span class="special-dot">' + specialIcon("missions") + "</span>Explorer Missions</a>" +
      "</div></section>";

    el.innerHTML =
      '<section class="hero"><div>' +
      '<span class="hero-badge">Discover Halal Food Across Thailand</span>' +
      "<h1>ค้นพบร้านอาหารฮาลาลทั่วประเทศไทย</h1>" +
      '<p class="hero-desc">ค้นหาร้านอาหารฮาลาลใกล้คุณ หรือสำรวจร้านอาหารในจังหวัดต่าง ๆ ทั่วประเทศไทยได้ง่าย ๆ ในที่เดียว</p>' +
      '<form id="hero-search-form" class="hero-search"><input id="hero-search-input" type="search" placeholder="ค้นหาร้านอาหาร เมนูอาหาร หรือจังหวัด…" aria-label="ค้นหาร้านอาหาร เมนูอาหาร หรือจังหวัด" autocomplete="off"><button class="btn btn-primary" type="submit">ค้นหา</button></form>' +
      '<div class="hero-actions"><a class="btn btn-primary" href="#/explore">ค้นหาร้านอาหาร</a><a class="btn btn-outline" href="#/near">ค้นหาร้านใกล้ฉัน</a><a class="btn btn-outline" href="#/map">สำรวจแผนที่</a></div>' +
      "</div>" +
      '<div class="hero-visual">' +
      '<div class="hero-map-card"><div><strong>แพลตฟอร์มค้นหาร้านอาหารฮาลาล</strong><p>ค้นหาด้วยชื่อร้าน เมนู หรือพื้นที่ ครอบคลุม 77 จังหวัด พร้อมแสดงสถานะข้อมูลฮาลาลอย่างโปร่งใส</p></div><a class="btn btn-primary" href="#/add">เพิ่มร้านอาหาร</a></div>' +
      '<div class="hero-stats"><div class="stat-tile"><strong>' + stats.restaurants + '</strong><span>ร้านที่เผยแพร่</span></div><div class="stat-tile"><strong>' + stats.certified + '</strong><span>ร้าน Certified</span></div><div class="stat-tile"><strong>' + stats.provinces + '</strong><span>จังหวัดทั่วไทย</span></div></div>' +
      "</div></section>" +
      '<div class="section-head"><h2>หมวดหมู่อาหารยอดนิยม</h2><a href="#/categories">ดูทั้งหมด</a></div>' +
      '<div class="category-grid">' + cats + "</div>" +
      '<div class="section-head"><h2>ร้านอาหารแนะนำ</h2><a href="#/explore?sort=rating">ดูทั้งหมด</a></div>' + featuredHtml +
      '<div class="section-head"><h2>สำรวจตามจังหวัด</h2></div>' +
      '<div class="province-collapse"><button type="button" class="btn btn-primary" id="province-toggle" aria-expanded="false">สำรวจทุกจังหวัด (' + (meta.provinces || []).length + ' จังหวัด)</button>' +
      '<div id="province-panel" hidden style="margin-top:0.8rem"><div class="province-search"><input id="province-filter" type="search" placeholder="ค้นหาจังหวัด..." aria-label="ค้นหาจังหวัด"></div>' +
      '<div class="province-grid" id="province-grid">' + provinces + "</div></div></div>" +
      '<div class="section-head"><h2>เพิ่มเข้าสู่ระบบล่าสุด</h2><a href="#/explore?sort=newest">ดูทั้งหมด</a></div>' + recentHtml +
      specialHtml;

    byId("hero-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const q = byId("hero-search-input").value.trim();
      location.hash = "#/explore" + (q ? "?search=" + encodeURIComponent(q) : "");
    });
    byId("province-toggle").addEventListener("click", () => {
      const panel = byId("province-panel");
      const btn = byId("province-toggle");
      const open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "ซ่อนรายชื่อจังหวัด" : "สำรวจทุกจังหวัด (" + (meta.provinces || []).length + " จังหวัด)";
      if (open) byId("province-filter").focus();
    });
    byId("province-filter").addEventListener("input", (e) => {
      const t = e.target.value.trim().toLowerCase();
      el.querySelectorAll(".province-btn").forEach((btn) => {
        btn.hidden = !!t && !btn.dataset.province.toLowerCase().includes(t);
      });
    });
    byId("province-grid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-province]");
      if (btn) location.hash = "#/province/" + encodeURIComponent(btn.dataset.province);
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "home-retry");
    byId("home-retry").addEventListener("click", renderHome);
  }
}

async function renderExplore(rawQuery) {
  const el = setPage("explore");
  el.innerHTML = loadingHTML("กำลังโหลดหน้าค้นหาร้าน...");
  try {
    const meta = await ensureMeta();
    const q = rawQuery || new URLSearchParams();
    const state = {
      search: q.get("search") || "",
      province: q.get("province") || "",
      district: q.get("district") || "",
      subdistrict: q.get("subdistrict") || "",
      category: q.get("category") || "",
      price: q.get("price") || "",
      rating: q.get("rating") || "",
      halal: q.get("halal") || "",
      open: q.get("open") || "",
      sort: q.get("sort") || (q.get("lat") ? "distance" : "relevance"),
      page: Math.max(1, Number(q.get("page") || 1)),
      lat: q.get("lat") !== null && q.get("lat") !== "" ? Number(q.get("lat")) : null,
      lng: q.get("lng") !== null && q.get("lng") !== "" ? Number(q.get("lng")) : null,
      radius: q.get("radius") || "",
    };
    if (q.get("nearby") === "1" && (state.lat === null || state.lng === null)) {
      try {
        const c = await getPosition();
        state.lat = c.lat;
        state.lng = c.lng;
        state.sort = "distance";
        state.radius = state.radius || "25";
      } catch (err) {
        toast(err.message);
      }
    }

    el.innerHTML =
      '<div class="page-head"><div><h1>ค้นหาร้านอาหารฮาลาล</h1><p class="page-sub">ค้นหาด้วยชื่อร้าน เมนูอาหาร ประเภทอาหาร หรือเลือกพื้นที่จังหวัด อำเภอ ตำบล</p></div></div>' +
      '<div class="filters-card">' +
      '<div class="search-row"><input id="ex-search" type="search" placeholder="ค้นหาชื่อร้าน ประเภทอาหาร ชื่อเมนู เช่น ข้าวมันไก่ ข้าวหมกไก่ โรตี ต้มยำ หรือจังหวัด..." aria-label="คำค้นหา" value="' + esc(state.search) + '"><button type="button" class="btn btn-primary" id="ex-search-btn">ค้นหา</button></div>' +
      '<div class="feeling-grid" style="margin-bottom:0.7rem">' +
      ["ข้าวมันไก่", "ข้าวหมกไก่", "โรตี", "ต้มยำ", "ส้มตำ", "กาแฟ"].map((w) => '<button type="button" class="feeling-chip" data-ex-suggest="' + esc(w) + '">' + esc(w) + "</button>").join("") +
      "</div>" +
      '<div class="filter-grid">' +
      '<label><span>จังหวัด</span><select id="ex-province">' + provinceOptions(state.province, "ทุกจังหวัด") + "</select></label>" +
      '<label><span>อำเภอ/เขต</span><select id="ex-district"><option value="">ทุกอำเภอ/เขต</option></select></label>' +
      '<label><span>ตำบล/แขวง</span><select id="ex-subdistrict"><option value="">ทุกตำบล/แขวง</option></select></label>' +
      '<label><span>ประเภทอาหาร</span><select id="ex-category"><option value="">ทุกประเภท</option>' + (meta.categories || []).map((c) => '<option value="' + esc(c.slug) + '"' + (state.category === c.slug ? " selected" : "") + ">" + esc(c.name) + "</option>").join("") + "</select></label>" +
      '<label><span>ช่วงราคา</span><select id="ex-price"><option value="">ทุกช่วงราคา</option><option value="low"' + (state.price === "low" ? " selected" : "") + '>ต่ำกว่า 100 บาท</option><option value="mid"' + (state.price === "mid" ? " selected" : "") + '>100 - 300 บาท</option><option value="high"' + (state.price === "high" ? " selected" : "") + '>มากกว่า 300 บาท</option></select></label>' +
      '<label><span>คะแนนรีวิว</span><select id="ex-rating"><option value="">ทุกคะแนน</option><option value="4"' + (state.rating === "4" ? " selected" : "") + '>4 ดาวขึ้นไป</option><option value="3"' + (state.rating === "3" ? " selected" : "") + '>3 ดาวขึ้นไป</option></select></label>' +
      '<label><span>สถานะฮาลาล</span><select id="ex-halal"><option value="">ทุกสถานะ</option><option value="verified"' + (state.halal === "verified" ? " selected" : "") + '>ได้รับการรับรอง (Certified)</option><option value="pending"' + (state.halal === "pending" ? " selected" : "") + '>อยู่ระหว่างการตรวจสอบ</option><option value="unverified"' + (state.halal === "unverified" ? " selected" : "") + ">ยังไม่มีข้อมูลยืนยัน</option></select></label>" +
      '<label><span>สถานะเปิดให้บริการ</span><select id="ex-open"><option value="">ทุกสถานะ</option><option value="open"' + (state.open === "open" ? " selected" : "") + ">เปิดให้บริการ</option></select></label>" +
      '<label><span>เรียงตาม</span><select id="ex-sort"><option value="relevance"' + (state.sort === "relevance" ? " selected" : "") + '>เกี่ยวข้องกับคำค้นหา</option><option value="distance"' + (state.sort === "distance" ? " selected" : "") + '>ใกล้ที่สุด</option><option value="rating"' + (state.sort === "rating" ? " selected" : "") + '>คะแนนรีวิวสูงสุด</option><option value="newest"' + (state.sort === "newest" ? " selected" : "") + '>เพิ่มล่าสุด</option><option value="price_asc"' + (state.sort === "price_asc" ? " selected" : "") + '>ราคาต่ำไปสูง</option><option value="price_desc"' + (state.sort === "price_desc" ? " selected" : "") + ">ราคาสูงไปต่ำ</option></select></label>" +
      '<label><span>รัศมีค้นหา (กม.)</span><select id="ex-radius"><option value="">ไม่กำหนด</option><option value="5"' + (state.radius === "5" ? " selected" : "") + '>5 กม.</option><option value="10"' + (state.radius === "10" ? " selected" : "") + '>10 กม.</option><option value="25"' + (state.radius === "25" ? " selected" : "") + '>25 กม.</option><option value="50"' + (state.radius === "50" ? " selected" : "") + '>50 กม.</option><option value="100"' + (state.radius === "100" ? " selected" : "") + ">100 กม.</option></select></label>" +
      "</div>" +
      '<div class="filter-actions"><button type="button" class="btn btn-primary btn-sm" id="ex-apply">ใช้ตัวกรอง</button><button type="button" class="btn btn-outline btn-sm" id="ex-nearby">ค้นหาร้านใกล้ฉัน</button><button type="button" class="btn btn-ghost btn-sm" id="ex-reset">ล้างตัวกรอง</button><span class="help-text" id="ex-geo-note"></span></div>' +
      "</div>" +
      '<div id="ex-results"></div>';

    const resultsEl = byId("ex-results");

    async function loadAreas() {
      const prov = byId("ex-province").value;
      const distSel = byId("ex-district");
      const subSel = byId("ex-subdistrict");
      subSel.innerHTML = '<option value="">ทุกตำบล/แขวง</option>';
      if (!prov) {
        distSel.innerHTML = '<option value="">ทุกอำเภอ/เขต</option>';
        return;
      }
      try {
        const data = await api("/api/areas?province=" + encodeURIComponent(prov));
        distSel.innerHTML = '<option value="">ทุกอำเภอ/เขต</option>' + (data.districts || []).map((d) => '<option value="' + esc(d) + '"' + (d === state.district ? " selected" : "") + ">" + esc(d) + "</option>").join("");
        if (state.district && !(data.districts || []).includes(state.district)) {
          state.district = "";
          distSel.value = "";
        }
        if (distSel.value) await loadSubs();
      } catch {}
    }

    async function loadSubs() {
      const prov = byId("ex-province").value;
      const dist = byId("ex-district").value;
      const subSel = byId("ex-subdistrict");
      if (!prov || !dist) {
        subSel.innerHTML = '<option value="">ทุกตำบล/แขวง</option>';
        return;
      }
      try {
        const data = await api("/api/areas?province=" + encodeURIComponent(prov) + "&district=" + encodeURIComponent(dist));
        subSel.innerHTML = '<option value="">ทุกตำบล/แขวง</option>' + (data.subdistricts || []).map((s) => '<option value="' + esc(s) + '"' + (s === state.subdistrict ? " selected" : "") + ">" + esc(s) + "</option>").join("");
        if (state.subdistrict && !(data.subdistricts || []).includes(state.subdistrict)) {
          state.subdistrict = "";
          subSel.value = "";
        }
      } catch {}
    }

    function readFilters() {
      state.search = byId("ex-search").value.trim();
      state.province = byId("ex-province").value;
      state.district = byId("ex-district").value;
      state.subdistrict = byId("ex-subdistrict").value;
      state.category = byId("ex-category").value;
      state.price = byId("ex-price").value;
      state.rating = byId("ex-rating").value;
      state.halal = byId("ex-halal").value;
      state.open = byId("ex-open").value;
      state.sort = byId("ex-sort").value;
      state.radius = byId("ex-radius").value;
      state.page = 1;
    }

    async function loadResults() {
      resultsEl.innerHTML = loadingHTML("กำลังค้นหาร้านอาหาร...");
      const params = new URLSearchParams();
      if (state.search) params.set("search", state.search);
      if (state.province) params.set("province", state.province);
      if (state.district) params.set("district", state.district);
      if (state.subdistrict) params.set("subdistrict", state.subdistrict);
      if (state.category) params.set("category", state.category);
      if (state.price) params.set("price", state.price);
      if (state.rating) params.set("rating", state.rating);
      if (state.halal) params.set("halal", state.halal);
      if (state.open) params.set("open", state.open);
      params.set("sort", state.sort);
      params.set("page", state.page);
      params.set("limit", "9");
      params.set("with_menus", "1");
      if (state.lat !== null && state.lng !== null) {
        params.set("lat", state.lat);
        params.set("lng", state.lng);
        if (state.radius) params.set("radius", state.radius);
      }
      try {
        const data = await api("/api/restaurants?" + params.toString());
        const geoNote = state.lat !== null && state.lng !== null ? "ใช้ตำแหน่งของคุณในการคำนวณระยะทาง" : "ยังไม่ได้ใช้ตำแหน่งของคุณ เลือกจังหวัดหรือกดค้นหาร้านใกล้ฉัน";
        byId("ex-geo-note").textContent = geoNote;
        if (!data.items.length) {
          resultsEl.innerHTML = emptyHTML("ไม่พบร้านอาหารที่ตรงกับการค้นหาของคุณ", "ลองเปลี่ยนคำค้นหาหรือเลือกพื้นที่อื่น", '<a class="btn btn-primary" href="#/add">เสนอเพิ่มร้านอาหาร</a>');
          return;
        }
        let pager = "";
        if (data.total_pages > 1) {
          const btns = [];
          for (let i = 1; i <= data.total_pages; i++) {
            if (i === 1 || i === data.total_pages || Math.abs(i - data.page) <= 2) {
              btns.push('<button type="button" class="page-btn' + (i === data.page ? " active" : "") + '" data-page="' + i + '">' + i + "</button>");
            } else if (btns[btns.length - 1] !== "…") {
              btns.push("…");
            }
          }
          pager = '<div class="pagination"><button type="button" class="page-btn" data-page="' + (data.page - 1) + '"' + (data.page <= 1 ? " disabled" : "") + ">‹</button>" + btns.map((b) => (b === "…" ? '<span>…</span>' : b)).join("") + '<button type="button" class="page-btn" data-page="' + (data.page + 1) + '"' + (data.page >= data.total_pages ? " disabled" : "") + ">›</button></div>";
        }
        const hasUserCoords = state.lat !== null && state.lng !== null && !Number.isNaN(Number(state.lat)) && !Number.isNaN(Number(state.lng));
        resultsEl.innerHTML =
          '<div class="result-head"><p>พบร้านอาหาร ' + data.total + " ร้าน" + (hasUserCoords && state.sort === "distance" ? " เรียงตามระยะทาง" : "") + "</p><p>" + esc(geoNote) + "</p></div>" +
          '<div class="detail-card" style="margin-bottom:1rem"><h2>แผนที่ผลการค้นหา</h2><div id="ex-map" class="tile-map" style="height:330px" aria-label="แผนที่ผลการค้นหาร้านอาหาร"></div><p class="note">' + (hasUserCoords ? "จุดสีน้ำเงินคือตำแหน่งของคุณ และหมุดสีเขียวคือร้านอาหารในผลการค้นหา" : "กดปุ่มค้นหาร้านใกล้ฉันเพื่อใช้ตำแหน่งของคุณบนแผนที่และคำนวณระยะทาง") + "</p></div>" +
          '<div class="rest-grid">' + data.items.map(restaurantCardHTML).join("") + "</div>" + pager;
        const mapMarkers = data.items.filter((r) => typeof r.lat === "number" && typeof r.lng === "number").map((r) => ({ id: r.id, name: r.name, lat: r.lat, lng: r.lng }));
        if (byId("ex-map")) {
          renderTileMap(byId("ex-map"), mapMarkers, {
            zoom: hasUserCoords ? 10 : mapMarkers.length === 1 ? 13 : 6,
            lat: hasUserCoords ? Number(state.lat) : mapMarkers.length === 1 ? mapMarkers[0].lat : 13.75,
            lng: hasUserCoords ? Number(state.lng) : mapMarkers.length === 1 ? mapMarkers[0].lng : 100.5,
            user: hasUserCoords ? { lat: Number(state.lat), lng: Number(state.lng) } : null,
            onSelect: (id) => {
              const card = resultsEl.querySelector('[data-rest-card="' + id + '"]');
              if (card) {
                card.scrollIntoView({ behavior: "smooth", block: "center" });
                card.classList.add("highlight");
                setTimeout(() => card.classList.remove("highlight"), 2200);
              }
            },
          });
        }
        resultsEl.querySelectorAll(".page-btn[data-page]").forEach((b) => {
          b.addEventListener("click", () => {
            const p = Number(b.dataset.page);
            if (!b.disabled && p >= 1 && p <= data.total_pages) {
              state.page = p;
              loadResults();
            }
          });
        });
      } catch (e) {
        resultsEl.innerHTML = errorHTML(e.message, "ex-retry");
        byId("ex-retry").addEventListener("click", loadResults);
      }
    }

    await loadAreas();
    if (byId("ex-province").value) await loadSubs();
    byId("ex-district").value = state.district;
    byId("ex-subdistrict").value = state.subdistrict;

    byId("ex-search-btn").addEventListener("click", () => {
      readFilters();
      loadResults();
    });
    byId("ex-search").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        readFilters();
        loadResults();
      }
    });
    byId("ex-apply").addEventListener("click", () => {
      readFilters();
      loadResults();
    });
    byId("ex-province").addEventListener("change", async () => {
      state.district = "";
      state.subdistrict = "";
      await loadAreas();
      readFilters();
      loadResults();
    });
    byId("ex-district").addEventListener("change", async () => {
      state.subdistrict = "";
      await loadSubs();
      readFilters();
      loadResults();
    });
    ["ex-subdistrict", "ex-category", "ex-price", "ex-rating", "ex-halal", "ex-open", "ex-sort", "ex-radius"].forEach((id) => {
      byId(id).addEventListener("change", () => {
        readFilters();
        loadResults();
      });
    });
    byId("ex-nearby").addEventListener("click", async () => {
      try {
        toast("กำลังขอตำแหน่งของคุณ...");
        const c = await getPosition();
        state.lat = c.lat;
        state.lng = c.lng;
        state.sort = "distance";
        if (!state.radius) state.radius = "25";
        byId("ex-sort").value = "distance";
        byId("ex-radius").value = state.radius;
        loadResults();
      } catch (err) {
        toast(err.message);
      }
    });
    byId("ex-reset").addEventListener("click", () => {
      location.hash = "#/explore";
    });
    el.querySelectorAll("[data-ex-suggest]").forEach((b) => {
      b.addEventListener("click", () => {
        byId("ex-search").value = b.dataset.exSuggest;
        readFilters();
        loadResults();
      });
    });
    loadResults();
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "explore-retry");
    byId("explore-retry").addEventListener("click", () => renderExplore(rawQuery));
  }
}

async function renderNear() {
  const el = setPage("near");
  el.innerHTML = loadingHTML("กำลังโหลดระบบค้นหาร้านใกล้ฉัน...");
  try {
    const meta = await ensureMeta();
    const state = { lat: COORDS ? COORDS.lat : null, lng: COORDS ? COORDS.lng : null, radius: 5, category: "", search: "" };
    const radiusChoices = [1, 3, 5, 10, 20];
    const catOpts = '<option value="">ทุกประเภทอาหาร</option>' + (meta.categories || []).map((c) => '<option value="' + esc(c.slug) + '">' + esc(c.name) + "</option>").join("");
    el.innerHTML =
      '<div class="page-head"><div><h1>ค้นหาร้านอาหารฮาลาลใกล้ฉัน</h1><p class="page-sub">ขออนุญาตใช้ตำแหน่ง GPS เพื่อค้นหาร้านรอบตัว แสดงระยะทาง เรียงจากใกล้สุด และเลือกค้นหาในระยะ 3, 5, 10 หรือ 20 กม.</p></div></div>' +
      '<div class="filters-card">' +
      '<div class="search-row"><input id="near-search" type="search" placeholder="ค้นหาชื่อร้าน เมนู หรือประเภทอาหารใกล้ฉัน..." aria-label="ค้นหาร้านใกล้ฉัน"><button type="button" class="btn btn-primary" id="near-search-btn">ค้นหา</button></div>' +
      '<div class="form-grid">' +
      '<label><span>ประเภทอาหาร</span><select id="near-category">' + catOpts + "</select></label>" +
      '<div><span class="help-text">ระยะค้นหา</span><div class="feeling-grid" id="near-radii">' + radiusChoices.map((r) => '<button type="button" class="feeling-chip' + (r === 5 ? " active" : "") + '" data-near-radius="' + r + '">' + r + " กม.</button>").join("") + "</div></div>" +
      "</div>" +
      '<div class="btn-row"><button type="button" class="btn btn-primary btn-sm" id="near-locate">ขอตำแหน่งปัจจุบัน / อัปเดตตำแหน่ง</button><a class="btn btn-outline btn-sm" href="#/explore">เลือกจังหวัดด้วยตนเอง</a><span class="help-text" id="near-status"></span></div>' +
      "</div>" +
      '<div id="near-results"></div>';

    const resultsEl = byId("near-results");
    const statusEl = byId("near-status");

    function setStatus(text) {
      statusEl.textContent = text || "";
    }

    async function locate() {
      setStatus("กำลังขออนุญาตเข้าถึงตำแหน่ง GPS ของคุณ...");
      try {
        const c = await getPosition();
        state.lat = c.lat;
        state.lng = c.lng;
        setStatus("พบตำแหน่งของคุณแล้ว (" + c.lat.toFixed(4) + ", " + c.lng.toFixed(4) + ")");
        await loadNear();
      } catch (err) {
        setStatus(err.message);
        resultsEl.innerHTML = emptyHTML("ไม่สามารถใช้ตำแหน่งของคุณได้", err.message + " คุณยังสามารถเลือกจังหวัดและอำเภอเพื่อค้นหาร้านด้วยตนเองได้", '<a class="btn btn-primary" href="#/explore">เลือกจังหวัดด้วยตนเอง</a><button type="button" class="btn btn-outline" id="near-retry-locate">ลองขอตำแหน่งอีกครั้ง</button>');
        const retry = byId("near-retry-locate");
        if (retry) retry.addEventListener("click", locate);
      }
    }

    async function loadNear() {
      if (state.lat === null || state.lng === null) {
        resultsEl.innerHTML = emptyHTML("ยังไม่ได้ตำแหน่งของคุณ", "กดปุ่มขอตำแหน่งปัจจุบันเพื่อค้นหาร้านอาหารฮาลาลใกล้คุณ ภายในระยะ 3, 5, 10 หรือ 20 กม.", '<button type="button" class="btn btn-primary" id="near-locate-2">ขอตำแหน่งปัจจุบัน</button><a class="btn btn-outline" href="#/explore">เลือกจังหวัดด้วยตนเอง</a>');
        const b = byId("near-locate-2");
        if (b) b.addEventListener("click", locate);
        return;
      }
      resultsEl.innerHTML = loadingHTML("กำลังค้นหาร้านอาหารฮาลาลใกล้คุณ...");
      const params = new URLSearchParams();
      params.set("lat", state.lat);
      params.set("lng", state.lng);
      params.set("radius", state.radius);
      params.set("sort", "distance");
      params.set("limit", "100");
      params.set("with_menus", "1");
      if (state.category) params.set("category", state.category);
      if (state.search) params.set("search", state.search);
      try {
        const data = await api("/api/restaurants?" + params.toString());
        const items = data.items || [];
        if (!items.length) {
          resultsEl.innerHTML = emptyHTML("ไม่พบร้านอาหารฮาลาลในระยะ " + state.radius + " กม.", "ลองเพิ่มระยะค้นหาเป็น 5, 10 หรือ 20 กม. หรือเลือกจังหวัดด้วยตนเอง", '<a class="btn btn-primary" href="#/explore">ค้นหาด้วยจังหวัด/อำเภอ</a>');
          return;
        }
        const markers = items.filter((r) => typeof r.lat === "number" && typeof r.lng === "number").map((r) => ({ id: r.id, name: r.name, lat: r.lat, lng: r.lng }));
        resultsEl.innerHTML =
          '<div class="result-head"><p>พบร้านอาหาร ' + items.length + " ร้าน ภายในระยะ " + state.radius + " กม. เรียงตามระยะทางจากตำแหน่งของคุณ</p></div>" +
          '<div class="detail-card" style="margin-bottom:1rem"><h2>แผนที่ร้านอาหารใกล้คุณ</h2><div id="near-map" class="tile-map" style="height:360px" aria-label="แผนที่ร้านอาหารใกล้ฉัน"></div><p class="note">จุดสีน้ำเงินคือตำแหน่งของคุณ และหมุดสีเขียวคือร้านอาหารในระยะที่เลือก</p></div>' +
          '<div class="rest-grid">' + items.map(restaurantCardHTML).join("") + "</div>";
        if (byId("near-map")) {
          renderTileMap(byId("near-map"), markers, {
            zoom: state.radius <= 5 ? 12 : state.radius <= 10 ? 11 : 10,
            lat: state.lat,
            lng: state.lng,
            user: { lat: state.lat, lng: state.lng },
            onSelect: (id) => {
              const card = resultsEl.querySelector('[data-rest-card="' + id + '"]');
              if (card) {
                card.scrollIntoView({ behavior: "smooth", block: "center" });
                card.classList.add("highlight");
                setTimeout(() => card.classList.remove("highlight"), 2200);
              }
            },
          });
        }
      } catch (e) {
        resultsEl.innerHTML = errorHTML(e.message, "near-retry");
        byId("near-retry").addEventListener("click", loadNear);
      }
    }

    byId("near-locate").addEventListener("click", locate);
    byId("near-search-btn").addEventListener("click", () => {
      state.search = byId("near-search").value.trim();
      state.category = byId("near-category").value;
      loadNear();
    });
    byId("near-search").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        state.search = byId("near-search").value.trim();
        state.category = byId("near-category").value;
        loadNear();
      }
    });
    byId("near-category").addEventListener("change", () => {
      state.category = byId("near-category").value;
      loadNear();
    });
    byId("near-radii").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-near-radius]");
      if (!btn) return;
      state.radius = Number(btn.dataset.nearRadius);
      byId("near-radii").querySelectorAll("[data-near-radius]").forEach((b) => b.classList.toggle("active", b === btn));
      loadNear();
    });

    if (state.lat !== null && state.lng !== null) {
      setStatus("ใช้ตำแหน่งล่าสุดของคุณ (" + state.lat.toFixed(4) + ", " + state.lng.toFixed(4) + ")");
      loadNear();
    } else {
      locate();
    }
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "near-page-retry");
    byId("near-page-retry").addEventListener("click", renderNear);
  }
}

async function renderMap(rawQuery) {
  const el = setPage("map");
  el.innerHTML = loadingHTML("กำลังโหลดแผนที่...");
  try {
    await ensureMeta();
    const q = rawQuery || new URLSearchParams();
    const state = {
      search: q.get("search") || "",
      province: q.get("province") || "",
      halal: q.get("halal") || "",
      lat: q.get("lat") !== null && q.get("lat") !== "" ? Number(q.get("lat")) : COORDS ? COORDS.lat : null,
      lng: q.get("lng") !== null && q.get("lng") !== "" ? Number(q.get("lng")) : COORDS ? COORDS.lng : null,
    };
    let items = [];
    let mapApi = null;
    let activeId = null;

    el.innerHTML =
      '<div class="page-head"><div><h1>แผนที่ร้านอาหารฮาลาล</h1><p class="page-sub">แสดงหมุดร้านอาหารตามพิกัดจริงที่ร้านหรือผู้เสนอเพิ่มไว้ หากร้านไม่มีพิกัดจะไม่แสดงบนแผนที่</p></div></div>' +
      '<div class="map-layout">' +
      '<aside class="map-sidebar">' +
      '<div class="search-row"><input id="map-search" type="search" placeholder="ค้นหาชื่อร้านหรือพื้นที่..." value="' + esc(state.search) + '" aria-label="ค้นหาบนแผนที่"><button type="button" class="btn btn-primary btn-sm" id="map-search-btn">ค้นหา</button></div>' +
      '<div class="form-grid">' +
      '<label><span>จังหวัด</span><select id="map-province">' + provinceOptions(state.province, "ทุกจังหวัด") + "</select></label>" +
      '<label><span>สถานะฮาลาล</span><select id="map-halal"><option value="">ทุกสถานะ</option><option value="verified"' + (state.halal === "verified" ? " selected" : "") + '>Certified</option><option value="pending"' + (state.halal === "pending" ? " selected" : "") + '>รอตรวจสอบ</option><option value="unverified"' + (state.halal === "unverified" ? " selected" : "") + ">ยังไม่มีข้อมูลยืนยัน</option></select></label>" +
      "</div>" +
      '<div class="btn-row"><button type="button" class="btn btn-outline btn-sm" id="map-nearby">ค้นหาร้านใกล้ฉัน</button><button type="button" class="btn btn-ghost btn-sm" id="map-reset">รีเซ็ต</button></div>' +
      '<p class="note" id="map-count"></p>' +
      '<div class="map-list" id="map-list"></div>' +
      "</aside>" +
      '<div><div id="map-canvas" class="tile-map" aria-label="แผนที่ร้านอาหาร"></div><div id="map-selected"></div><p class="note">ข้อมูลแผนที่จาก OpenStreetMap • ตำแหน่งร้านเป็นพิกัดที่บันทึกไว้ในฐานข้อมูล ไม่ได้สร้างพิกัดขึ้นเอง</p></div>' +
      "</div>";

    function drawSelected(rest) {
      const box = byId("map-selected");
      if (!rest) {
        box.innerHTML = "";
        return;
      }
      const dist = typeof rest.distance === "number" ? '<span class="badge badge-info">ห่าง ' + rest.distance + " กม.</span>" : "";
      box.innerHTML =
        '<div class="card" style="margin-top:0.8rem">' +
        '<div class="admin-item-head"><div><h3 data-raw>' + esc(rest.name) + '</h3><p class="rest-meta">' + esc(rest.province) + (rest.district ? " • " + esc(rest.district) : "") + "</p></div>" + halalBadge(rest.halal_status) + "</div>" +
        '<div class="badge-row" style="margin-top:0.4rem">' + categoryBadges(rest.categories) + dist + "</div>" +
        '<p class="rest-meta">' + esc(priceText(rest)) + "</p>" +
        '<p class="rest-meta">ที่อยู่: ' + esc(rest.address || "ยังไม่มีข้อมูล") + " • โทร: " + (rest.phone ? '<a href="tel:' + esc(rest.phone) + '">' + esc(rest.phone) + "</a>" : "ยังไม่มีข้อมูล") + " • เวลา: " + esc(rest.hours || "ยังไม่มีข้อมูล") + "</p>" +
        '<p class="rest-meta">แหล่งข้อมูล: ' + esc(sourceLabel(rest.source)) + "</p>" +
        '<div class="btn-row"><a class="btn btn-primary btn-sm" href="#/restaurant/' + rest.id + '">ดูรายละเอียดร้าน</a>' +
        (typeof rest.lat === "number" && typeof rest.lng === "number"
          ? '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + rest.lat + "," + rest.lng + '">นำทางด้วย Google Maps</a>'
          : '<span class="badge badge-unverified">ยังไม่มีข้อมูลพิกัด</span>') +
        "</div></div>";
    }

    function renderSidebar() {
      const listEl = byId("map-list");
      const withCoords = items.filter((r) => typeof r.lat === "number" && typeof r.lng === "number");
      const withoutCoords = items.length - withCoords.length;
      byId("map-count").textContent = "พบร้านอาหาร " + items.length + " ร้าน" + (withoutCoords ? " (ไม่มีพิกัด " + withoutCoords + " ร้าน และจะไม่แสดงบนแผนที่)" : "");
      if (!items.length) {
        listEl.innerHTML = '<div class="state-box"><p>ไม่พบร้านอาหารที่ตรงเงื่อนไข</p></div>';
        return;
      }
      listEl.innerHTML = items
        .map((r) => {
          const dist = typeof r.distance === "number" ? " • ห่าง " + r.distance + " กม." : "";
          return '<button type="button" class="map-list-item' + (activeId === r.id ? " active" : "") + '" data-map-item="' + r.id + '"><strong data-raw>' + esc(r.name) + "</strong><span>" + esc(r.province) + (r.district ? " • " + esc(r.district) : "") + dist + "</span><small>" + (typeof r.lat === "number" && typeof r.lng === "number" ? "มีพิกัดบนแผนที่" : "ยังไม่มีข้อมูลพิกัด") + "</small></button>";
        })
        .join("");
    }

    async function loadMapData() {
      const listEl = byId("map-list");
      listEl.innerHTML = loadingHTML("กำลังโหลด...");
      const params = new URLSearchParams();
      if (state.search) params.set("search", state.search);
      if (state.province) params.set("province", state.province);
      if (state.halal) params.set("halal", state.halal);
      params.set("limit", "500");
      if (state.lat !== null && state.lng !== null) {
        params.set("lat", state.lat);
        params.set("lng", state.lng);
      }
      try {
        const data = await api("/api/restaurants?" + params.toString());
        items = data.items;
        renderSidebar();
        const markers = items.filter((r) => typeof r.lat === "number" && typeof r.lng === "number");
        if (!mapApi) {
          mapApi = renderTileMap(byId("map-canvas"), markers, {
            zoom: 6,
            lat: state.lat !== null ? state.lat : 13.75,
            lng: state.lng !== null ? state.lng : 100.5,
            user: state.lat !== null && state.lng !== null ? { lat: state.lat, lng: state.lng } : null,
            onSelect: (id) => {
              activeId = id;
              renderSidebar();
              const rest = items.find((r) => r.id === id);
              if (rest) drawSelected(rest);
            },
          });
        } else {
          mapApi.state.markers = markers;
          mapApi.redraw();
        }
        if (state.lat !== null && state.lng !== null) {
          const found = items.find((r) => typeof r.lat === "number" && typeof r.lng === "number");
          if (found) {
            mapApi.state.activeId = found.id;
            activeId = found.id;
            mapApi.redraw();
            renderSidebar();
            drawSelected(found);
          }
        } else if (markers.length) {
          const first = markers[0];
          mapApi.state.activeId = first.id;
          activeId = first.id;
          mapApi.redraw();
          renderSidebar();
          drawSelected(first);
        } else {
          byId("map-selected").innerHTML = "";
        }
      } catch (e) {
        listEl.innerHTML = errorHTML(e.message, "map-retry");
        byId("map-retry").addEventListener("click", loadMapData);
      }
    }

    byId("map-search-btn").addEventListener("click", () => {
      state.search = byId("map-search").value.trim();
      state.province = byId("map-province").value;
      state.halal = byId("map-halal").value;
      loadMapData();
    });
    byId("map-search").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        state.search = byId("map-search").value.trim();
        state.province = byId("map-province").value;
        state.halal = byId("map-halal").value;
        loadMapData();
      }
    });
    byId("map-province").addEventListener("change", () => {
      state.province = byId("map-province").value;
      loadMapData();
    });
    byId("map-halal").addEventListener("change", () => {
      state.halal = byId("map-halal").value;
      loadMapData();
    });
    byId("map-reset").addEventListener("click", () => {
      byId("map-search").value = "";
      byId("map-province").value = "";
      byId("map-halal").value = "";
      state.search = "";
      state.province = "";
      state.halal = "";
      loadMapData();
    });
    byId("map-nearby").addEventListener("click", async () => {
      try {
        toast("กำลังขอตำแหน่งของคุณ...");
        const c = await getPosition();
        state.lat = c.lat;
        state.lng = c.lng;
        if (mapApi) {
          mapApi.setUser({ lat: c.lat, lng: c.lng });
          mapApi.setCenter(c.lat, c.lng, 11);
        }
        loadMapData();
      } catch (err) {
        toast(err.message);
      }
    });
    byId("map-list").addEventListener("click", (e) => {
      const item = e.target.closest("[data-map-item]");
      if (!item) return;
      const rest = items.find((r) => r.id === Number(item.dataset.mapItem));
      if (!rest) return;
      activeId = rest.id;
      if (typeof rest.lat === "number" && typeof rest.lng === "number") {
        mapApi.state.activeId = rest.id;
        mapApi.setCenter(rest.lat, rest.lng, 13);
      } else {
        toast("ร้านนี้ยังไม่มีข้อมูลพิกัด จึงไม่แสดงบนแผนที่");
      }
      renderSidebar();
      drawSelected(rest);
    });

    loadMapData();
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "map-page-retry");
    byId("map-page-retry").addEventListener("click", () => renderMap(rawQuery));
  }
}

async function renderCategories() {
  const el = setPage("categories");
  el.innerHTML = loadingHTML("กำลังโหลดหมวดหมู่...");
  try {
    const meta = await ensureMeta(true);
    el.innerHTML =
      '<div class="page-head"><div><h1>หมวดหมู่อาหาร</h1><p class="page-sub">เลือกหมวดหมู่เพื่อค้นหาร้านอาหารที่ตรงกับประเภทที่คุณต้องการ</p></div></div>' +
      '<div class="category-grid">' +
      (meta.categories || []).map((c) => '<a class="category-card" href="#/category/' + encodeURIComponent(c.slug) + '"><span class="category-icon">' + esc(c.name.charAt(0)) + "</span><strong>" + esc(c.name) + "</strong><small>" + esc(c.description || "") + "</small><small>" + c.count + " ร้านในระบบ</small></a>").join("") +
      "</div>";
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "cat-retry");
    byId("cat-retry").addEventListener("click", renderCategories);
  }
}

function categoryMenuCardHTML(m) {
  const img = m.image ? '<img src="' + esc(m.image) + '" alt="ภาพเมนู ' + esc(m.name) + '" data-lightbox="' + esc(m.image) + '">' : "ยังไม่มีภาพ";
  return (
    '<article class="menu-item">' +
    '<div class="menu-thumb">' + img + "</div>" +
    '<div class="menu-info">' +
    '<h4><span data-raw>' + esc(m.name) + '</span>' + (m.available ? ' <span class="badge badge-certified">พร้อมจำหน่าย</span>' : ' <span class="badge badge-expired">ไม่พร้อมจำหน่าย</span>') + "</h4>" +
    '<p><a href="#/restaurant/' + m.restaurant_id + '" data-raw>' + esc(m.restaurant_name || "ร้านอาหาร") + "</a>" + (m.province ? " • " + esc(m.province) : "") + (m.district ? " • " + esc(m.district) : "") + "</p>" +
    (m.description ? '<p data-raw>' + esc(m.description) + "</p>" : '<p>ยังไม่มีคำอธิบายเมนู</p>') +
    '<p class="menu-price">' + (m.price > 0 ? "฿" + m.price : "ยังไม่ระบุราคา") + (m.category_name ? " • " + esc(m.category_name) : "") + "</p>" +
    "</div></article>"
  );
}

async function renderCategoryDetail(slug) {
  const el = setPage("category");
  el.innerHTML = loadingHTML("กำลังโหลดข้อมูลหมวดหมู่...");
  try {
    const data = await api("/api/categories/" + encodeURIComponent(slug));
    const cat = data.category;
    const rests = data.restaurants || [];
    const menus = data.menus || [];
    el.innerHTML =
      '<div class="action-bar"><button type="button" class="btn btn-ghost btn-sm" id="category-back">ย้อนกลับ</button><a class="btn btn-ghost btn-sm" href="#/categories">หมวดหมู่ทั้งหมด</a><a class="btn btn-outline btn-sm" href="#/explore?category=' + encodeURIComponent(cat.slug) + '">ค้นหาพร้อมตัวกรองพื้นที่</a></div>' +
      '<div class="page-head"><div><h1>' + esc(cat.name) + '</h1><p class="page-sub">' + esc(cat.description || "") + " • พบร้านอาหาร " + rests.length + " ร้าน และเมนู " + menus.length + " รายการ</p></div></div>" +
      '<div class="section-head"><h2>ร้านอาหารในหมวด' + esc(cat.name) + "</h2></div>" +
      (rests.length
        ? '<div class="rest-grid">' + rests.map(restaurantCardHTML).join("") + "</div>"
        : emptyHTML("ยังไม่มีร้านอาหารในหมวดนี้", "เมื่อมีร้านอาหารในหมวด " + cat.name + " ได้รับการอนุมัติ จะแสดงรายชื่อและเมนูที่นี่", '<a class="btn btn-primary" href="#/add">เพิ่มร้านอาหาร</a>')) +
      '<div class="section-head"><h2>เมนูอาหารในหมวด' + esc(cat.name) + "</h2><span class=\"help-text\">แสดงเมนูจากร้านอาหารที่อยู่ในหมวดนี้</span></div>" +
      (menus.length ? '<div class="list-stack">' + menus.map(categoryMenuCardHTML).join("") + "</div>" : '<p class="note">ยังไม่มีข้อมูลเมนูอาหารของร้านในหมวดนี้</p>');
    byId("category-back").addEventListener("click", () => {
      if (window.history.length > 1) window.history.back();
      else location.hash = "#/categories";
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "category-retry");
    byId("category-retry").addEventListener("click", () => renderCategoryDetail(slug));
  }
}

async function renderProvincePage(name) {
  const el = setPage("province");
  el.innerHTML = loadingHTML("กำลังโหลดข้อมูลจังหวัด...");
  try {
    const meta = await ensureMeta();
    const data = await api("/api/provinces/" + encodeURIComponent(name));
    const provinceName = data.province.name_th;
    const state = { search: "", district: "", category: "" };
    const districtOpts = (data.districts || []).map((d) => '<option value="' + esc(d.name) + '">' + esc(d.name || "ไม่ระบุอำเภอ/เขต") + " (" + d.count + " ร้าน)</option>").join("");
    const categoryOpts = (meta.categories || []).map((c) => '<option value="' + esc(c.slug) + '">' + esc(c.name) + "</option>").join("");

    el.innerHTML =
      '<div class="action-bar"><button type="button" class="btn btn-ghost btn-sm" id="province-back">ย้อนกลับ</button><a class="btn btn-ghost btn-sm" href="#/explore?province=' + encodeURIComponent(provinceName) + '">ค้นหาในหน้าค้นหาร้าน</a></div>' +
      '<div class="page-head"><div><h1>ร้านอาหารฮาลาลในจังหวัด' + esc(provinceName) + '</h1><p class="page-sub">แสดงรายชื่อร้านอาหารในแต่ละอำเภอ/เขตของจังหวัด' + esc(provinceName) + " คลิกร้านเพื่อดูรายละเอียด รูปภาพ เมนู ราคา ที่อยู่ เบอร์โทร และเวลาเปิด-ปิด</p></div></div>" +
      '<div class="filters-card">' +
      '<div class="search-row"><input id="pv-search" type="search" placeholder="ค้นหาชื่อร้าน เมนูอาหาร หรือพื้นที่ในจังหวัด..." aria-label="ค้นหาร้านในจังหวัด"><button type="button" class="btn btn-primary btn-sm" id="pv-search-btn">ค้นหา</button></div>' +
      '<div class="filter-grid">' +
      '<label><span>อำเภอ/เขต</span><select id="pv-district"><option value="">ทุกอำเภอ/เขต</option>' + districtOpts + "</select></label>" +
      '<label><span>ประเภทอาหาร</span><select id="pv-category"><option value="">ทุกประเภท</option>' + categoryOpts + "</select></label>" +
      "</div>" +
      '<div class="filter-actions"><button type="button" class="btn btn-primary btn-sm" id="pv-apply">ใช้ตัวกรอง</button><button type="button" class="btn btn-ghost btn-sm" id="pv-reset">ล้างตัวกรอง</button><span class="help-text" id="pv-count"></span></div>' +
      "</div>" +
      '<div id="pv-results"></div>';

    const resultsEl = byId("pv-results");

    function groupByDistrict(list) {
      const groups = new Map();
      list.forEach((r) => {
        const key = r.district || "";
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(r);
      });
      return [...groups.entries()].sort((a, b) => (a[0] || "").localeCompare(b[0] || "", "th"));
    }

    async function loadProvinceResults() {
      resultsEl.innerHTML = loadingHTML("กำลังโหลดรายชื่อร้านอาหารในจังหวัด...");
      const params = new URLSearchParams();
      params.set("province", provinceName);
      params.set("limit", "500");
      params.set("with_menus", "1");
      if (state.search) params.set("search", state.search);
      if (state.district) params.set("district", state.district);
      if (state.category) params.set("category", state.category);
      if (COORDS) {
        params.set("lat", COORDS.lat);
        params.set("lng", COORDS.lng);
      }
      try {
        const res = await api("/api/restaurants?" + params.toString());
        const items = res.items || [];
        byId("pv-count").textContent = "พบร้านอาหาร " + items.length + " ร้าน" + (state.category ? " ในประเภทที่เลือก" : "") + (state.district ? " ในอำเภอ/เขตที่เลือก" : "") + (COORDS ? " • แสดงระยะทางและตำแหน่งของคุณบนแผนที่" : "");
        if (!items.length) {
          resultsEl.innerHTML = emptyHTML("ไม่พบร้านอาหารฮาลาลในจังหวัด" + provinceName, "ลองเปลี่ยนคำค้นหาหรือตัวกรอง หรือเสนอเพิ่มร้านอาหารในจังหวัดนี้", '<a class="btn btn-primary" href="#/add">เพิ่มร้านอาหาร</a>');
          return;
        }
        const groups = groupByDistrict(items);
        resultsEl.innerHTML =
          '<div class="detail-card" style="margin-bottom:1rem"><h2>แผนที่ร้านอาหารในจังหวัด' + esc(provinceName) + '</h2><div id="pv-map" class="tile-map" style="height:320px" aria-label="แผนที่ร้านอาหารในจังหวัด"></div><p class="note">' + (COORDS ? "จุดสีน้ำเงินคือตำแหน่งของคุณ" : "กดปุ่มค้นหาร้านใกล้ฉันในหน้าค้นหาเพื่อแสดงตำแหน่งของคุณบนแผนที่") + "</p></div>" +
          groups
            .map(([district, list]) =>
              '<section class="search-sec"><div class="section-head"><h2>' + (district ? "อำเภอ/เขต" + esc(district) : "ยังไม่ระบุอำเภอ/เขต") + " (" + list.length + " ร้าน)</h2></div>" +
              '<div class="rest-grid">' + list.map(restaurantCardHTML).join("") + "</div></section>"
            )
            .join("");
        const markers = items.filter((r) => typeof r.lat === "number" && typeof r.lng === "number").map((r) => ({ id: r.id, name: r.name, lat: r.lat, lng: r.lng }));
        if (byId("pv-map")) {
          renderTileMap(byId("pv-map"), markers, {
            zoom: COORDS ? 9 : 6,
            lat: COORDS ? COORDS.lat : markers.length === 1 ? markers[0].lat : 13.75,
            lng: COORDS ? COORDS.lng : markers.length === 1 ? markers[0].lng : 100.5,
            user: COORDS ? { lat: COORDS.lat, lng: COORDS.lng } : null,
            onSelect: (id) => {
              const card = resultsEl.querySelector('[data-rest-card="' + id + '"]');
              if (card) {
                card.scrollIntoView({ behavior: "smooth", block: "center" });
                card.classList.add("highlight");
                setTimeout(() => card.classList.remove("highlight"), 2200);
              }
            },
          });
        }
      } catch (e) {
        resultsEl.innerHTML = errorHTML(e.message, "pv-retry");
        byId("pv-retry").addEventListener("click", loadProvinceResults);
      }
    }

    function applyFilters() {
      state.search = byId("pv-search").value.trim();
      state.district = byId("pv-district").value;
      state.category = byId("pv-category").value;
      loadProvinceResults();
    }

    byId("province-back").addEventListener("click", () => {
      if (window.history.length > 1) window.history.back();
      else location.hash = "#/";
    });
    byId("pv-search-btn").addEventListener("click", applyFilters);
    byId("pv-search").addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        applyFilters();
      }
    });
    byId("pv-apply").addEventListener("click", applyFilters);
    byId("pv-district").addEventListener("change", applyFilters);
    byId("pv-category").addEventListener("change", applyFilters);
    byId("pv-reset").addEventListener("click", () => {
      byId("pv-search").value = "";
      byId("pv-district").value = "";
      byId("pv-category").value = "";
      state.search = "";
      state.district = "";
      state.category = "";
      loadProvinceResults();
    });
    loadProvinceResults();
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "province-retry");
    byId("province-retry").addEventListener("click", () => renderProvincePage(name));
  }
}

async function renderFavorites() {
  const el = setPage("favorites");
  if (!ME) {
    el.innerHTML = '<div class="page-head"><h1>ร้านโปรด</h1></div>' + loginRequiredHTML("เข้าสู่ระบบเพื่อบันทึกและดูรายชื่อร้านอาหารโปรดของคุณ");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลดร้านโปรด...");
  try {
    const list = await api("/api/favorites");
    el.innerHTML =
      '<div class="page-head"><div><h1>ร้านโปรด</h1><p class="page-sub">ร้านอาหารที่คุณบันทึกไว้ ข้อมูลผูกกับบัญชีของคุณ</p></div></div>' +
      (list.length
        ? '<div class="rest-grid">' + list.map(restaurantCardHTML).join("") + "</div>"
        : emptyHTML("ยังไม่มีร้านโปรด", "กดปุ่มหัวใจบนการ์ดร้านอาหารหรือหน้าดูรายละเอียดร้านเพื่อบันทึกไว้ที่นี่", '<a class="btn btn-primary" href="#/explore">ค้นหาร้านอาหาร</a>'));
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "fav-retry");
    byId("fav-retry").addEventListener("click", renderFavorites);
  }
}

function filePreviewHTML(input, previewEl) {
  if (!input || !input.files || !input.files.length) {
    if (previewEl) previewEl.innerHTML = "";
    return;
  }
  if (previewEl) {
    previewEl.innerHTML = Array.from(input.files)
      .slice(0, 8)
      .map((f) => '<img src="' + URL.createObjectURL(f) + '" alt="ตัวอย่างภาพที่เลือก">')
      .join("");
  }
}

async function renderAdd() {
  const el = setPage("add");
  if (!ME) {
    el.innerHTML = '<div class="page-head"><h1>เพิ่มร้านอาหาร</h1></div>' + loginRequiredHTML("เข้าสู่ระบบก่อนเสนอเพิ่มร้านอาหาร เพื่อให้ผู้ดูแลตรวจสอบและติดตามสถานะได้");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลดแบบฟอร์ม...");
  try {
    const meta = await ensureMeta();
    el.innerHTML =
      '<div class="page-head"><div><h1>เพิ่มร้านอาหารเข้าสู่ระบบ</h1><p class="page-sub">กรอกข้อมูลร้านตามจริง ระบบจะบันทึกสถานะ Pending Approval จนกว่าผู้ดูแลจะตรวจสอบ</p></div></div>' +
      '<p class="note warn">HALAL MEAL FOOD เป็นแพลตฟอร์มค้นหาและรวบรวมข้อมูล ไม่ใช่หน่วยงานออกใบรับรองฮาลาล ข้อมูลร้านและเอกสารจะถูกตรวจสอบก่อนเผยแพร่</p>' +
      '<form id="add-form" class="form-card" novalidate>' +
      '<fieldset><legend>ข้อมูลร้านอาหาร</legend>' +
      '<div class="form-grid">' +
      '<label class="full"><span>ชื่อร้านอาหาร *</span><input id="ad-name" type="text" maxlength="150" required placeholder="กรอกชื่อร้านตามจริง"></label>' +
      '<div class="full"><span>ประเภทอาหาร * (เลือกได้หลายประเภท)</span><div class="check-grid">' + categoryChecks([]) + "</div></div>" +
      '<label><span>จังหวัด *</span><select id="ad-province" required>' + (meta.provinces || []).map((p) => '<option value="' + esc(p.name_th) + '">' + esc(p.name_th) + "</option>").join("") + "</select></label>" +
      '<label><span>อำเภอ/เขต</span><input id="ad-district" type="text" list="ad-district-list" placeholder="เช่น เมือง"><datalist id="ad-district-list"></datalist></label>' +
      '<label><span>ตำบล/แขวง</span><input id="ad-subdistrict" type="text" list="ad-sub-list" placeholder="เช่น ในเมือง"><datalist id="ad-sub-list"></datalist></label>' +
      '<label class="full"><span>ที่อยู่</span><input id="ad-address" type="text" placeholder="บ้านเลขที่ ถนน ซอย"></label>' +
      '<label><span>เบอร์โทรศัพท์</span><input id="ad-phone" type="tel" placeholder="เช่น 081-234-5678"></label>' +
      '<label><span>เวลาเปิด-ปิด</span><input id="ad-hours" type="text" placeholder="เช่น 09:00 - 20:00"></label>' +
      '<label><span>สถานะเปิดให้บริการ</span><select id="ad-open"><option value="">ยังไม่ระบุ</option><option value="open">เปิดให้บริการ</option><option value="closed">ปิดให้บริการ</option></select></label>' +
      '<label><span>ราคาต่ำสุด (บาท)</span><input id="ad-price-min" type="number" min="0" step="1" placeholder="0"></label>' +
      '<label><span>ราคาสูงสุด (บาท)</span><input id="ad-price-max" type="number" min="0" step="1" placeholder="0"></label>' +
      '<label><span>ละติจูด</span><input id="ad-lat" type="number" step="any" placeholder="เช่น 13.7563"></label>' +
      '<label><span>ลองจิจูด</span><input id="ad-lng" type="number" step="any" placeholder="เช่น 100.5018"></label>' +
      '<div class="full"><button type="button" class="btn btn-outline btn-sm" id="ad-geo">ใช้ตำแหน่งปัจจุบันของฉัน</button> <span class="help-text">หากไม่ทราบพิกัด สามารถเว้นว่างได้ ระบบจะไม่สร้างพิกัดให้เอง</span></div>' +
      '<label class="full"><span>รายละเอียดร้าน</span><textarea id="ad-about" rows="3" maxlength="1500" placeholder="แนะนำร้าน จุดเด่น และข้อมูลที่ควรรู้"></textarea></label>' +
      '<label class="full"><span>ภาพร้าน (ไม่บังคับ)</span><input id="ad-cover" type="file" accept="image/*"><span class="help-text">ระบบจะย่อขนาดรูปก่อนบันทึก</span><div class="upload-preview" id="ad-cover-preview"></div></label>' +
      '<label class="full"><span>ภาพอาหารหรือภาพร้านเพิ่มเติม (ไม่บังคับ สูงสุด 5 รูป)</span><input id="ad-images" type="file" accept="image/*" multiple><div class="upload-preview" id="ad-images-preview"></div></label>' +
      "</div></fieldset>" +
      '<fieldset><legend>ข้อมูลการรับรองฮาลาล (ถ้ามี)</legend>' +
      '<p class="help-text">กรอกข้อมูลตามเอกสารจริงเท่านั้น ระบบจะแสดงสถานะ "อยู่ระหว่างการตรวจสอบ" จนกว่าผู้ดูแลจะตรวจสอบ ไม่สามารถตั้งสถานะ Certified ได้เอง</p>' +
      '<div class="form-grid">' +
      '<label><span>หน่วยงานผู้ออกใบรับรอง</span><input id="ad-cert-issuer" type="text" placeholder="เช่น หน่วยงานที่ออกเอกสารจริง"></label>' +
      '<label><span>เลขที่ใบรับรอง</span><input id="ad-cert-no" type="text" placeholder="เลขที่ปรากฏบนเอกสาร"></label>' +
      '<label><span>วันที่ออกใบรับรอง</span><input id="ad-cert-from" type="date"></label>' +
      '<label><span>วันหมดอายุ</span><input id="ad-cert-until" type="date"></label>' +
      '<label class="full"><span>เอกสารประกอบ (รูปภาพหรือ PDF ไม่เกิน 1 MB)</span><input id="ad-cert-doc" type="file" accept="image/*,application/pdf"><span class="help-text" id="ad-doc-name"></span></label>' +
      "</div></fieldset>" +
      '<p class="note" id="add-msg"></p>' +
      '<div class="btn-row"><button type="submit" class="btn btn-primary" id="add-submit">ส่งข้อมูลร้านเพื่อรอตรวจสอบ</button><a class="btn btn-ghost" href="#/explore">ยกเลิก</a></div>' +
      "</form>";

    byId("ad-cover").addEventListener("change", (e) => filePreviewHTML(e.target, byId("ad-cover-preview")));
    byId("ad-images").addEventListener("change", (e) => filePreviewHTML(e.target, byId("ad-images-preview")));
    byId("ad-province").addEventListener("change", async () => {
      const prov = byId("ad-province").value;
      try {
        const data = await api("/api/areas?province=" + encodeURIComponent(prov));
        byId("ad-district-list").innerHTML = (data.districts || []).map((d) => '<option value="' + esc(d) + '">').join("");
        byId("ad-sub-list").innerHTML = "";
      } catch {}
    });
    byId("ad-district").addEventListener("change", async () => {
      const prov = byId("ad-province").value;
      const dist = byId("ad-district").value.trim();
      if (!dist) return;
      try {
        const data = await api("/api/areas?province=" + encodeURIComponent(prov) + "&district=" + encodeURIComponent(dist));
        byId("ad-sub-list").innerHTML = (data.subdistricts || []).map((s) => '<option value="' + esc(s) + '">').join("");
      } catch {}
    });
    byId("ad-geo").addEventListener("click", async () => {
      try {
        const c = await getPosition();
        byId("ad-lat").value = c.lat;
        byId("ad-lng").value = c.lng;
        toast("เติมพิกัดจากตำแหน่งปัจจุบันแล้ว");
      } catch (err) {
        toast(err.message);
      }
    });
    byId("ad-cert-doc").addEventListener("change", (e) => {
      const f = e.target.files && e.target.files[0];
      byId("ad-doc-name").textContent = f ? "เลือกไฟล์: " + f.name + " (" + Math.round(f.size / 1024) + " KB)" : "";
    });

    byId("add-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = byId("add-msg");
      msg.className = "note error";
      msg.textContent = "";
      const btn = byId("add-submit");
      const name = byId("ad-name").value.trim();
      const categoryIds = Array.from(document.querySelectorAll('#add-form input[name="category_ids"]:checked')).map((c) => Number(c.value));
      if (!name) {
        msg.textContent = "กรุณากรอกชื่อร้านอาหาร";
        return;
      }
      if (!categoryIds.length) {
        msg.textContent = "กรุณาเลือกประเภทอาหารอย่างน้อย 1 ประเภท";
        return;
      }
      btn.disabled = true;
      btn.textContent = "กำลังส่งข้อมูล...";
      try {
        const coverFile = byId("ad-cover").files[0];
        const cover = coverFile ? await compressImageFile(coverFile, 1200, 650000) : "";
        const images = [];
        for (const f of Array.from(byId("ad-images").files || []).slice(0, 5)) {
          images.push(await compressImageFile(f, 1000, 460000));
        }
        const docFile = byId("ad-cert-doc").files[0];
        const certDocument = docFile ? await docFileToData(docFile, 1000000) : "";
        const body = {
          name: name,
          category_ids: categoryIds,
          province: byId("ad-province").value,
          district: byId("ad-district").value.trim(),
          subdistrict: byId("ad-subdistrict").value.trim(),
          address: byId("ad-address").value.trim(),
          phone: byId("ad-phone").value.trim(),
          hours: byId("ad-hours").value.trim(),
          open_status: byId("ad-open").value,
          price_min: byId("ad-price-min").value,
          price_max: byId("ad-price-max").value,
          lat: byId("ad-lat").value,
          lng: byId("ad-lng").value,
          about: byId("ad-about").value.trim(),
          cover_image: cover,
          images: images,
          cert_issuer: byId("ad-cert-issuer").value.trim(),
          cert_no: byId("ad-cert-no").value.trim(),
          cert_valid_from: byId("ad-cert-from").value,
          cert_valid_until: byId("ad-cert-until").value,
          cert_document: certDocument,
        };
        await api("/api/restaurants", { method: "POST", body: body });
        el.innerHTML =
          '<div class="page-head"><h1>ส่งข้อมูลร้านอาหารเรียบร้อย</h1></div>' +
          emptyHTML("ร้านของคุณอยู่ในสถานะ Pending Approval", "ผู้ดูแลระบบจะตรวจสอบข้อมูลและเอกสารก่อนเผยแพร่ คุณสามารถติดตามสถานะและจัดการเมนูได้ที่หน้าจัดการร้านของฉัน", '<a class="btn btn-primary" href="#/owner">ไปที่จัดการร้านของฉัน</a><a class="btn btn-outline" href="#/explore">กลับไปหน้าค้นหาร้าน</a>');
        toast("ส่งข้อมูลร้านเรียบร้อย รอการตรวจสอบ");
        refreshNotifDot();
      } catch (err) {
        msg.textContent = err.message;
        btn.disabled = false;
        btn.textContent = "ส่งข้อมูลร้านเพื่อรอตรวจสอบ";
      }
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "add-retry");
    byId("add-retry").addEventListener("click", renderAdd);
  }
}

async function renderProfile() {
  const el = setPage("profile");
  if (!ME) {
    el.innerHTML = '<div class="page-head"><h1>โปรไฟล์ผู้ใช้งาน</h1></div>' + loginRequiredHTML("เข้าสู่ระบบเพื่อแก้ไขโปรไฟล์ เปลี่ยนรหัสผ่าน และจัดการบัญชีของคุณ");
    return;
  }
  const avatarHtml = ME.avatar ? '<img src="' + esc(ME.avatar) + '" alt="รูปโปรไฟล์">' : esc((ME.display_name || ME.username || "?").trim().charAt(0).toUpperCase());
  el.innerHTML =
    '<div class="page-head"><div><h1>โปรไฟล์ผู้ใช้งาน</h1><p class="page-sub">จัดการข้อมูลบัญชีและรหัสผ่านของคุณ</p></div></div>' +
    '<div class="two-col">' +
    '<form id="profile-form" class="form-card">' +
    '<div class="profile-head"><span class="avatar" id="pf-avatar-preview">' + avatarHtml + '</span><div><h2>' + esc(ME.display_name || ME.username) + '</h2><p class="rest-meta">' + esc(ROLE_LABEL[ME.role] || ME.role) + " • " + esc(ME.email || "ไม่มีอีเมล") + "</p></div></div>" +
    '<div class="form-grid">' +
    '<label class="full"><span>รูปโปรไฟล์</span><input id="pf-avatar" type="file" accept="image/*"></label>' +
    '<label class="full"><span>ชื่อที่แสดง *</span><input id="pf-display" type="text" maxlength="80" value="' + esc(ME.display_name || "") + '"></label>' +
    '<label><span>อีเมล</span><input type="email" value="' + esc(ME.email || "") + '" disabled></label>' +
    '<label><span>เบอร์โทร</span><input id="pf-phone" type="tel" maxlength="40" value="' + esc(ME.phone || "") + '"></label>' +
    '<label class="full"><span>แนะนำตัว</span><textarea id="pf-bio" rows="3" maxlength="500">' + esc(ME.bio || "") + "</textarea></label>" +
    "</div>" +
    '<p class="note" id="pf-msg"></p>' +
    '<div class="btn-row"><button type="submit" class="btn btn-primary">บันทึกโปรไฟล์</button>' +
    (ME.role === "owner" || ME.role === "admin" ? '<a class="btn btn-outline" href="#/owner">จัดการร้านของฉัน</a>' : "") +
    (ME.role === "admin" ? '<a class="btn btn-dark" href="#/admin">แดชบอร์ดผู้ดูแลระบบ</a>' : "") +
    '<a class="btn btn-ghost" href="#/favorites">ร้านโปรด</a><a class="btn btn-ghost" href="#/notifications">การแจ้งเตือน</a><button type="button" class="btn btn-danger" id="pf-logout">ออกจากระบบ</button></div>' +
    "</form>" +
    "<div>" +
    '<form id="password-form" class="form-card">' +
    "<h3>เปลี่ยนรหัสผ่าน</h3>" +
    '<label><span>รหัสผ่านปัจจุบัน</span><input id="pw-current" type="password" autocomplete="current-password"></label>' +
    '<label><span>รหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร)</span><input id="pw-new" type="password" autocomplete="new-password"></label>' +
    '<label><span>ยืนยันรหัสผ่านใหม่</span><input id="pw-confirm" type="password" autocomplete="new-password"></label>' +
    '<p class="note" id="pw-msg"></p>' +
    '<button type="submit" class="btn btn-primary">บันทึกรหัสผ่านใหม่</button>' +
    "</form>" +
    '<div class="card"><h3>ข้อมูลบัญชี</h3><ul class="info-list"><li><b>ชื่อผู้ใช้</b><span>@' + esc(ME.username) + "</span></li><li><b>สิทธิ์</b><span>" + esc(ROLE_LABEL[ME.role] || ME.role) + "</span></li><li><b>สมัครเมื่อ</b><span>" + esc(fmtDate(ME.created_at)) + "</span></li></ul></div>" +
    "</div></div>";

  byId("pf-avatar").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (f) byId("pf-avatar-preview").innerHTML = '<img src="' + URL.createObjectURL(f) + '" alt="ตัวอย่างรูปโปรไฟล์">';
  });
  byId("profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = byId("pf-msg");
    msg.className = "note error";
    msg.textContent = "";
    const displayName = byId("pf-display").value.trim();
    if (!displayName) {
      msg.textContent = "กรุณากรอกชื่อที่แสดง";
      return;
    }
    try {
      let avatar = ME.avatar || "";
      const f = byId("pf-avatar").files[0];
      if (f) avatar = await compressImageFile(f, 400, 300000);
      const data = await api("/api/profile", { method: "PUT", body: { display_name: displayName, phone: byId("pf-phone").value.trim(), bio: byId("pf-bio").value.trim(), avatar: avatar } });
      ME = data.user;
      syncAuthUI();
      toast("บันทึกโปรไฟล์เรียบร้อย");
      renderProfile();
    } catch (err) {
      msg.textContent = err.message;
    }
  });
  byId("password-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = byId("pw-msg");
    msg.className = "note error";
    const cur = byId("pw-current").value;
    const next = byId("pw-new").value;
    const conf = byId("pw-confirm").value;
    if (!cur || !next) {
      msg.textContent = "กรุณากรอกรหัสผ่านปัจจุบันและรหัสผ่านใหม่";
      return;
    }
    if (next !== conf) {
      msg.textContent = "รหัสผ่านใหม่และยืนยันรหัสผ่านไม่ตรงกัน";
      return;
    }
    try {
      await api("/api/profile/password", { method: "PUT", body: { current_password: cur, new_password: next } });
      msg.className = "note success";
      msg.textContent = "เปลี่ยนรหัสผ่านเรียบร้อย";
      byId("pw-current").value = "";
      byId("pw-new").value = "";
      byId("pw-confirm").value = "";
    } catch (err) {
      msg.textContent = err.message;
    }
  });
  byId("pf-logout").addEventListener("click", logout);
}

function ownerRestaurantHTML(r) {
  const menuHtml = (r.menus || []).length
    ? r.menus
        .map(
          (m) =>
            '<div class="admin-item" style="margin-bottom:0.6rem">' +
            '<div class="admin-item-head"><div><h3>' + esc(m.name) + ' <span class="badge ' + (m.available ? "badge-certified" : "badge-expired") + '">' + (m.available ? "พร้อมจำหน่าย" : "ไม่พร้อมจำหน่าย") + "</span></h3>" +
            '<p class="rest-meta">' + esc(m.category_name || "ไม่ระบุหมวดหมู่") + " • ฿" + m.price + "</p>" +
            (m.description ? '<p class="rest-desc">' + esc(m.description) + "</p>" : "") +
            "</div></div>" +
            '<details class="details-card" style="margin:0.5rem 0 0"><summary>แก้ไขเมนู</summary>' +
            '<form data-owner-action="menu-edit" data-menu-id="' + m.id + '" class="form-grid" style="margin-top:0.6rem">' +
            '<label><span>ชื่อเมนู *</span><input name="name" type="text" value="' + esc(m.name) + '" required></label>' +
            '<label><span>ราคา</span><input name="price" type="number" min="0" step="0.01" value="' + m.price + '"></label>' +
            '<label><span>หมวดหมู่เมนู</span><select name="category_id">' + foodCategoryOptions(m.category_id) + "</select></label>" +
            '<label class="inline-check"><input type="checkbox" name="available"' + (m.available ? " checked" : "") + "> พร้อมจำหน่าย</label>" +
            '<label class="full"><span>คำอธิบาย</span><textarea name="description" rows="2">' + esc(m.description || "") + "</textarea></label>" +
            '<label class="full"><span>เปลี่ยนภาพเมนู (ไม่บังคับ)</span><input name="image" type="file" accept="image/*"></label>' +
            '<div class="full btn-row"><button type="submit" class="btn btn-primary btn-sm">บันทึกเมนู</button><button type="button" class="btn btn-danger btn-sm" data-owner-action="menu-delete" data-menu-id="' + m.id + '">ลบเมนู</button></div>' +
            "</form></details></div>"
        )
        .join("")
    : '<p class="note">ยังไม่มีข้อมูลเมนูอาหาร เพิ่มเมนูแรกได้จากฟอร์มด้านล่าง</p>';

  const imageHtml = (r.images || []).length
    ? r.images
        .map((im) => '<div style="display:inline-block;margin:0 0.4rem 0.4rem 0"><img src="' + esc(im.image) + '" alt="' + esc(im.caption || "ภาพร้าน " + r.name) + '" style="width:86px;height:86px;object-fit:cover;border-radius:10px;border:1px solid var(--border);cursor:zoom-in" data-lightbox="' + esc(im.image) + '"><button type="button" class="btn btn-danger btn-sm" data-owner-action="image-delete" data-rest-id="' + r.id + '" data-image-id="' + im.id + '" style="display:block;margin-top:0.2rem;width:100%">ลบภาพ</button></div>')
        .join("")
    : '<p class="note">ยังไม่มีภาพเพิ่มเติม</p>';

  const provinceOpts = (META && META.provinces ? META.provinces : []).map((p) => '<option value="' + esc(p.name_th) + '"' + (p.name_th === r.province ? " selected" : "") + ">" + esc(p.name_th) + "</option>").join("");
  const revHtml = (r.reviews || []).length
    ? r.reviews.map((rv) => '<div class="review-item"><div class="review-head"><span class="review-user">' + esc(rv.display_name || "ผู้ใช้") + '</span><span class="stars">' + starsText(rv.rating) + '</span></div><p class="review-text">' + esc(rv.comment || "(ไม่มีข้อความ)") + '</p><p class="review-date">' + esc(fmtDate(rv.created_at)) + "</p></div>").join("")
    : '<p class="note">ยังไม่มีรีวิวสำหรับร้านนี้</p>';

  return (
    '<article class="admin-item ' + esc(r.moderation_status) + '" data-owner-rest="' + r.id + '">' +
    '<div class="admin-item-head"><div><h3>' + esc(r.name) + "</h3>" +
    '<p class="rest-meta">' + esc(r.province) + (r.district ? " • " + esc(r.district) : "") + (r.subdistrict ? " • " + esc(r.subdistrict) : "") + "</p></div>" +
    '<div class="badge-row">' + modBadge(r.moderation_status) + halalBadge(r.halal_status) + "</div></div>" +
    (r.moderation_status === "rejected" && r.rejected_reason ? '<p class="note error">เหตุผลที่ถูกปฏิเสธ: ' + esc(r.rejected_reason) + "</p>" : "") +
    '<div class="action-bar">' + (r.approved ? '<a class="btn btn-outline btn-sm" href="#/restaurant/' + r.id + '">ดูหน้าสาธารณะ</a>' : '<span class="badge badge-pending">ยังไม่เผยแพร่บนหน้าสาธารณะ</span>') + "</div>" +
    '<details class="details-card" open><summary>ข้อมูลร้านและรูปภาพ</summary>' +
    '<form data-owner-action="restaurant-edit" data-rest-id="' + r.id + '" class="form-grid" style="margin-top:0.7rem">' +
    '<label><span>ชื่อร้าน *</span><input name="name" type="text" value="' + esc(r.name) + '" required></label>' +
    '<label><span>จังหวัด *</span><select name="province">' + provinceOpts + "</select></label>" +
    '<label><span>อำเภอ/เขต</span><input name="district" type="text" value="' + esc(r.district || "") + '"></label>' +
    '<label><span>ตำบล/แขวง</span><input name="subdistrict" type="text" value="' + esc(r.subdistrict || "") + '"></label>' +
    '<label class="full"><span>ที่อยู่</span><input name="address" type="text" value="' + esc(r.address || "") + '"></label>' +
    '<label><span>เบอร์โทร</span><input name="phone" type="tel" value="' + esc(r.phone || "") + '"></label>' +
    '<label><span>เวลาเปิด-ปิด</span><input name="hours" type="text" value="' + esc(r.hours || "") + '"></label>' +
    '<label><span>สถานะเปิดให้บริการ</span><select name="open_status"><option value=""' + (!r.open_status ? " selected" : "") + '>ยังไม่ระบุ</option><option value="open"' + (r.open_status === "open" ? " selected" : "") + '>เปิดให้บริการ</option><option value="closed"' + (r.open_status === "closed" ? " selected" : "") + '>ปิดให้บริการ</option></select></label>' +
    '<label><span>ราคาต่ำสุด (บาท)</span><input name="price_min" type="number" min="0" step="1" value="' + (r.price_min || "") + '"></label>' +
    '<label><span>ราคาสูงสุด (บาท)</span><input name="price_max" type="number" min="0" step="1" value="' + (r.price_max || "") + '"></label>' +
    '<label><span>ละติจูด</span><input name="lat" type="number" step="any" value="' + (typeof r.lat === "number" ? r.lat : "") + '"></label>' +
    '<label><span>ลองจิจูด</span><input name="lng" type="number" step="any" value="' + (typeof r.lng === "number" ? r.lng : "") + '"></label>' +
    '<div class="full"><button type="button" class="btn btn-outline btn-sm" data-owner-action="geo-fill">ใช้ตำแหน่งปัจจุบัน</button></div>' +
    '<div class="full"><span class="help-text">ประเภทอาหาร</span><div class="check-grid">' + categoryChecks((r.categories || []).map((c) => c.id)) + "</div></div>" +
    '<label class="full"><span>รายละเอียดร้าน</span><textarea name="about" rows="2">' + esc(r.about || "") + "</textarea></label>" +
    '<label class="full"><span>เปลี่ยนภาพร้าน (ไม่บังคับ)</span><input name="cover_image" type="file" accept="image/*"></label>' +
    '<div class="full"><button type="submit" class="btn btn-primary btn-sm">บันทึกข้อมูลร้าน</button></div>' +
    '<p class="note full">หากแก้ไขชื่อ จังหวัด พื้นที่ หรือพิกัด ร้านจะกลับไปรอการตรวจสอบอีกครั้ง</p>' +
    "</form>" +
    '<h3 style="margin-top:1rem">ภาพร้านเพิ่มเติม</h3><div class="upload-preview">' + imageHtml + "</div>" +
    '<form data-owner-action="image-add" data-rest-id="' + r.id + '" class="inline-form"><label><span>เพิ่มภาพร้าน</span><input name="image" type="file" accept="image/*" required></label><label><span>คำบรรยาย</span><input name="caption" type="text" maxlength="200"></label><button type="submit" class="btn btn-primary btn-sm">เพิ่มภาพ</button></form>' +
    "</details>" +
    '<details class="details-card" open><summary>เมนูอาหาร (' + ((r.menus || []).length) + ")</summary>" +
    menuHtml +
    '<form data-owner-action="menu-add" data-rest-id="' + r.id + '" class="form-grid" style="margin-top:0.8rem;border-top:1px solid var(--border);padding-top:0.8rem">' +
    '<label><span>ชื่อเมนูใหม่ *</span><input name="name" type="text" required placeholder="เช่น ข้าวมันไก่"></label>' +
    '<label><span>ราคา (บาท)</span><input name="price" type="number" min="0" step="0.01" placeholder="0"></label>' +
    '<label><span>หมวดหมู่เมนู</span><select name="category_id">' + foodCategoryOptions("") + "</select></label>" +
    '<label class="inline-check"><input type="checkbox" name="available" checked> พร้อมจำหน่าย</label>' +
    '<label class="full"><span>คำอธิบาย</span><textarea name="description" rows="2" placeholder="รายละเอียดเมนู"></textarea></label>' +
    '<label class="full"><span>ภาพเมนู (ไม่บังคับ)</span><input name="image" type="file" accept="image/*"></label>' +
    '<div class="full"><button type="submit" class="btn btn-primary btn-sm">เพิ่มเมนู</button></div></form>' +
    "</details>" +
    '<details class="details-card" open><summary>ข้อมูลการรับรองฮาลาล</summary>' +
    '<div class="badge-row" style="margin:0.6rem 0">' + halalBadge(r.halal_status) + "</div>" +
    (r.halal && r.halal.reject_reason ? '<p class="note error">เหตุผลที่เอกสารถูกปฏิเสธ: ' + esc(r.halal.reject_reason) + "</p>" : "") +
    '<p class="note">สถานะ Certified ต้องได้รับการตรวจสอบและอนุมัติจากผู้ดูแลระบบเท่านั้น เจ้าของร้านไม่สามารถเปลี่ยนสถานะเองได้</p>' +
    '<form data-owner-action="cert-submit" data-rest-id="' + r.id + '" class="form-grid">' +
    '<label><span>หน่วยงานผู้ออกใบรับรอง</span><input name="issuer" type="text" value="' + esc((r.halal && r.halal.issuer) || "") + '"></label>' +
    '<label><span>เลขที่ใบรับรอง</span><input name="cert_no" type="text" value="' + esc((r.halal && r.halal.cert_no) || "") + '"></label>' +
    '<label><span>วันที่ออกใบรับรอง</span><input name="valid_from" type="date" value="' + esc(((r.halal && r.halal.valid_from) || "").slice(0, 10)) + '"></label>' +
    '<label><span>วันหมดอายุ</span><input name="valid_until" type="date" value="' + esc(((r.halal && r.halal.valid_until) || "").slice(0, 10)) + '"></label>' +
    '<label class="full"><span>เอกสารประกอบ (รูปภาพหรือ PDF ไม่เกิน 1 MB)</span><input name="document_image" type="file" accept="image/*,application/pdf"></label>' +
    '<div class="full">' + (r.halal && r.halal.document_image ? '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + esc(r.halal.document_image) + '">ดูเอกสารที่ส่งไว้</a>' : '<span class="help-text">ยังไม่ได้ส่งเอกสาร</span>') + "</div>" +
    '<div class="full btn-row"><button type="submit" class="btn btn-primary btn-sm">ส่งเอกสารเพื่อตรวจสอบ</button><button type="button" class="btn btn-outline btn-sm" data-owner-action="geo-fill">ใช้ตำแหน่งปัจจุบัน</button></div>' +
    "</form></details>" +
    '<details class="details-card"><summary>รีวิวของร้าน</summary>' + revHtml + "</details>" +
    "</article>"
  );
}

async function renderOwner() {
  const el = setPage("owner");
  if (!ME) {
    el.innerHTML = '<div class="page-head"><h1>จัดการร้านของฉัน</h1></div>' + loginRequiredHTML("เข้าสู่ระบบเพื่อจัดการข้อมูลร้าน เมนู และเอกสารรับรองฮาลาลของคุณ");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลดข้อมูลร้านของคุณ...");
  try {
    await ensureMeta();
    const list = await api("/api/owner/restaurants");
    el.innerHTML =
      '<div class="page-head"><div><h1>จัดการร้านของฉัน</h1><p class="page-sub">จัดการข้อมูลร้าน เมนู รูปภาพ และส่งเอกสารฮาลาลเพื่อรอตรวจสอบ</p></div></div>' +
      '<p class="note">สถานะ Certified ต้องได้รับการอนุมัติจากผู้ดูแลระบบเท่านั้น</p>' +
      '<div class="action-bar"><a class="btn btn-primary" href="#/add">เพิ่มร้านอาหารใหม่</a></div>' +
      (list.length ? '<div class="list-stack">' + list.map(ownerRestaurantHTML).join("") + "</div>" : emptyHTML("คุณยังไม่มีร้านอาหารในระบบ", "เสนอเพิ่มร้านอาหารเพื่อให้ผู้ดูแลตรวจสอบและอนุมัติ ก่อนหน้านี้คุณยังไม่ได้รับสิทธิ์เจ้าของร้านจนกว่าจะผ่านการอนุมัติ", '<a class="btn btn-primary" href="#/add">เพิ่มร้านอาหาร</a>'));

    el.onclick = async (e) => {
      const geoBtn = e.target.closest('[data-owner-action="geo-fill"]');
      if (geoBtn) {
        const form = geoBtn.closest("form");
        if (!form) return;
        try {
          const c = await getPosition();
          const latInput = form.querySelector('[name="lat"]');
          const lngInput = form.querySelector('[name="lng"]');
          if (latInput) latInput.value = c.lat;
          if (lngInput) lngInput.value = c.lng;
          toast("เติมพิกัดจากตำแหน่งปัจจุบันแล้ว");
        } catch (err) {
          toast(err.message);
        }
        return;
      }
      const delMenu = e.target.closest('[data-owner-action="menu-delete"]');
      if (delMenu) {
        if (!window.confirm("ลบเมนูอาหารรายการนี้?")) return;
        try {
          await api("/api/owner/menus/" + delMenu.dataset.menuId, { method: "DELETE" });
          toast("ลบเมนูแล้ว");
          renderOwner();
        } catch (err) {
          toast(err.message);
        }
        return;
      }
      const delImg = e.target.closest('[data-owner-action="image-delete"]');
      if (delImg) {
        if (!window.confirm("ลบภาพนี้ออกจากร้าน?")) return;
        try {
          await api("/api/owner/restaurants/" + delImg.dataset.restId + "/images/" + delImg.dataset.imageId, { method: "DELETE" });
          toast("ลบภาพแล้ว");
          renderOwner();
        } catch (err) {
          toast(err.message);
        }
      }
    };

    el.onsubmit = async (e) => {
      const form = e.target.closest("form[data-owner-action]");
      if (!form) return;
      e.preventDefault();
      const action = form.dataset.ownerAction;
      const restId = form.dataset.restId;
      try {
        if (action === "restaurant-edit") {
          const body = {
            name: form.querySelector('[name="name"]').value.trim(),
            province: form.querySelector('[name="province"]').value,
            district: form.querySelector('[name="district"]').value.trim(),
            subdistrict: form.querySelector('[name="subdistrict"]').value.trim(),
            address: form.querySelector('[name="address"]').value.trim(),
            phone: form.querySelector('[name="phone"]').value.trim(),
            hours: form.querySelector('[name="hours"]').value.trim(),
            open_status: form.querySelector('[name="open_status"]').value,
            price_min: form.querySelector('[name="price_min"]').value,
            price_max: form.querySelector('[name="price_max"]').value,
            lat: form.querySelector('[name="lat"]').value,
            lng: form.querySelector('[name="lng"]').value,
            about: form.querySelector('[name="about"]').value.trim(),
            category_ids: Array.from(form.querySelectorAll('input[name="category_ids"]:checked')).map((c) => Number(c.value)),
          };
          const coverFile = form.querySelector('[name="cover_image"]').files[0];
          if (coverFile) body.cover_image = await compressImageFile(coverFile, 1200, 650000);
          const res = await api("/api/owner/restaurants/" + restId, { method: "PUT", body: body });
          toast(res.major_changed ? "บันทึกแล้ว ร้านจะรอการตรวจสอบอีกครั้ง" : "บันทึกข้อมูลร้านแล้ว");
          renderOwner();
        } else if (action === "menu-add") {
          const body = {
            name: form.querySelector('[name="name"]').value.trim(),
            price: form.querySelector('[name="price"]').value,
            category_id: form.querySelector('[name="category_id"]').value,
            available: form.querySelector('[name="available"]').checked,
            description: form.querySelector('[name="description"]').value.trim(),
          };
          const f = form.querySelector('[name="image"]').files[0];
          if (f) body.image = await compressImageFile(f, 800, 360000);
          await api("/api/owner/restaurants/" + restId + "/menus", { method: "POST", body: body });
          toast("เพิ่มเมนูแล้ว");
          renderOwner();
        } else if (action === "menu-edit") {
          const body = {
            name: form.querySelector('[name="name"]').value.trim(),
            price: form.querySelector('[name="price"]').value,
            category_id: form.querySelector('[name="category_id"]').value,
            available: form.querySelector('[name="available"]').checked,
            description: form.querySelector('[name="description"]').value.trim(),
          };
          const f = form.querySelector('[name="image"]').files[0];
          if (f) body.image = await compressImageFile(f, 800, 360000);
          await api("/api/owner/menus/" + form.dataset.menuId, { method: "PUT", body: body });
          toast("บันทึกเมนูแล้ว");
          renderOwner();
        } else if (action === "image-add") {
          const f = form.querySelector('[name="image"]').files[0];
          if (!f) return toast("กรุณาเลือกรูปภาพ");
          const image = await compressImageFile(f, 1000, 460000);
          await api("/api/owner/restaurants/" + restId + "/images", { method: "POST", body: { image: image, caption: form.querySelector('[name="caption"]').value.trim() } });
          toast("เพิ่มภาพร้านแล้ว");
          renderOwner();
        } else if (action === "cert-submit") {
          const f = form.querySelector('[name="document_image"]').files[0];
          const body = {
            issuer: form.querySelector('[name="issuer"]').value.trim(),
            cert_no: form.querySelector('[name="cert_no"]').value.trim(),
            valid_from: form.querySelector('[name="valid_from"]').value,
            valid_until: form.querySelector('[name="valid_until"]').value,
          };
          if (f) body.document_image = await docFileToData(f, 1000000);
          await api("/api/owner/restaurants/" + restId + "/cert", { method: "POST", body: body });
          toast("ส่งเอกสารแล้ว อยู่ระหว่างการตรวจสอบ");
          renderOwner();
        }
      } catch (err) {
        toast(err.message);
      }
    };
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "owner-retry");
    byId("owner-retry").addEventListener("click", renderOwner);
  }
}

async function renderRestaurant(id) {
  const el = setPage("restaurant");
  el.innerHTML = loadingHTML("กำลังโหลดรายละเอียดร้าน...");
  try {
    const q = new URLSearchParams();
    if (COORDS) {
      q.set("lat", COORDS.lat);
      q.set("lng", COORDS.lng);
    }
    const data = await api("/api/restaurants/" + id + (q.toString() ? "?" + q.toString() : ""));
    const r = data.restaurant;
    const halal = data.halal || r.halal || {};
    const images = data.images || [];
    const galleryImages = [];
    if (r.cover_image) galleryImages.push(r.cover_image);
    images.forEach((im) => galleryImages.push(im.image));
    const mainImg = galleryImages[0];
    const sideImgs = galleryImages.slice(1, 5);
    const dist = typeof r.distance === "number" ? '<span class="badge badge-info">ห่าง ' + r.distance + " กม.</span>" : "";
    const navigateHtml =
      typeof r.lat === "number" && typeof r.lng === "number"
        ? '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + r.lat + "," + r.lng + '">นำทางไปยังร้าน</a>'
        : '<button type="button" class="btn btn-outline btn-sm" disabled>ยังไม่มีข้อมูลพิกัดสำหรับนำทาง</button>';
    const menusHtml = (data.menus || []).length
      ? (data.menus || [])
          .map(
            (m) =>
              '<div class="menu-item">' +
              '<div class="menu-thumb">' + (m.image ? '<img src="' + esc(m.image) + '" alt="ภาพเมนู ' + esc(m.name) + '" data-lightbox="' + esc(m.image) + '">' : "ยังไม่มีภาพ") + "</div>" +
              '<div class="menu-info"><h4><span data-raw>' + esc(m.name) + '</span>' + (m.available ? ' <span class="badge badge-certified">พร้อมจำหน่าย</span>' : ' <span class="badge badge-expired">ไม่พร้อมจำหน่าย</span>') + "</h4>" +
              (m.category_name ? '<p>' + esc(m.category_name) + "</p>" : "") +
              (m.description ? '<p data-raw>' + esc(m.description) + "</p>" : '<p>ยังไม่มีคำอธิบายเมนู</p>') +
              (m.source_name || m.source_url ? '<p>ที่มา: ' + (m.source_url && /^https?:\/\//.test(m.source_url) ? '<a href="' + esc(m.source_url) + '" target="_blank" rel="noopener">' + esc(m.source_name || "แหล่งข้อมูล") + "</a>" : esc(m.source_name || "แหล่งข้อมูล")) + "</p>" : "") +
              '<p class="menu-price">' + (m.price > 0 ? "฿" + m.price : "ยังไม่ระบุราคา") + "</p></div></div>"
          )
          .join("")
      : '<p class="note">ยังไม่มีข้อมูลเมนูอาหารของร้านนี้</p>';

    let halalDetails = "";
    if (r.halal_status === "verified") {
      halalDetails =
        '<ul class="info-list"><li><b>หน่วยงานผู้ออก</b><span>' + esc(halal.issuer || "ยังไม่มีข้อมูล") + "</span></li>" +
        "<li><b>เลขที่ใบรับรอง</b><span>" + esc(halal.cert_no || "ยังไม่มีข้อมูล") + "</span></li>" +
        "<li><b>วันที่ออก</b><span>" + esc(halal.valid_from || "ยังไม่มีข้อมูล") + "</span></li>" +
        "<li><b>วันหมดอายุ</b><span>" + esc(halal.valid_until || "ไม่มีข้อมูลวันหมดอายุ") + "</span></li>" +
        "<li><b>ตรวจสอบล่าสุด</b><span>" + esc(fmtDate(halal.verified_at)) + " โดย " + esc(halal.verified_by || "ผู้ดูแลระบบ") + "</span></li></ul>" +
        (halal.document_image ? '<a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + esc(halal.document_image) + '">ดูเอกสารประกอบ</a>' : '<p class="note">ยังไม่มีเอกสารประกอบที่เปิดเผย</p>');
    } else if (r.halal_status === "pending") {
      halalDetails =
        '<p class="note warn">อยู่ระหว่างการตรวจสอบข้อมูล</p>' +
        '<ul class="info-list"><li><b>หน่วยงานที่แจ้ง</b><span>' + esc(halal.issuer || "ยังไม่มีข้อมูล") + "</span></li><li><b>เลขที่แจ้ง</b><span>" + esc(halal.cert_no || "ยังไม่มีข้อมูล") + "</span></li><li><b>วันที่ออก</b><span>" + esc(halal.valid_from || "ยังไม่มีข้อมูล") + "</span></li><li><b>วันหมดอายุ</b><span>" + esc(halal.valid_until || "ยังไม่มีข้อมูล") + "</span></li></ul>";
    } else if (r.halal_status === "expired") {
      halalDetails = '<p class="note error">ใบรับรองหมดอายุแล้ว' + (halal.valid_until ? " เมื่อวันที่ " + esc(halal.valid_until) : "") + " ควรตรวจสอบกับร้านหรือหน่วยงานผู้ออกใบรับรองก่อนใช้บริการ</p>";
    } else {
      halalDetails = '<p class="note">ยังไม่มีข้อมูลยืนยันสถานะการรับรองฮาลาล</p>';
    }
    if (halal.reject_reason) halalDetails += '<p class="note error">เหตุผลที่เอกสารถูกปฏิเสธ: ' + esc(halal.reject_reason) + "</p>";

    const reviewsHtml = (data.reviews || []).length
      ? data.reviews
          .map(
            (rv) =>
              '<div class="review-item"><div class="review-head"><div class="review-user"><span class="avatar avatar-sm">' + esc((rv.display_name || "U").charAt(0).toUpperCase()) + '</span><span data-raw>' + esc(rv.display_name || "ผู้ใช้") + '</span><span class="review-date">' + esc(fmtDate(rv.created_at)) + '</span></div><div><span class="stars" aria-label="' + rv.rating + ' จาก 5 ดาว">' + starsText(rv.rating) + "</span>" +
              (ME && rv.user_id === ME.id ? ' <button type="button" class="btn btn-danger btn-sm" data-del-review="' + rv.id + '">ลบรีวิว</button>' : "") +
              (ME && rv.user_id !== ME.id ? ' <a class="btn btn-ghost btn-sm" href="#/report?review=' + rv.id + '">รายงานรีวิว</a>' : "") +
              "</div></div>" +
              '<p class="review-text" data-raw>' + esc(rv.comment || "(ไม่มีข้อความ)") + "</p>" +
              ((rv.images || []).length ? '<div class="review-images">' + rv.images.map((im) => '<img src="' + esc(im) + '" alt="ภาพประกอบรีวิว" data-lightbox="' + esc(im) + '">').join("") + "</div>" : "") +
              "</div>"
          )
          .join("")
      : '<p class="note">ยังไม่มีรีวิวสำหรับร้านนี้</p>';

    let reviewFormHtml = "";
    if (!ME) {
      reviewFormHtml = '<p class="note"><a href="#/login">เข้าสู่ระบบ</a> เพื่อเขียนรีวิวและเพิ่มภาพประกอบ</p>';
    } else if (r.is_owner) {
      reviewFormHtml = '<p class="note">เจ้าของร้านไม่สามารถรีวิวร้านของตนเองได้</p>';
    } else {
      reviewFormHtml =
        '<form id="review-form" class="form-card" style="margin-top:0.8rem">' +
        "<h3>เขียนรีวิวร้านนี้</h3>" +
        (data.my_review_id ? '<p class="note">คุณเคยรีวิวร้านนี้แล้ว ระบบจำกัดการรีวิวซ้ำภายใน 24 ชั่วโมง</p>' : "") +
        '<div class="form-grid">' +
        '<label><span>คะแนน *</span><select id="rev-rating"><option value="5">5 ดาว</option><option value="4">4 ดาว</option><option value="3">3 ดาว</option><option value="2">2 ดาว</option><option value="1">1 ดาว</option></select></label>' +
        '<label><span>ภาพประกอบ (ไม่บังคับ สูงสุด 3 รูป)</span><input id="rev-images" type="file" accept="image/*" multiple></label>' +
        '<label class="full"><span>ความคิดเห็น</span><textarea id="rev-comment" rows="3" maxlength="1000" placeholder="เล่าประสบการณ์ของคุณกับร้านนี้"></textarea></label>' +
        "</div>" +
        '<p class="note" id="rev-msg"></p>' +
        '<button type="submit" class="btn btn-primary" id="rev-submit">ส่งรีวิว</button>' +
        "</form>";
    }

    el.innerHTML =
      '<div class="action-bar"><button type="button" class="btn btn-ghost btn-sm" id="detail-back">ย้อนกลับ</button><a class="btn btn-ghost btn-sm" href="#/explore">ค้นหาร้านอื่น</a></div>' +
      '<div class="detail-gallery"><div class="gallery-main">' + (mainImg ? '<img src="' + esc(mainImg) + '" alt="ภาพร้าน ' + esc(r.name) + '" data-lightbox="' + esc(mainImg) + '">' : "ยังไม่มีภาพร้าน") + "</div>" +
      (sideImgs.length ? '<div class="gallery-side">' + sideImgs.map((im) => '<div><img src="' + esc(im) + '" alt="ภาพเพิ่มเติมของ ' + esc(r.name) + '" data-lightbox="' + esc(im) + '"></div>').join("") + "</div>" : "") +
      "</div>" +
      '<div class="detail-layout"><div>' +
      '<div class="detail-card"><div class="badge-row">' + halalBadge(r.halal_status) + categoryBadges(r.categories) + openBadge(r.open_status) + dist + "</div>" +
      '<h1 data-raw>' + esc(r.name) + "</h1>" +
      '<div class="rating-line">' + ratingHTML(r) + "</div>" +
      '<p class="rest-meta">' + esc(r.province) + (r.district ? " • " + esc(r.district) : "") + (r.subdistrict ? " • " + esc(r.subdistrict) : "") + "</p>" +
      '<div class="action-bar">' +
      '<button type="button" class="fav-toggle' + (r.favorite ? " active" : "") + '" data-fav="' + r.id + '" aria-label="' + (r.favorite ? "ลบออกจากร้านโปรด" : "บันทึกเป็นร้านโปรด") + '" style="position:static;width:auto;border-radius:999px;padding:0.45rem 0.85rem;height:auto;font-weight:700">' + (r.favorite ? "บันทึกเป็นร้านโปรดแล้ว" : "บันทึกร้านโปรด") + "</button>" +
      '<button type="button" class="btn btn-outline btn-sm" id="detail-share">แชร์ร้าน</button>' +
      navigateHtml +
      '<a class="btn btn-ghost btn-sm" href="#/report?restaurant=' + r.id + '">แจ้งข้อมูลไม่ถูกต้อง</a>' +
      "</div></div>" +
      '<div class="detail-card"><h2>เกี่ยวกับร้าน</h2>' + (r.about ? '<p data-raw>' + esc(r.about) + "</p>" : '<p class="note">ยังไม่มีรายละเอียดร้าน</p>') +
      '<ul class="info-list">' +
      "<li><b>ที่อยู่</b><span>" + esc(r.address || "ยังไม่มีข้อมูล") + "</span></li>" +
      "<li><b>พื้นที่</b><span>" + esc(r.province) + (r.district ? " • " + esc(r.district) : "") + (r.subdistrict ? " • " + esc(r.subdistrict) : "") + "</span></li>" +
      "<li><b>เบอร์โทร</b><span>" + (r.phone ? '<a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a>" : "ยังไม่มีข้อมูล") + "</span></li>" +
      "<li><b>เวลาเปิด-ปิด</b><span>" + esc(r.hours || "ยังไม่มีข้อมูล") + "</span></li>" +
      "<li><b>สถานะเปิด-ปิด</b><span>" + (r.open_status === "open" ? "เปิดให้บริการ" : r.open_status === "closed" ? "ปิดให้บริการ" : "ยังไม่มีข้อมูล") + "</span></li>" +
      "<li><b>ช่วงราคา</b><span>" + esc(priceText(r)) + "</span></li>" +
      "<li><b>แหล่งข้อมูล</b><span>" + (r.source_url && /^https?:\/\//.test(r.source_url) ? '<a href="' + esc(r.source_url) + '" target="_blank" rel="noopener">' + esc(sourceLabel(r.source)) + "</a>" : esc(sourceLabel(r.source))) + "</span></li>" +
      "<li><b>อัปเดตล่าสุด</b><span>" + esc(fmtDate(r.updated_at)) + "</span></li>" +
      "</ul></div>" +
      '<div class="detail-card"><h2>เมนูอาหาร</h2>' + menusHtml + "</div>" +
      '<div class="detail-card"><h2>รีวิวและคะแนน (' + r.review_count + ")</h2>" + reviewsHtml + reviewFormHtml + "</div>" +
      "</div><aside>" +
      '<div class="detail-card"><h2>สถานะข้อมูลฮาลาล</h2><div class="badge-row" style="margin:0.5rem 0">' + halalBadge(r.halal_status) + "</div>" + halalDetails +
      '<p class="note warn">HALAL MEAL FOOD เป็นแพลตฟอร์มค้นหาและรวบรวมข้อมูล ไม่ใช่หน่วยงานออกใบรับรองฮาลาล ข้อมูล Certified ต้องผ่านการตรวจสอบจากผู้ดูแลระบบและมีเอกสารประกอบ ผู้ใช้ควรตรวจสอบกับหน่วยงานผู้ออกใบรับรองเมื่อจำเป็น</p></div>' +
      '<div class="detail-card"><h2>ตำแหน่งร้าน</h2>' +
      (typeof r.lat === "number" && typeof r.lng === "number"
        ? '<div id="detail-map" class="tile-map" style="height:260px" aria-label="แผนที่ตำแหน่งร้าน"></div><p class="rest-meta" style="margin-top:0.4rem">พิกัด: ' + r.lat + ", " + r.lng + "</p>"
        : '<p class="note">ยังไม่มีข้อมูลพิกัดของร้านนี้ ระบบจึงไม่แสดงตำแหน่งบนแผนที่</p>') +
      "</div></aside></div>";

    byId("detail-back").addEventListener("click", () => {
      if (window.history.length > 1) window.history.back();
      else location.hash = "#/explore";
    });
    byId("detail-share").addEventListener("click", async () => {
      const shareData = { title: r.name, text: "ร้านอาหารฮาลาล " + r.name, url: location.href };
      try {
        if (navigator.share) await navigator.share(shareData);
        else {
          await navigator.clipboard.writeText(location.href);
          toast("คัดลอกลิงก์ร้านแล้ว");
        }
      } catch {
        toast("แชร์ไม่สำเร็จ กรุณาคัดลอกลิงก์จากแถบที่อยู่");
      }
    });
    if (typeof r.lat === "number" && typeof r.lng === "number") {
      renderTileMap(byId("detail-map"), [{ id: r.id, name: r.name, lat: r.lat, lng: r.lng }], { zoom: 15, lat: r.lat, lng: r.lng, user: COORDS ? { lat: COORDS.lat, lng: COORDS.lng } : null });
    }

    el.onclick = async (e) => {
      const del = e.target.closest("[data-del-review]");
      if (del) {
        if (!window.confirm("ลบรีวิวนี้?")) return;
        try {
          await api("/api/reviews/" + del.dataset.delReview, { method: "DELETE" });
          toast("ลบรีวิวแล้ว");
          renderRestaurant(id);
        } catch (err) {
          toast(err.message);
        }
      }
    };

    const revForm = byId("review-form");
    if (revForm) {
      revForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const msg = byId("rev-msg");
        msg.className = "note error";
        msg.textContent = "";
        const btn = byId("rev-submit");
        btn.disabled = true;
        btn.textContent = "กำลังส่งรีวิว...";
        try {
          const images = [];
          for (const f of Array.from(byId("rev-images").files || []).slice(0, 3)) {
            images.push(await compressImageFile(f, 900, 360000));
          }
          await api("/api/restaurants/" + id + "/reviews", {
            method: "POST",
            body: { rating: Number(byId("rev-rating").value), comment: byId("rev-comment").value.trim(), images: images },
          });
          toast("ส่งรีวิวเรียบร้อย");
          renderRestaurant(id);
        } catch (err) {
          msg.textContent = err.message;
          btn.disabled = false;
          btn.textContent = "ส่งรีวิว";
        }
      });
    }
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "detail-retry");
    byId("detail-retry").addEventListener("click", () => renderRestaurant(id));
  }
}

async function renderNotifications() {
  const el = setPage("notifications");
  if (!ME) {
    el.innerHTML = '<div class="page-head"><h1>การแจ้งเตือน</h1></div>' + loginRequiredHTML("เข้าสู่ระบบเพื่อดูการแจ้งเตือนสถานะร้านและเอกสารของคุณ");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลดการแจ้งเตือน...");
  try {
    const data = await api("/api/notifications");
    NOTIF_UNREAD = data.unread || 0;
    syncAuthUI();
    el.innerHTML =
      '<div class="page-head"><div><h1>การแจ้งเตือน</h1><p class="page-sub">แจ้งเตือนเมื่อร้านหรือเอกสารของคุณได้รับการตรวจสอบ และการตอบกลับรายงาน</p></div></div>' +
      '<div class="action-bar">' + (data.items.length ? '<button type="button" class="btn btn-outline btn-sm" id="notif-readall">ทำเครื่องหมายว่าอ่านทั้งหมด</button>' : "") + "</div>" +
      (data.items.length
        ? '<div class="list-stack">' + data.items.map((n) => '<div class="notif-item' + (n.is_read ? "" : " unread") + '"><div class="admin-item-head"><div><h3>' + esc(n.title) + '</h3><p>' + esc(n.body || "") + '</p><span class="notif-date">' + esc(fmtDate(n.created_at)) + "</span></div>" + (!n.is_read ? '<button type="button" class="btn btn-ghost btn-sm" data-read-notif="' + n.id + '">ทำเครื่องหมายว่าอ่านแล้ว</button>' : "") + "</div></div>").join("") + "</div>"
        : emptyHTML("ยังไม่มีการแจ้งเตือน", "เมื่อมีความคืบหน้าเกี่ยวกับร้านอาหารหรือรายงานของคุณ ระบบจะแสดงที่นี่"));
    const readAll = byId("notif-readall");
    if (readAll) readAll.addEventListener("click", async () => {
      await api("/api/notifications/read-all", { method: "PUT" });
      toast("ทำเครื่องหมายว่าอ่านทั้งหมดแล้ว");
      renderNotifications();
    });
    el.querySelectorAll("[data-read-notif]").forEach((b) => b.addEventListener("click", async () => {
      await api("/api/notifications/" + b.dataset.readNotif + "/read", { method: "PUT" });
      renderNotifications();
    }));
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "notif-retry");
    byId("notif-retry").addEventListener("click", renderNotifications);
  }
}

async function renderReport(rawQuery) {
  const el = setPage("report");
  const q = rawQuery || new URLSearchParams();
  const reviewId = q.get("review");
  if (reviewId) {
    if (!ME) {
      el.innerHTML = '<div class="page-head"><h1>รายงานรีวิว</h1></div>' + loginRequiredHTML("เข้าสู่ระบบก่อนรายงานรีวิวที่ไม่เหมาะสม");
      return;
    }
    el.innerHTML =
      '<div class="page-head"><h1>รายงานรีวิวที่ไม่เหมาะสม</h1></div>' +
      '<form id="review-report-form" class="form-card" data-review-id="' + esc(reviewId) + '">' +
      '<label><span>เหตุผลที่รายงาน *</span><textarea id="rr-reason" rows="3" maxlength="500" placeholder="อธิบายว่าเนื้อหาใดไม่เหมาะสม"></textarea></label>' +
      '<p class="note" id="rr-msg"></p>' +
      '<button type="submit" class="btn btn-primary">ส่งรายงานรีวิว</button></form>';
    byId("review-report-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const reason = byId("rr-reason").value.trim();
      const msg = byId("rr-msg");
      if (!reason) {
        msg.className = "note error";
        msg.textContent = "กรุณาระบุเหตุผลที่รายงาน";
        return;
      }
      try {
        await api("/api/reviews/" + reviewId + "/report", { method: "POST", body: { reason: reason } });
        el.innerHTML = '<div class="page-head"><h1>ส่งรายงานรีวิวเรียบร้อย</h1></div>' + emptyHTML("ผู้ดูแลระบบจะตรวจสอบ", "ขอบคุณที่ช่วยรักษาคุณภาพของข้อมูล", '<a class="btn btn-primary" href="#/explore">กลับไปค้นหาร้านอาหาร</a>');
      } catch (err) {
        msg.className = "note error";
        msg.textContent = err.message;
      }
    });
    return;
  }
  const defaultType = q.get("type") === "app" ? "app" : "restaurant";
  let preselect = q.get("restaurant") || "";
  el.innerHTML = loadingHTML("กำลังโหลดแบบฟอร์มแจ้งปัญหา...");
  try {
    const data = await api("/api/restaurants?limit=500");
    const options = '<option value="">ไม่ระบุร้านอาหาร</option>' + data.items.map((r) => '<option value="' + r.id + '"' + (String(r.id) === String(preselect) ? " selected" : "") + ">" + esc(r.name) + " • " + esc(r.province) + "</option>").join("");
    el.innerHTML =
      '<div class="page-head"><div><h1>แจ้งข้อมูลร้านอาหาร / แจ้งปัญหาการใช้งาน</h1><p class="page-sub">ข้อมูลที่แจ้งจะถูกส่งให้ผู้ดูแลระบบตรวจสอบ</p></div></div>' +
      '<form id="report-form" class="form-card">' +
      '<div class="form-grid">' +
      '<label><span>ประเภทรายงาน</span><select id="rp-type"><option value="restaurant"' + (defaultType === "restaurant" ? " selected" : "") + '>ข้อมูลร้านอาหารไม่ถูกต้อง</option><option value="app"' + (defaultType === "app" ? " selected" : "") + '>ปัญหาการใช้งานเว็บไซต์</option></select></label>' +
      '<label><span>ร้านอาหารที่เกี่ยวข้อง</span><select id="rp-restaurant">' + options + "</select></label>" +
      '<label class="full"><span>รายละเอียด *</span><textarea id="rp-message" rows="4" maxlength="1500" placeholder="อธิบายข้อมูลที่พบหรือปัญหาที่ต้องการแจ้ง"></textarea></label>' +
      '<label class="full"><span>ช่องทางติดต่อกลับ (ไม่บังคับ)</span><input id="rp-contact" type="text" maxlength="120" placeholder="อีเมลหรือเบอร์โทร"></label>' +
      "</div>" +
      '<p class="note" id="rp-msg"></p>' +
      '<button type="submit" class="btn btn-primary">ส่งรายงาน</button></form>';
    byId("report-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = byId("rp-msg");
      msg.className = "note error";
      const message = byId("rp-message").value.trim();
      if (message.length < 5) {
        msg.textContent = "กรุณาอธิบายปัญหาให้ชัดเจนขึ้น";
        return;
      }
      try {
        await api("/api/reports", {
          method: "POST",
          body: {
            restaurant_id: byId("rp-type").value === "app" ? null : byId("rp-restaurant").value || null,
            message: message,
            contact: byId("rp-contact").value.trim(),
          },
        });
        el.innerHTML = '<div class="page-head"><h1>ส่งรายงานเรียบร้อย</h1></div>' + emptyHTML("ได้รับรายงานของคุณแล้ว", "ผู้ดูแลระบบจะตรวจสอบและดำเนินการต่อไป", '<a class="btn btn-primary" href="#/explore">กลับไปหน้าค้นหาร้าน</a>');
      } catch (err) {
        msg.textContent = err.message;
      }
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "report-retry");
    byId("report-retry").addEventListener("click", () => renderReport(rawQuery));
  }
}

function saveAuth(data) {
  setToken(data.token);
  ME = data.user;
  syncAuthUI();
  refreshNotifDot();
}

function wirePasswordToggle(inputId, buttonId) {
  const input = byId(inputId);
  const button = byId(buttonId);
  if (!input || !button) return;
  button.addEventListener("click", () => {
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    button.textContent = show ? "ซ่อน" : "แสดง";
    button.setAttribute("aria-label", show ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน");
    button.setAttribute("aria-pressed", show ? "true" : "false");
  });
}

function renderLogin() {
  const el = setPage("login");
  if (ME) {
    location.hash = "#/profile";
    return;
  }
  el.innerHTML =
    '<div class="page-head"><h1>เข้าสู่ระบบ</h1></div>' +
    '<form id="login-form" class="form-card" style="max-width:520px">' +
    '<p class="note">เข้าสู่ระบบด้วยอีเมลหรือชื่อผู้ใช้และรหัสผ่าน</p>' +
    '<label><span>อีเมลหรือชื่อผู้ใช้</span><input id="lg-id" type="text" autocomplete="username" required></label>' +
    '<label style="margin-top:0.6rem"><span>รหัสผ่าน</span><div class="password-wrap"><input id="lg-pass" type="password" autocomplete="current-password" required><button type="button" class="password-toggle" id="lg-pass-toggle" aria-label="แสดงรหัสผ่าน" aria-pressed="false">แสดง</button></div></label>' +
    '<p class="note" id="lg-msg"></p>' +
    '<div class="btn-row"><button type="submit" class="btn btn-primary">เข้าสู่ระบบ</button><a class="btn btn-ghost" href="#/register">สมัครสมาชิก</a><a class="btn btn-ghost" href="#/forgot">ลืมรหัสผ่าน</a></div>' +
    "</form>";
  wirePasswordToggle("lg-pass", "lg-pass-toggle");
  byId("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = byId("lg-msg");
    msg.className = "note error";
    msg.textContent = "";
    try {
      const data = await api("/api/auth/login", { method: "POST", body: { identifier: byId("lg-id").value.trim(), password: byId("lg-pass").value } });
      saveAuth(data);
      toast("เข้าสู่ระบบเรียบร้อย");
      location.hash = "#/profile";
    } catch (err) {
      msg.textContent = err.message;
    }
  });
}

function renderRegister() {
  const el = setPage("register");
  if (ME) {
    location.hash = "#/profile";
    return;
  }
  el.innerHTML =
    '<div class="page-head"><h1>สมัครสมาชิก</h1></div>' +
    '<form id="register-form" class="form-card" style="max-width:520px">' +
    '<label><span>ชื่อที่แสดง *</span><input id="rg-name" type="text" maxlength="80" required placeholder="เช่น อามีนา สุขสันต์"></label>' +
    '<label style="margin-top:0.6rem"><span>อีเมล *</span><input id="rg-email" type="email" autocomplete="email" required></label>' +
    '<label style="margin-top:0.6rem"><span>รหัสผ่าน (อย่างน้อย 8 ตัวอักษร) *</span><div class="password-wrap"><input id="rg-pass" type="password" autocomplete="new-password" required><button type="button" class="password-toggle" id="rg-pass-toggle" aria-label="แสดงรหัสผ่าน" aria-pressed="false">แสดง</button></div></label>' +
    '<label style="margin-top:0.6rem"><span>ยืนยันรหัสผ่าน *</span><div class="password-wrap"><input id="rg-confirm" type="password" autocomplete="new-password" required><button type="button" class="password-toggle" id="rg-confirm-toggle" aria-label="แสดงรหัสผ่าน" aria-pressed="false">แสดง</button></div></label>' +
    '<p class="note" id="rg-msg"></p>' +
    '<div class="btn-row"><button type="submit" class="btn btn-primary">สมัครสมาชิก</button><a class="btn btn-ghost" href="#/login">มีบัญชีแล้ว เข้าสู่ระบบ</a></div>' +
    "</form>";
  wirePasswordToggle("rg-pass", "rg-pass-toggle");
  wirePasswordToggle("rg-confirm", "rg-confirm-toggle");
  byId("register-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = byId("rg-msg");
    msg.className = "note error";
    if (byId("rg-pass").value !== byId("rg-confirm").value) {
      msg.textContent = "รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน";
      return;
    }
    try {
      const data = await api("/api/auth/register", { method: "POST", body: { display_name: byId("rg-name").value.trim(), email: byId("rg-email").value.trim(), password: byId("rg-pass").value } });
      saveAuth(data);
      toast("สมัครสมาชิกเรียบร้อย");
      location.hash = "#/profile";
    } catch (err) {
      msg.textContent = err.message;
    }
  });
}

function renderForgot() {
  const el = setPage("forgot");
  el.innerHTML =
    '<div class="page-head"><h1>ลืมรหัสผ่าน</h1></div>' +
    '<form id="forgot-form" class="form-card" style="max-width:520px">' +
    '<p class="note">กรอกอีเมลที่ใช้สมัคร ระบบจะบันทึกคำขอไว้ให้ผู้ดูแลระบบตรวจสอบและติดต่อกลับ (ระบบยังไม่ได้เชื่อมต่อบริการส่งอีเมลอัตโนมัติ)</p>' +
    '<label><span>อีเมล</span><input id="fg-email" type="email" required autocomplete="email"></label>' +
    '<p class="note" id="fg-msg"></p>' +
    '<div class="btn-row"><button type="submit" class="btn btn-primary">ส่งคำขอลืมรหัสผ่าน</button><a class="btn btn-ghost" href="#/login">กลับไปเข้าสู่ระบบ</a></div>' +
    "</form>";
  byId("forgot-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = byId("fg-msg");
    try {
      const data = await api("/api/auth/forgot", { method: "POST", body: { email: byId("fg-email").value.trim() } });
      msg.className = "note success";
      msg.textContent = data.message || "ส่งคำขอแล้ว";
    } catch (err) {
      msg.className = "note error";
      msg.textContent = err.message;
    }
  });
}

const STATIC_PAGES = {
  about: {
    title: "เกี่ยวกับ HALAL FIND",
    html: "<p>HALAL MEAL FOOD (HALAL FIND) คือแพลตฟอร์มค้นหาและรวบรวมข้อมูลร้านอาหารฮาลาลทั่วประเทศไทย เพื่อช่วยให้ผู้ใช้งานค้นหาร้านอาหาร ตรวจสอบข้อมูลร้าน เมนู ตำแหน่ง และสถานะข้อมูลการรับรองฮาลาลได้อย่างสะดวก</p><p>ข้อมูลร้านอาหารรวบรวมจากหลายแหล่ง เช่น OpenStreetMap, Google Places, ข้อมูลที่เจ้าของร้านหรือผู้ใช้งานเสนอเพิ่ม และการตรวจสอบของทีมผู้ดูแลระบบ โดยทุกข้อมูลจะระบุแหล่งที่มาและสถานะการตรวจสอบอย่างโปร่งใส</p><p>แพลตฟอร์มนี้ไม่ได้จำกัดเฉพาะผู้บริโภคชาวมุสลิม แต่เปิดให้ทุกคนใช้งานได้ เช่น นักท่องเที่ยว ผู้เดินทาง และบุคคลทั่วไปที่สนใจอาหารฮาลาล</p><p class=\"note warn\">HALAL MEAL FOOD เป็นแพลตฟอร์มค้นหาและรวบรวมข้อมูล ไม่ใช่หน่วยงานออกใบรับรองฮาลาล และไม่รับรองร้านอาหารโดยอัตโนมัติ</p>",
  },
  contact: {
    title: "ติดต่อเรา",
    html: "<p>หากต้องการแจ้งข้อมูลร้านอาหาร เพิ่มร้านอาหาร หรือแจ้งปัญหาการใช้งาน สามารถใช้แบบฟอร์มในเว็บไซต์ได้โดยตรง</p><p><a class=\"btn btn-primary\" href=\"#/report?type=app\">แจ้งปัญหาการใช้งาน</a> <a class=\"btn btn-outline\" href=\"#/report?type=restaurant\">แจ้งข้อมูลร้านอาหาร</a></p><p class=\"note\">ช่องทางติดต่ออย่างเป็นทางการจะประกาศเพิ่มเติมเมื่อมีการกำหนดผู้ดูแลช่องทางสื่อสาร</p>",
  },
  privacy: {
    title: "นโยบายความเป็นส่วนตัว",
    html: "<p>ระบบเก็บข้อมูลเท่าที่จำเป็นต่อการใช้งาน เช่น ข้อมูลบัญชีผู้ใช้ ข้อมูลร้านอาหาร รีวิว และรายการโปรด โดยข้อมูลร้านโปรดผูกกับบัญชีผู้ใช้แต่ละคน</p><p>ตำแหน่งจาก GPS จะถูกใช้บนอุปกรณ์ของคุณเพื่อคำนวณระยะทางและค้นหาร้านใกล้เคียง ระบบไม่เปิดเผยตำแหน่งของผู้ใช้แก่ผู้อื่นโดยไม่ได้รับอนุญาต และไม่บันทึกตำแหน่งของคุณลงฐานข้อมูล</p><p>ข้อมูลภาพและเอกสารที่อัปโหลดจะถูกใช้เพื่อแสดงผลในแพลตฟอร์มและประกอบการตรวจสอบข้อมูลร้านอาหารเท่านั้น</p>",
  },
  terms: {
    title: "เงื่อนไขการใช้งาน",
    html: "<p>ผู้ใช้งานต้องกรอกข้อมูลร้านอาหารตามจริง ไม่สร้างชื่อร้าน ที่อยู่ พิกัด หรือใบรับรองฮาลาลปลอม ข้อมูลที่ส่งเข้าสู่ระบบจะอยู่ระหว่างการตรวจสอบก่อนเผยแพร่</p><p>ผู้ดูแลระบบอาจปฏิเสธ ระงับ หรือลบข้อมูลที่มีข้อผิดพลาดหรือละเมิดเงื่อนไขการใช้งาน</p><p>สถานะ Certified แสดงเฉพาะร้านที่มีข้อมูลหลักฐานการรับรองที่ผู้ดูแลระบบตรวจสอบแล้วเท่านั้น ผู้ใช้งานควรตรวจสอบข้อมูลกับร้านหรือหน่วยงานผู้ออกใบรับรองอีกครั้งเมื่อจำเป็น</p>",
  },
};

function renderStatic(key) {
  const el = setPage("static");
  const data = STATIC_PAGES[key];
  if (!data) {
    renderNotFound();
    return;
  }
  el.innerHTML = '<div class="page-head"><h1>' + esc(data.title) + '</h1></div><div class="detail-card">' + data.html + "</div>";
}

function renderNotFound() {
  const el = setPage("notfound");
  el.innerHTML = emptyHTML("ไม่พบหน้าที่คุณต้องการ", "อาจพิมพ์ที่อยู่ไม่ถูกต้อง ลองกลับไปหน้าหลัก", '<a class="btn btn-primary" href="#/">กลับหน้าหลัก</a>');
}

const ADMIN_TABS = [
  ["overview", "ภาพรวม"],
  ["restaurants", "จัดการร้านอาหาร"],
  ["halal", "ตรวจสอบฮาลาล"],
  ["users", "สมาชิก"],
  ["reviews", "รีวิว"],
  ["reports", "รายงานปัญหา"],
  ["sources", "แหล่งข้อมูล"],
  ["logs", "ประวัติการดำเนินการ"],
];

function renderAdminSources(el, data) {
  const sources = data.sources || [];
  const counts = data.counts || {};
  el.innerHTML =
    '<p class="note">ข้อมูลร้านอาหารในแพลตฟอร์มรวบรวมจากหลายแหล่งข้อมูล ทั้งแหล่งข้อมูลสาธารณะและข้อมูลที่เจ้าของร้านส่งเข้ามา ผู้ดูแลระบบเป็นผู้ตรวจสอบและปรับปรุงข้อมูล ส่วนเมนูอาหารในระบบมี ' + (data.menu_count || 0) + " รายการ</p>" +
    '<div class="list-stack">' + sources.map((s) =>
      '<article class="admin-item"><div class="admin-item-head"><div><h3>' + esc(s.name) + '</h3><p class="rest-meta">' + esc(s.type || "") + (s.license ? " • " + esc(s.license) : "") + '</p></div><span class="badge badge-certified">' + (counts[s.key] || 0) + " ร้านในระบบ</span></div>" +
      '<p class="rest-desc">' + esc(s.description || "") + "</p>" +
      (s.url ? '<p class="rest-meta">เว็บไซต์: <a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url) + "</a></p>" : "") +
      '<p class="rest-meta">ซิงก์ล่าสุด: ' + esc(s.last_synced_at || "ยังไม่เคยซิงก์") + " • สถานะ: " + esc(s.last_status || "-") + " • จำนวนล่าสุด: " + (s.last_count || 0) + "</p>" +
      (s.key === "openstreetmap" ? '<div class="btn-row"><button type="button" class="btn btn-outline btn-sm" data-source-sync="osm">ซิงก์ OpenStreetMap ตอนนี้</button></div>' : "") +
      (s.key === "google_places" ? '<p class="note">' + (data.google_places_configured ? "พร้อมใช้งาน: ไปที่แท็บจัดการร้านอาหารเพื่อดึงร้านยอดนิยม 20 ร้านต่อจังหวัด (สูงสุด 77 จังหวัด)" : "ยังไม่ได้ตั้งค่า GOOGLE_PLACES_API_KEY จึงยังซิงก์จากแหล่งนี้ไม่ได้") + "</p>" : "") +
      "</article>"
    ).join("") + "</div>";
}

function adminRestaurantFormHTML(r) {
  const isEdit = !!r;
  const opts = (META && META.provinces ? META.provinces : []).map((p) => '<option value="' + esc(p.name_th) + '"' + (r && p.name_th === r.province ? " selected" : "") + ">" + esc(p.name_th) + "</option>").join("");
  const modOpts = ["pending", "approved", "rejected", "suspended"].map((s) => '<option value="' + s + '"' + (r && (r.moderation_status || "pending") === s ? " selected" : "") + ">" + MOD_LABEL[s] + "</option>").join("");
  return (
    '<form data-admin-form="' + (isEdit ? "restaurant-edit" : "restaurant-add") + '"' + (isEdit ? ' data-id="' + r.id + '"' : "") + ' class="form-grid">' +
    '<label><span>ชื่อร้าน *</span><input name="name" type="text" required value="' + esc(r ? r.name : "") + '"></label>' +
    '<label><span>จังหวัด *</span><select name="province">' + opts + "</select></label>" +
    '<label><span>อำเภอ/เขต</span><input name="district" type="text" value="' + esc(r ? r.district || "" : "") + '"></label>' +
    '<label><span>ตำบล/แขวง</span><input name="subdistrict" type="text" value="' + esc(r ? r.subdistrict || "" : "") + '"></label>' +
    '<label class="full"><span>ที่อยู่</span><input name="address" type="text" value="' + esc(r ? r.address || "" : "") + '"></label>' +
    '<label><span>เบอร์โทร</span><input name="phone" type="tel" value="' + esc(r ? r.phone || "" : "") + '"></label>' +
    '<label><span>เวลาเปิด-ปิด</span><input name="hours" type="text" value="' + esc(r ? r.hours || "" : "") + '"></label>' +
    '<label><span>สถานะเปิดให้บริการ</span><select name="open_status"><option value=""' + (!r || !r.open_status ? " selected" : "") + '>ยังไม่ระบุ</option><option value="open"' + (r && r.open_status === "open" ? " selected" : "") + '>เปิดให้บริการ</option><option value="closed"' + (r && r.open_status === "closed" ? " selected" : "") + '>ปิดให้บริการ</option></select></label>' +
    (isEdit ? '<label><span>สถานะเผยแพร่</span><select name="moderation_status">' + modOpts + "</select></label>" : "") +
    '<label><span>ราคาต่ำสุด</span><input name="price_min" type="number" min="0" step="1" value="' + (r ? r.price_min || "" : "") + '"></label>' +
    '<label><span>ราคาสูงสุด</span><input name="price_max" type="number" min="0" step="1" value="' + (r ? r.price_max || "" : "") + '"></label>' +
    '<label><span>ละติจูด</span><input name="lat" type="number" step="any" value="' + (r && typeof r.lat === "number" ? r.lat : "") + '"></label>' +
    '<label><span>ลองจิจูด</span><input name="lng" type="number" step="any" value="' + (r && typeof r.lng === "number" ? r.lng : "") + '"></label>' +
    '<div class="full"><span class="help-text">ประเภทอาหาร</span><div class="check-grid">' + categoryChecks(r ? (r.categories || []).map((c) => c.id) : []) + "</div></div>" +
    '<label class="full"><span>รายละเอียดร้าน</span><textarea name="about" rows="2">' + esc(r ? r.about || "" : "") + "</textarea></label>" +
    '<div class="full"><button type="submit" class="btn btn-primary btn-sm">' + (isEdit ? "บันทึกการแก้ไข" : "เพิ่มร้านอาหาร") + "</button></div></form>"
  );
}

async function renderAdminTab() {
  const content = byId("admin-content");
  if (!content) return;
  content.innerHTML = loadingHTML("กำลังโหลดข้อมูลผู้ดูแลระบบ...");
  try {
    if (ADMIN_TAB === "overview") {
      const data = await api("/api/admin/overview");
      const s = data.stats;
      const cards = [
        [s.restaurants, "ร้านอาหารทั้งหมด"],
        [s.approved, "ร้านที่เผยแพร่"],
        [s.pending_restaurants, "ร้านรอตรวจสอบ"],
        [s.certified, "ร้าน Certified"],
        [s.pending_certs, "เอกสารรอตรวจสอบ"],
        [s.expired_certs, "ใบรับรองหมดอายุ"],
        [s.users, "สมาชิกทั้งหมด"],
        [s.reviews, "รีวิวทั้งหมด"],
        [s.new_restaurants, "ร้านเพิ่มใหม่ 30 วัน"],
        [s.open_reports, "รายงานค้าง"],
        [s.open_review_reports, "รายงานรีวิวค้าง"],
        [s.password_requests, "คำขอลืมรหัสผ่าน"],
      ];
      content.innerHTML =
        '<div class="stats-grid">' + cards.map((c) => '<div class="stat-card"><span>' + c[0] + "</span><small>" + c[1] + "</small></div>").join("") + "</div>" +
        (s.recall_certs > 0 ? '<p class="note warn">มีใบรับรองฮาลาล ' + s.recall_certs + " รายการที่หมดอายุภายใน 30 วันหรือหมดอายุแล้ว กรุณาตรวจสอบในแท็บตรวจสอบฮาลาล</p>" : "") +
        '<div class="card"><h3>สรุปงานที่ต้องตรวจสอบ</h3><p class="note">ร้านรอตรวจสอบ ' + s.pending_restaurants + " รายการ • เอกสารฮาลาลรอตรวจสอบ " + s.pending_certs + " รายการ • รายงานปัญหาค้าง " + s.open_reports + " รายการ • รายงานรีวิวค้าง " + s.open_review_reports + " รายการ</p></div>";
    } else if (ADMIN_TAB === "restaurants") {
      const search = (byId("adm-rest-search") && byId("adm-rest-search").value.trim()) || "";
      const status = (byId("adm-rest-status") && byId("adm-rest-status").value) || "";
      const params = new URLSearchParams();
      if (search) params.set("search", search);
      if (status) params.set("status", status);
      const list = await api("/api/admin/restaurants" + (params.toString() ? "?" + params.toString() : ""));
      content.innerHTML =
        '<div class="filters-card"><div class="search-row"><input id="adm-rest-search" type="search" placeholder="ค้นหาชื่อร้าน จังหวัด อำเภอ" value="' + esc(search) + '" aria-label="ค้นหาร้านอาหาร"><button type="button" class="btn btn-primary btn-sm" id="adm-rest-search-btn">ค้นหา</button></div>' +
        '<div class="filter-grid"><label><span>สถานะเผยแพร่</span><select id="adm-rest-status"><option value="">ทุกสถานะ</option><option value="pending"' + (status === "pending" ? " selected" : "") + '>รอตรวจสอบ</option><option value="approved"' + (status === "approved" ? " selected" : "") + '>เผยแพร่แล้ว</option><option value="rejected"' + (status === "rejected" ? " selected" : "") + '>ถูกปฏิเสธ</option><option value="suspended"' + (status === "suspended" ? " selected" : "") + '>ถูกระงับ</option></select></label></div></div>' +
        '<details class="details-card"><summary>เพิ่มร้านอาหารใหม่ (โดยผู้ดูแลระบบ)</summary>' + adminRestaurantFormHTML(null) + "</details>" +
        '<div class="action-bar"><button type="button" class="btn btn-outline btn-sm" id="adm-import-osm">นำเข้าข้อมูลร้านอาหารจริงจาก OpenStreetMap</button><span class="help-text">ดึงร้านจริงที่มีแท็ก diet:halal=yes ทั่วไทย (ไม่ต้องใช้ API key) โดยสถานะฮาลาลจะยังไม่ยืนยันจนกว่าจะตรวจสอบ</span></div>' +
        '<div class="card" style="margin:0.8rem 0"><h3>นำเข้าร้านยอดนิยมรายจังหวัด (Google Places)</h3>' +
        '<p class="note">' + (META && META.google_places_configured ? "พร้อมใช้งาน: ระบบจะดึงร้านอาหารฮาลาลยอดนิยมสูงสุด 20 ร้านต่อจังหวัด พร้อมรูปภาพ พิกัด เบอร์โทร และเวลาเปิด-ปิดจริง" : "ยังไม่ได้ตั้งค่า GOOGLE_PLACES_API_KEY กรุณาตั้งค่าใน .dev.vars (รันในเครื่อง) หรือ Cloudflare secret (ออนไลน์) ก่อนใช้งาน") + '</p>' +
        '<div class="form-grid"><label><span>จังหวัด</span><select id="adm-gp-province">' + (META && META.provinces ? META.provinces.map((p) => '<option value="' + esc(p.name_th) + '">' + esc(p.name_th) + "</option>").join("") : "") + "</select></label></div>" +
        '<div class="btn-row"><button type="button" class="btn btn-primary btn-sm" id="adm-gp-one">ดึง 20 ร้านของจังหวัดนี้</button><button type="button" class="btn btn-outline btn-sm" id="adm-gp-all">ดึงครบ 77 จังหวัด (20 ร้าน/จังหวัด)</button><span class="help-text" id="adm-gp-status"></span></div></div>' +
        (list.length
          ? '<div class="list-stack">' + list.map((r) =>
              '<article class="admin-item ' + esc(r.moderation_status) + '">' +
              '<div class="admin-item-head"><div><h3>' + esc(r.name) + "</h3><p class=\"rest-meta\">" + esc(r.province) + (r.district ? " • " + esc(r.district) : "") + (r.subdistrict ? " • " + esc(r.subdistrict) : "") + '</p><p class="rest-meta">เจ้าของ: ' + (r.owner ? esc(r.owner.display_name || r.owner.username) + " (" + esc(r.owner.email || "-") + ")" : "ร้านที่ผู้ดูแลเพิ่ม") + '</p><p class="rest-meta">พิกัด: ' + (typeof r.lat === "number" ? r.lat + ", " + r.lng : "ยังไม่มีข้อมูลพิกัด") + "</p></div>" +
              '<div class="badge-row">' + modBadge(r.moderation_status) + halalBadge(r.halal_status) + '</div></div>' +
              (r.rejected_reason ? '<p class="note error">เหตุผลที่ปฏิเสธ: ' + esc(r.rejected_reason) + "</p>" : "") +
              '<div class="action-bar">' +
              '<button type="button" class="btn btn-primary btn-sm" data-admin-rest-action="approve" data-id="' + r.id + '"' + (r.moderation_status === "approved" ? " disabled" : "") + '>อนุมัติ</button>' +
              '<button type="button" class="btn btn-danger btn-sm" data-admin-rest-action="reject" data-id="' + r.id + '">ปฏิเสธ</button>' +
              '<button type="button" class="btn btn-outline btn-sm" data-admin-rest-action="suspend" data-id="' + r.id + '">ระงับการแสดงผล</button>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-admin-rest-action="delete" data-id="' + r.id + '">ลบร้าน</button>' +
              (r.approved ? '<a class="btn btn-ghost btn-sm" href="#/restaurant/' + r.id + '" target="_blank" rel="noopener">ดูหน้าสาธารณะ</a>' : '<span class="badge badge-unverified">ยังไม่เผยแพร่</span>') + "</div>" +
              '<details class="details-card"><summary>แก้ไขข้อมูลร้านและการเผยแพร่</summary>' + adminRestaurantFormHTML(r) + "</details>" +
              '<details class="details-card"><summary>เมนูอาหาร (' + ((r.menus || []).length) + ")</summary>" +
              ((r.menus || []).length
                ? '<div class="list-stack" style="margin-top:0.5rem">' + r.menus.map((m) => '<div class="admin-item-head" style="border:1px solid var(--border);border-radius:10px;padding:0.45rem 0.6rem"><div><b>' + esc(m.name) + '</b><br><small>' + esc(m.category_name || "ไม่ระบุหมวดหมู่") + " • " + (m.price > 0 ? "฿" + m.price : "ยังไม่ระบุราคา") + (m.available ? "" : " • ไม่พร้อมจำหน่าย") + '</small></div><button type="button" class="btn btn-danger btn-sm" data-admin-menu-del="' + m.id + '">ลบเมนู</button></div>').join("") + "</div>"
                : '<p class="note">ยังไม่มีข้อมูลเมนูอาหาร</p>') +
              '<form data-admin-menu-form="' + r.id + '" class="form-grid" style="margin-top:0.7rem">' +
              '<label><span>ชื่อเมนู *</span><input name="name" type="text" required placeholder="เช่น ข้าวมันไก่"></label>' +
              '<label><span>ราคา (บาท)</span><input name="price" type="number" min="0" step="0.01" placeholder="0"></label>' +
              '<label><span>หมวดหมู่เมนู</span><select name="category_id">' + foodCategoryOptions("") + "</select></label>" +
              '<label class="inline-check"><input type="checkbox" name="available" checked> พร้อมจำหน่าย</label>' +
              '<label class="full"><span>คำอธิบายเมนู</span><textarea name="description" rows="2"></textarea></label>' +
              '<label><span>แหล่งที่มาของข้อมูลเมนู</span><input name="source_name" type="text" placeholder="เช่น เว็บไซต์ร้าน / เมนูหน้าร้าน"></label>' +
              '<label><span>ลิงก์แหล่งที่มา</span><input name="source_url" type="url" placeholder="https://..."></label>' +
              '<label class="full"><span>ภาพเมนู (ไม่บังคับ)</span><input name="image" type="file" accept="image/*"></label>' +
              '<div class="full"><button type="submit" class="btn btn-primary btn-sm">เพิ่มเมนูให้ร้านนี้</button></div></form></details>' +
              "</article>"
            ).join("") + "</div>"
          : emptyHTML("ไม่พบร้านอาหาร", "ลองเปลี่ยนคำค้นหาหรือตัวกรองสถานะ"));
      const searchBtn = byId("adm-rest-search-btn");
      if (searchBtn) searchBtn.addEventListener("click", renderAdminTab);
      const sel = byId("adm-rest-status");
      if (sel) sel.addEventListener("change", renderAdminTab);
    } else if (ADMIN_TAB === "halal") {
      const list = await api("/api/admin/halal");
      content.innerHTML =
        '<p class="note warn">การยืนยันสถานะ Certified ต้องตรวจสอบเอกสารและเลขที่ใบรับรองจริงก่อนบันทึกผล ระบบจะบันทึกประวัติการดำเนินการของผู้ดูแล</p>' +
        (list.length
          ? '<div class="list-stack">' + list.map((c) => {
              const expiring = c.status === "verified" && c.valid_until && c.valid_until <= new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10);
              return (
                '<article class="admin-item ' + (c.status === "pending" ? "pending" : "") + '">' +
                '<div class="admin-item-head"><div><h3>' + esc(c.restaurant_name) + '</h3><p class="rest-meta">' + esc(c.province) + (c.district ? " • " + esc(c.district) : "") + ' • รายการ #' + c.id + '</p></div><div class="badge-row">' + halalBadge(c.status) + (expiring ? '<span class="badge badge-expired">ใกล้/หมดอายุ</span>' : "") + "</div></div>" +
                (c.reject_reason ? '<p class="note error">เหตุผลที่เคยปฏิเสธ: ' + esc(c.reject_reason) + "</p>" : "") +
                (c.verified_at ? '<p class="rest-meta">ตรวจสอบล่าสุด: ' + esc(c.verified_at) + " โดย " + esc(c.verified_by || "-") + "</p>" : "") +
                '<form data-admin-halal-form="' + c.restaurant_id + '" class="form-grid" style="margin-top:0.6rem">' +
                '<label><span>หน่วยงานผู้ออกใบรับรอง</span><input name="issuer" type="text" value="' + esc(c.issuer || "") + '"></label>' +
                '<label><span>เลขที่ใบรับรอง</span><input name="cert_no" type="text" value="' + esc(c.cert_no || "") + '"></label>' +
                '<label><span>วันที่ออกใบรับรอง</span><input name="valid_from" type="date" value="' + esc((c.valid_from || "").slice(0, 10)) + '"></label>' +
                '<label><span>วันหมดอายุ</span><input name="valid_until" type="date" value="' + esc((c.valid_until || "").slice(0, 10)) + '"></label>' +
                '<label class="full"><span>เหตุผลที่ปฏิเสธ (ใช้เมื่อกดปฏิเสธเอกสาร)</span><input name="reason" type="text" maxlength="500"></label>' +
                '<label class="full"><span>เปลี่ยนเอกสารประกอบ (รูปภาพหรือ PDF ไม่เกิน 1 MB)</span><input name="document_image" type="file" accept="image/*,application/pdf"></label>' +
                ((c.document_image) ? '<div class="full"><a class="btn btn-outline btn-sm" target="_blank" rel="noopener" href="' + esc(c.document_image) + '">ดูเอกสารปัจจุบัน</a></div>' : '<p class="note full">ยังไม่มีเอกสารประกอบ</p>') +
                '<div class="full btn-row">' +
                '<button type="button" class="btn btn-primary btn-sm" data-halal-action="verify" data-id="' + c.restaurant_id + '">ยืนยันสถานะ Certified</button>' +
                '<button type="button" class="btn btn-danger btn-sm" data-halal-action="reject" data-id="' + c.restaurant_id + '">ปฏิเสธเอกสาร</button>' +
                '<button type="button" class="btn btn-outline btn-sm" data-halal-action="expire" data-id="' + c.restaurant_id + '">ทำเครื่องหมายหมดอายุ</button>' +
                '<button type="button" class="btn btn-ghost btn-sm" data-halal-action="pending" data-id="' + c.restaurant_id + '">ตั้งเป็นรอตรวจสอบ</button>' +
                '<button type="button" class="btn btn-ghost btn-sm" data-halal-action="update" data-id="' + c.restaurant_id + '">บันทึกข้อมูลเอกสาร</button>' +
                "</div></form></article>"
              );
            }).join("") + "</div>"
          : emptyHTML("ไม่มีรายการเอกสารฮาลาล", "เมื่อมีร้านส่งเอกสารหรือมีข้อมูลการรับรองจะแสดงที่นี่"));
    } else if (ADMIN_TAB === "users") {
      const search = (byId("adm-user-search") && byId("adm-user-search").value.trim()) || "";
      const data = await api("/api/admin/users" + (search ? "?search=" + encodeURIComponent(search) : ""));
      content.innerHTML =
        '<div class="search-row"><input id="adm-user-search" type="search" placeholder="ค้นหาชื่อผู้ใช้ ชื่อที่แสดง หรืออีเมล" value="' + esc(search) + '" aria-label="ค้นหาผู้ใช้งาน"><button type="button" class="btn btn-primary btn-sm" id="adm-user-search-btn">ค้นหา</button></div>' +
        ((data.password_requests || []).length ? '<div class="card" style="margin-bottom:0.8rem"><h3>คำขอลืมรหัสผ่าน</h3><div class="list-stack">' + data.password_requests.map((pr) => '<div class="admin-item"><div class="admin-item-head"><div><strong>' + esc(pr.display_name || pr.username) + '</strong><p class="rest-meta">' + esc(pr.user_email || pr.email || "-") + " • " + esc(fmtDate(pr.created_at)) + '</p></div><div class="btn-row"><button type="button" class="btn btn-primary btn-sm" data-user-password="' + pr.user_id + '">ตั้งรหัสผ่านใหม่</button><button type="button" class="btn btn-ghost btn-sm" data-resolve-request="' + pr.id + '">ปิดคำขอ</button></div></div></div>').join("") + "</div></div>" : "") +
        '<div class="table-wrap"><table class="data-table"><thead><tr><th>ชื่อผู้ใช้</th><th>ชื่อที่แสดง</th><th>อีเมล</th><th>สิทธิ์</th><th>จัดการ</th></tr></thead><tbody>' +
        data.users.map((u) => '<tr><td>@' + esc(u.username) + '</td><td>' + esc(u.display_name || "") + '</td><td>' + esc(u.email || "-") + '</td><td><select data-user-role="' + u.id + '">' + ["user", "owner", "admin"].map((r) => '<option value="' + r + '"' + (u.role === r ? " selected" : "") + ">" + ROLE_LABEL[r] + "</option>").join("") + '</select></td><td><button type="button" class="btn btn-outline btn-sm" data-user-password="' + u.id + '">รีเซ็ตรหัสผ่าน</button></td></tr>').join("") +
        "</tbody></table></div>";
      byId("adm-user-search-btn").addEventListener("click", renderAdminTab);
    } else if (ADMIN_TAB === "reviews") {
      const data = await api("/api/admin/reviews");
      const reviews = data.reviews || [];
      content.innerHTML = reviews.length
        ? '<div class="list-stack">' + reviews.map((rv) =>
            '<article class="admin-item">' +
            '<div class="admin-item-head"><div><h3>' + esc(rv.display_name || "ผู้ใช้") + " • ร้าน " + esc(rv.restaurant_name) + '</h3><p class="rest-meta">' + esc(fmtDate(rv.created_at)) + '</p></div><div><span class="stars">' + starsText(rv.rating) + '</span> <button type="button" class="btn btn-danger btn-sm" data-admin-del-review="' + rv.id + '">ลบรีวิว</button></div></div>' +
            '<p class="review-text">' + esc(rv.comment || "(ไม่มีข้อความ)") + "</p>" +
            ((rv.reports || []).length
              ? '<div class="card" style="padding:0.6rem 0.8rem">' + rv.reports.map((rep) => '<div class="admin-item-head" style="margin-bottom:0.35rem"><div><b>รายงาน:</b> ' + esc(rep.reason || "-") + '<br><small>' + esc(rep.reporter_name || rep.reporter_username || "ผู้ใช้") + " • " + esc(rep.status) + " • " + esc(fmtDate(rep.created_at)) + "</small></div>" + (rep.status === "open" ? '<div class="btn-row"><button type="button" class="btn btn-primary btn-sm" data-admin-review-report="' + rep.id + '|resolved">จัดการแล้ว</button><button type="button" class="btn btn-ghost btn-sm" data-admin-review-report="' + rep.id + '|dismissed">ยกเลิกเรื่อง</button></div>' : "") + "</div>").join("") + "</div>"
              : "") +
            "</article>"
          ).join("") + "</div>"
        : emptyHTML("ยังไม่มีรีวิวในระบบ", "เมื่อผู้ใช้งานเขียนรีวิว รายการจะแสดงที่นี่");
    } else if (ADMIN_TAB === "reports") {
      const list = await api("/api/admin/reports");
      content.innerHTML = list.length
        ? '<div class="list-stack">' + list.map((rp) =>
            '<article class="admin-item' + (rp.status === "open" ? " pending" : "") + '">' +
            '<div class="admin-item-head"><div><h3>' + (rp.report_type === "restaurant" ? "แจ้งข้อมูลร้านอาหาร" : "แจ้งปัญหาการใช้งาน") + " #" + rp.id + '</h3><p class="rest-meta">' + (rp.restaurant_name ? "ร้าน " + esc(rp.restaurant_name) + " • " : "") + "ผู้แจ้ง: " + esc(rp.reporter_name || rp.reporter_username || "ผู้เยี่ยมชม") + " • " + esc(fmtDate(rp.created_at)) + "</p></div><span class=\"badge " + (rp.status === "open" ? "badge-pending" : "badge-certified") + '">' + esc(rp.status === "open" ? "ยังไม่จัดการ" : rp.status === "resolved" ? "จัดการแล้ว" : "ยกเลิกเรื่อง") + "</span></div>" +
            '<p class="review-text">' + esc(rp.message) + "</p>" +
            (rp.contact ? '<p class="rest-meta">ติดต่อกลับ: ' + esc(rp.contact) + "</p>" : "") +
            (rp.admin_reply ? '<p class="note success">คำตอบผู้ดูแล: ' + esc(rp.admin_reply) + "</p>" : "") +
            '<label class="full"><span>คำตอบกลับถึงผู้แจ้ง</span><textarea data-report-reply="' + rp.id + '" rows="2" placeholder="ระบุคำตอบหรือหมายเหตุ">' + esc(rp.admin_reply || "") + "</textarea></label>" +
            '<div class="btn-row"><button type="button" class="btn btn-primary btn-sm" data-admin-report="' + rp.id + '|resolved">ทำเครื่องหมายว่าแก้ไขแล้ว</button><button type="button" class="btn btn-ghost btn-sm" data-admin-report="' + rp.id + '|dismissed">ยกเลิกเรื่อง</button></div></article>'
          ).join("") + "</div>"
        : emptyHTML("ยังไม่มีรายงานปัญหา", "รายงานจากผู้ใช้จะแสดงที่นี่");
    } else     if (ADMIN_TAB === "logs") {
      const list = await api("/api/admin/logs");
      content.innerHTML = list.length
        ? '<div class="table-wrap"><table class="data-table"><thead><tr><th>เวลา</th><th>ผู้ดูแล</th><th>การดำเนินการ</th><th>เป้าหมาย</th><th>รายละเอียด</th></tr></thead><tbody>' + list.map((l) => "<tr><td>" + esc(fmtDate(l.created_at)) + "</td><td>" + esc(l.admin_name || l.admin_username || "-") + "</td><td>" + esc(l.action) + "</td><td>" + esc(l.target_type + (l.target_id ? " #" + l.target_id : "")) + "</td><td>" + esc(l.details || "-") + "</td></tr>").join("") + "</tbody></table></div>"
        : emptyHTML("ยังไม่มีประวัติการดำเนินการ", "เมื่อผู้ดูแลดำเนินการสำคัญ ระบบจะบันทึกไว้ที่นี่");
    } else if (ADMIN_TAB === "sources") {
      const data = await api("/api/admin/sources");
      renderAdminSources(content, data);
    }
  } catch (e) {
    content.innerHTML = errorHTML(e.message, "admin-tab-retry");
    byId("admin-tab-retry").addEventListener("click", renderAdminTab);
  }
}

async function renderAdmin() {
  const el = setPage("admin");
  if (!ME) {
    el.innerHTML = '<div class="page-head"><h1>แดชบอร์ดผู้ดูแลระบบ</h1></div>' + loginRequiredHTML("เข้าสู่ระบบด้วยบัญชีผู้ดูแลระบบเพื่อจัดการข้อมูลแพลตฟอร์ม");
    return;
  }
  if (ME.role !== "admin") {
    el.innerHTML = '<div class="page-head"><h1>แดชบอร์ดผู้ดูแลระบบ</h1></div>' + emptyHTML("คุณไม่มีสิทธิ์เข้าถึงหน้านี้", "หน้านี้สำหรับผู้ดูแลระบบเท่านั้น", '<a class="btn btn-primary" href="#/profile">กลับไปโปรไฟล์</a>');
    return;
  }
  await ensureMeta(true);
  el.innerHTML =
    '<div class="page-head"><div><h1>แดชบอร์ดผู้ดูแลระบบ</h1><p class="page-sub">ตรวจสอบและจัดการร้านอาหาร เอกสารฮาลาล สมาชิก รีวิว และรายงานปัญหา</p></div></div>' +
    '<div class="tabs" id="admin-tabs">' + ADMIN_TABS.map((t) => '<button type="button" class="tab' + (ADMIN_TAB === t[0] ? " active" : "") + '" data-admin-tab="' + t[0] + '">' + t[1] + "</button>").join("") + "</div>" +
    '<div id="admin-content"></div>';

  byId("admin-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-admin-tab]");
    if (!tab) return;
    ADMIN_TAB = tab.dataset.adminTab;
    byId("admin-tabs").querySelectorAll(".tab").forEach((t) => t.classList.toggle("active", t === tab));
    renderAdminTab();
  });

  el.onclick = async (e) => {
    const srcSync = e.target.closest('[data-source-sync="osm"]');
    if (srcSync) {
      srcSync.disabled = true;
      srcSync.textContent = "กำลังซิงก์ OpenStreetMap...";
      try {
        const result = await api("/api/admin/import-osm", { method: "POST" });
        toast("ซิงก์ OpenStreetMap แล้ว: เพิ่ม " + result.inserted + " ร้าน (ข้าม " + result.skipped + ")");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
        srcSync.disabled = false;
        srcSync.textContent = "ซิงก์ OpenStreetMap ตอนนี้";
      }
      return;
    }
    const gpOne = e.target.closest("#adm-gp-one");
    const gpAll = e.target.closest("#adm-gp-all");
    if (gpOne || gpAll) {
      const status = byId("adm-gp-status");
      const btnOne = byId("adm-gp-one");
      const btnAll = byId("adm-gp-all");
      if (gpOne) {
        const province = byId("adm-gp-province").value;
        if (!province) return toast("กรุณาเลือกจังหวัด");
        btnOne.disabled = true;
        btnAll.disabled = true;
        status.textContent = "กำลังดึงร้านยอดนิยมของจังหวัด" + province + "...";
        try {
          const result = await api("/api/admin/import-google-places", { method: "POST", body: { province: province } });
          toast(result.province + ": เพิ่ม " + result.inserted + " ร้าน อัปเดต " + result.updated + " ร้าน");
          renderAdminTab();
        } catch (err) {
          toast(err.message);
          status.textContent = err.message;
          btnOne.disabled = false;
          btnAll.disabled = false;
        }
        return;
      }
      if (!window.confirm("จะเรียก Google Places API 77 ครั้ง (สูงสุด 20 ร้าน/จังหวัด) อาจใช้เวลาและมีค่าใช้จ่ายตามโควตาบัญชี Google ของคุณ ดำเนินการต่อ?")) return;
      const provinces = (META && META.provinces ? META.provinces : []).map((p) => p.name_th);
      btnOne.disabled = true;
      btnAll.disabled = true;
      let inserted = 0;
      let updated = 0;
      let failed = 0;
      let lastErr = "";
      for (let i = 0; i < provinces.length; i++) {
        const prov = provinces[i];
        status.textContent = "กำลังดึงจังหวัดที่ " + (i + 1) + "/" + provinces.length + ": " + prov + " (เพิ่มแล้ว " + inserted + " ร้าน)";
        try {
          const result = await api("/api/admin/import-google-places", { method: "POST", body: { province: prov } });
          inserted += result.inserted || 0;
          updated += result.updated || 0;
        } catch (err) {
          failed++;
          lastErr = err.message;
          if (/GOOGLE_PLACES_API_KEY|Google Places API ผิดพลาด \(4\d\d\)/.test(err.message)) break;
        }
      }
      status.textContent = "เสร็จสิ้น: เพิ่ม " + inserted + " ร้าน อัปเดต " + updated + " ร้าน" + (failed ? " ผิดพลาด " + failed + " จังหวัด (" + lastErr + ")" : "");
      toast("นำเข้าข้อมูล Google Places แล้ว: เพิ่ม " + inserted + " ร้าน");
      renderAdminTab();
      return;
    }
    const adminMenuDel = e.target.closest("[data-admin-menu-del]");
    if (adminMenuDel) {
      if (!window.confirm("ลบเมนูอาหารรายการนี้?")) return;
      try {
        await api("/api/owner/menus/" + adminMenuDel.dataset.adminMenuDel, { method: "DELETE" });
        toast("ลบเมนูแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const importBtn = e.target.closest("#adm-import-osm");
    if (importBtn) {
      importBtn.disabled = true;
      importBtn.textContent = "กำลังนำเข้าข้อมูลจาก OpenStreetMap...";
      try {
        const result = await api("/api/admin/import-osm", { method: "POST" });
        toast("นำเข้าข้อมูลแล้ว: เพิ่ม " + result.inserted + " ร้าน (ข้าม " + result.skipped + " ร้านที่มีอยู่)");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
        importBtn.disabled = false;
        importBtn.textContent = "นำเข้าข้อมูลร้านอาหารจริงจาก OpenStreetMap";
      }
      return;
    }
    const restAction = e.target.closest("[data-admin-rest-action]");
    if (restAction) {
      const action = restAction.dataset.adminRestAction;
      const id = restAction.dataset.id;
      if (action === "delete") {
        if (!window.confirm("ลบร้านอาหารนี้พร้อมข้อมูลที่เกี่ยวข้องทั้งหมด?")) return;
        try {
          await api("/api/admin/restaurants/" + id, { method: "DELETE" });
          toast("ลบร้านอาหารแล้ว");
          renderAdminTab();
        } catch (err) {
          toast(err.message);
        }
        return;
      }
      let reason = "";
      if (action === "reject" || action === "suspend") {
        const input = window.prompt(action === "reject" ? "ระบุเหตุผลที่ปฏิเสธร้านนี้" : "ระบุเหตุผลที่ระงับร้านนี้", "");
        if (input === null) return;
        reason = input.trim();
        if (!reason) {
          toast("กรุณาระบุเหตุผล");
          return;
        }
      }
      try {
        await api("/api/admin/restaurants/" + id + "/status", { method: "POST", body: { action: action, reason: reason } });
        toast("อัปเดตสถานะร้านแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const halalBtn = e.target.closest("[data-halal-action]");
    if (halalBtn) {
      const action = halalBtn.dataset.halalAction;
      const id = halalBtn.dataset.id;
      const form = halalBtn.closest("form");
      if (!form) return;
      const body = {
        action: action,
        issuer: form.querySelector('[name="issuer"]').value.trim(),
        cert_no: form.querySelector('[name="cert_no"]').value.trim(),
        valid_from: form.querySelector('[name="valid_from"]').value,
        valid_until: form.querySelector('[name="valid_until"]').value,
        reason: form.querySelector('[name="reason"]').value.trim(),
      };
      const f = form.querySelector('[name="document_image"]').files[0];
      if (action === "reject" && !body.reason) {
        toast("กรุณาระบุเหตุผลที่ปฏิเสธเอกสาร");
        return;
      }
      try {
        if (f) body.document_image = await docFileToData(f, 1000000);
        await api("/api/admin/halal/" + id, { method: "PUT", body: body });
        toast(action === "verify" ? "ยืนยันสถานะ Certified แล้ว" : action === "reject" ? "ปฏิเสธเอกสารแล้ว" : "อัปเดตข้อมูลฮาลาลแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const delReview = e.target.closest("[data-admin-del-review]");
    if (delReview) {
      if (!window.confirm("ลบรีวิวนี้?")) return;
      try {
        await api("/api/reviews/" + delReview.dataset.adminDelReview, { method: "DELETE" });
        toast("ลบรีวิวแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const revReport = e.target.closest("[data-admin-review-report]");
    if (revReport) {
      const parts = revReport.dataset.adminReviewReport.split("|");
      try {
        await api("/api/admin/review-reports/" + parts[0], { method: "PUT", body: { status: parts[1] } });
        toast("อัปเดตสถานะรายงานรีวิวแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const reportBtn = e.target.closest("[data-admin-report]");
    if (reportBtn) {
      const parts = reportBtn.dataset.adminReport.split("|");
      const replyEl = el.querySelector('[data-report-reply="' + parts[0] + '"]');
      try {
        await api("/api/admin/reports/" + parts[0], { method: "PUT", body: { status: parts[1], admin_reply: replyEl ? replyEl.value.trim() : "" } });
        toast("อัปเดตรายงานแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const pwdBtn = e.target.closest("[data-user-password]");
    if (pwdBtn) {
      const pass = window.prompt("ตั้งรหัสผ่านใหม่ (อย่างน้อย 8 ตัวอักษร)", "");
      if (pass === null) return;
      if (pass.length < 8) {
        toast("รหัสผ่านต้องมีอย่างน้อย 8 ตัวอักษร");
        return;
      }
      try {
        await api("/api/admin/users/" + pwdBtn.dataset.userPassword + "/password", { method: "PUT", body: { password: pass } });
        toast("ตั้งรหัสผ่านใหม่แล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const resolveReq = e.target.closest("[data-resolve-request]");
    if (resolveReq) {
      try {
        await api("/api/admin/password-requests/" + resolveReq.dataset.resolveRequest + "/resolve", { method: "PUT" });
        toast("ปิดคำขอแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
    }
  };

  el.onchange = async (e) => {
    const roleSel = e.target.closest("[data-user-role]");
    if (!roleSel) return;
    try {
      await api("/api/admin/users/" + roleSel.dataset.userRole + "/role", { method: "PUT", body: { role: roleSel.value } });
      toast("เปลี่ยนสิทธิ์ผู้ใช้แล้ว");
    } catch (err) {
      toast(err.message);
      renderAdminTab();
    }
  };

  el.onsubmit = async (e) => {
    const menuForm = e.target.closest("form[data-admin-menu-form]");
    if (menuForm) {
      e.preventDefault();
      const restId = menuForm.dataset.adminMenuForm;
      try {
        const body = {
          name: menuForm.querySelector('[name="name"]').value.trim(),
          price: menuForm.querySelector('[name="price"]').value,
          category_id: menuForm.querySelector('[name="category_id"]').value,
          available: menuForm.querySelector('[name="available"]').checked,
          description: menuForm.querySelector('[name="description"]').value.trim(),
          source_name: menuForm.querySelector('[name="source_name"]').value.trim(),
          source_url: menuForm.querySelector('[name="source_url"]').value.trim(),
        };
        const file = menuForm.querySelector('[name="image"]').files[0];
        if (file) body.image = await compressImageFile(file, 800, 360000);
        await api("/api/owner/restaurants/" + restId + "/menus", { method: "POST", body: body });
        toast("เพิ่มเมนูอาหารแล้ว");
        renderAdminTab();
      } catch (err) {
        toast(err.message);
      }
      return;
    }
    const form = e.target.closest("form[data-admin-form]");
    if (!form) return;
    e.preventDefault();
    const isEdit = form.dataset.adminForm === "restaurant-edit";
    const body = {
      name: form.querySelector('[name="name"]').value.trim(),
      province: form.querySelector('[name="province"]').value,
      district: form.querySelector('[name="district"]').value.trim(),
      subdistrict: form.querySelector('[name="subdistrict"]').value.trim(),
      address: form.querySelector('[name="address"]').value.trim(),
      phone: form.querySelector('[name="phone"]').value.trim(),
      hours: form.querySelector('[name="hours"]').value.trim(),
      open_status: form.querySelector('[name="open_status"]').value,
      price_min: form.querySelector('[name="price_min"]').value,
      price_max: form.querySelector('[name="price_max"]').value,
      lat: form.querySelector('[name="lat"]').value,
      lng: form.querySelector('[name="lng"]').value,
      about: form.querySelector('[name="about"]').value.trim(),
      category_ids: Array.from(form.querySelectorAll('input[name="category_ids"]:checked')).map((c) => Number(c.value)),
    };
    if (isEdit) {
      const mod = form.querySelector('[name="moderation_status"]');
      if (mod) body.moderation_status = mod.value;
    }
    try {
      if (isEdit) await api("/api/admin/restaurants/" + form.dataset.id, { method: "PUT", body: body });
      else await api("/api/admin/restaurants", { method: "POST", body: body });
      toast(isEdit ? "บันทึกข้อมูลร้านแล้ว" : "เพิ่มร้านอาหารแล้ว");
      renderAdminTab();
    } catch (err) {
      toast(err.message);
    }
  };

  renderAdminTab();
}

async function renderFun() {
  const el = setPage("fun");
  const features = [
    ["#/journey", "journey", "My Food Journey", "บันทึกเมนู ร้าน จังหวัด ภาพอาหาร และความรู้สึกหลังรับประทาน พร้อมการ์ดภาพการ์ตูน"],
    ["#/passport", "passport", "Halal Food Passport", "สะสมตราประทับจังหวัดที่เคยไปกิน ดูแผนที่ประเทศไทยและร้านที่เคยบันทึก"],
    ["#/quiz", "quiz", "Food Personality Quiz", "ตอบคำถามสั้น ๆ ค้นหาสไตล์อาหารและตัวการ์ตูนประจำตัวของคุณ"],
    ["#/surprise", "surprise", "Surprise Me", "เลือกพื้นที่หรือประเภทอาหาร แล้วให้ระบบสุ่มร้านอาหารฮาลาลจากฐานข้อมูลจริง"],
    ["#/missions", "missions", "Food Explorer Missions", "ทำภารกิจนักสำรวจอาหาร รับเหรียญตราดิจิทัลและภาพการ์ตูนแสดงความสำเร็จ"],
  ];
  el.innerHTML =
    '<div class="fun-hero"><div><span class="hero-badge">HALAL MEAL FOOD SPECIAL</span><h1>กิจกรรมพิเศษกับ Halal Buddy</h1><p>เล่น สะสม และบันทึกเรื่องราวอาหารฮาลาลของคุณด้วยฟีเจอร์ที่สนุกและเชื่อมกับข้อมูลจริง</p></div>' +
    '<div class="mascot-stage">' + mascotSVG("happy", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
    '<div class="feature-grid">' +
    features.map((f) => '<a class="feature-card" href="' + f[0] + '"><span class="feature-icon">' + specialIcon(f[1]) + "</span><h3>" + f[2] + "</h3><p>" + f[3] + '</p><span class="feature-link">เปิดใช้งาน</span></a>').join("") +
    "</div>";
}

async function renderJourney() {
  const el = setPage("journey");
  if (!ME) {
    el.innerHTML =
      '<div class="fun-hero"><div><span class="hero-badge">My Food Journey</span><h1>บันทึกประสบการณ์การรับประทานอาหาร</h1><p>เข้าสู่ระบบเพื่อบันทึกเมนู ร้าน จังหวัด ภาพอาหาร และความรู้สึกของคุณ</p></div><div class="mascot-stage">' + mascotSVG("happy", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
      loginRequiredHTML("เข้าสู่ระบบเพื่อเริ่มบันทึก My Food Journey และสะสมตราประทับจังหวัด");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลด My Food Journey...");
  try {
    const meta = await ensureMeta();
    const restData = await api("/api/restaurants?limit=500");
    const restaurants = restData.items || [];
    const journeys = await api("/api/journeys");
    const provOpts = '<option value="">ทุกจังหวัด</option>' + (meta.provinces || []).map((p) => '<option value="' + esc(p.name_th) + '">' + esc(p.name_th) + "</option>").join("");
    const feelingOpts = JOURNEY_FEELINGS.map((f, i) => '<label class="feeling-chip"><input type="radio" name="j-feeling" value="' + esc(f) + '"' + (i === 0 ? " checked" : "") + "> " + esc(f) + "</label>").join("");
    el.innerHTML =
      '<div class="fun-hero"><div><span class="hero-badge">My Food Journey</span><h1>บันทึกประสบการณ์การรับประทานอาหาร</h1><p>เลือกเมนู เลือกร้าน เลือกจังหวัด เพิ่มภาพอาหารและความรู้สึก แล้วรับการ์ดภาพการ์ตูนน่ารักที่บันทึกหรือแชร์ได้</p></div>' +
      '<div class="mascot-stage">' + mascotSVG("happy", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
      '<form id="journey-form" class="form-card">' +
      '<div class="form-grid">' +
      '<label><span>จังหวัด *</span><select id="j-province">' + provOpts + "</select></label>" +
      '<label><span>ร้านอาหาร *</span><select id="j-restaurant"><option value="">เลือกร้านอาหาร</option></select></label>' +
      '<label class="full"><span>เมนูอาหารที่รับประทาน *</span><select id="j-menu"><option value="">เลือกร้านอาหารก่อน</option></select>' +
      '<input id="j-menu-custom" type="text" maxlength="150" placeholder="พิมพ์ชื่อเมนูอาหาร" hidden style="margin-top:0.4rem"></label>' +
      '<div class="full"><span>ความรู้สึกหลังรับประทาน *</span><div class="feeling-grid">' + feelingOpts + '</div></div>' +
      '<label class="full"><span>บันทึกเพิ่มเติม</span><textarea id="j-note" rows="2" maxlength="500" placeholder="เล่าเรื่องรสชาติหรือบรรยากาศที่ประทับใจ"></textarea></label>' +
      '<label class="full"><span>ภาพอาหาร (ไม่บังคับ)</span><input id="j-image" type="file" accept="image/*"><div class="upload-preview" id="j-image-preview"></div></label>' +
      "</div>" +
      '<p class="note" id="j-note-msg"></p>' +
      '<div class="btn-row"><button type="submit" class="btn btn-primary" id="j-submit">บันทึกประสบการณ์</button><a class="btn btn-ghost" href="#/fun">กลับกิจกรรมพิเศษ</a></div>' +
      "</form>" +
      '<div id="journey-result"></div>' +
      '<div class="section-head"><h2>ประสบการณ์ที่บันทึกไว้</h2><span class="help-text">เรียกดูย้อนหลังได้ทุกครั้ง</span></div>' +
      '<div id="journey-history"></div>';

    function populateRestaurants() {
      const prov = byId("j-province").value;
      const list = prov ? restaurants.filter((r) => r.province === prov) : restaurants;
      byId("j-restaurant").innerHTML = '<option value="">เลือกร้านอาหาร</option>' + list.map((r) => '<option value="' + r.id + '">' + esc(r.name) + " • " + esc(r.province) + "</option>").join("");
      byId("j-menu").innerHTML = '<option value="">เลือกร้านอาหารก่อน</option>';
      byId("j-menu-custom").hidden = true;
      byId("j-menu-custom").value = "";
      if (!list.length) byId("j-note-msg").textContent = "ยังไม่มีร้านอาหารที่อนุมัติแล้วในพื้นที่นี้ ลองเลือกจังหวัดอื่นหรือกลับมาหลังแอดมินอนุมัติร้าน";
      else byId("j-note-msg").textContent = "";
    }

    function renderHistory(list) {
      const box = byId("journey-history");
      if (!list.length) {
        box.innerHTML = '<p class="note">ยังไม่มีประสบการณ์ที่บันทึกไว้ เริ่มบันทึกมื้อแรกของคุณได้เลย</p>';
        return;
      }
      box.innerHTML = '<div class="journey-list">' + list.map((j) =>
        '<article class="journey-item">' +
        '<div class="j-thumb">' + (j.image ? '<img src="' + esc(j.image) + '" alt="ภาพอาหาร ' + esc(j.menu_name) + '" data-lightbox="' + esc(j.image) + '">' : "ไม่มีภาพ") + "</div>" +
        '<div style="flex:1;min-width:0"><h3>' + esc(j.menu_name) + '</h3>' +
        '<p><a href="#/restaurant/' + j.restaurant_id + '">' + esc(j.restaurant_name || "ร้านอาหาร") + "</a> • " + esc(j.province) + (j.district ? " • " + esc(j.district) : "") + "</p>" +
        '<p><span class="badge badge-certified">' + esc(j.feeling) + "</span> " + (j.menu_price !== null ? "฿" + j.menu_price : "") + "</p>" +
        (j.note ? "<p>" + esc(j.note) + "</p>" : "") +
        '<p class="notif-date">' + esc(fmtDate(j.created_at)) + "</p>" +
        '<button type="button" class="btn btn-danger btn-sm" data-del-journey="' + j.id + '">ลบประสบการณ์นี้</button></div></article>'
      ).join("") + "</div>";
    }

    populateRestaurants();
    renderHistory(journeys);

    byId("j-province").addEventListener("change", populateRestaurants);
    byId("j-restaurant").addEventListener("change", async () => {
      const id = byId("j-restaurant").value;
      const sel = byId("j-menu");
      byId("j-menu-custom").hidden = true;
      if (!id) {
        sel.innerHTML = '<option value="">เลือกร้านอาหารก่อน</option>';
        return;
      }
      const rest = restaurants.find((r) => r.id === Number(id));
      if (rest) byId("j-province").value = rest.province;
      sel.innerHTML = '<option value="">กำลังโหลดเมนู...</option>';
      try {
        const detail = await api("/api/restaurants/" + id);
        const menus = detail.menus || [];
        sel.innerHTML = '<option value="">เลือกเมนูอาหาร</option>' + menus.map((m) => '<option value="' + m.id + '">' + esc(m.name) + (m.price > 0 ? " • ฿" + m.price : "") + "</option>").join("") + '<option value="__custom">อื่น ๆ (พิมพ์ชื่อเมนูเอง)</option>';
        if (!menus.length) {
          sel.value = "__custom";
          byId("j-menu-custom").hidden = false;
        }
        byId("j-menu-custom").dataset.menus = String(menus.length);
      } catch (err) {
        sel.innerHTML = '<option value="__custom">พิมพ์ชื่อเมนูเอง</option>';
        byId("j-menu-custom").hidden = false;
        toast(err.message);
      }
    });
    byId("j-menu").addEventListener("change", () => {
      byId("j-menu-custom").hidden = byId("j-menu").value !== "__custom";
      if (!byId("j-menu-custom").hidden) byId("j-menu-custom").focus();
    });
    byId("j-image").addEventListener("change", (e) => filePreviewHTML(e.target, byId("j-image-preview")));

    byId("journey-history").addEventListener("click", async (e) => {
      const del = e.target.closest("[data-del-journey]");
      if (!del) return;
      if (!window.confirm("ลบประสบการณ์นี้?")) return;
      try {
        await api("/api/journeys/" + del.dataset.delJourney, { method: "DELETE" });
        toast("ลบประสบการณ์แล้ว");
        renderJourney();
      } catch (err) {
        toast(err.message);
      }
    });

    byId("journey-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      const msg = byId("j-note-msg");
      msg.className = "note error";
      msg.textContent = "";
      const restId = byId("j-restaurant").value;
      const menuVal = byId("j-menu").value;
      let menuId = null;
      let menuName = "";
      if (!restId) {
        msg.textContent = "กรุณาเลือกร้านอาหาร";
        return;
      }
      if (!menuVal) {
        msg.textContent = "กรุณาเลือกเมนูอาหาร";
        return;
      }
      if (menuVal === "__custom") {
        menuName = byId("j-menu-custom").value.trim();
        if (!menuName) {
          msg.textContent = "กรุณาพิมพ์ชื่อเมนูอาหาร";
          return;
        }
      } else menuId = Number(menuVal);
      const feelInput = document.querySelector('input[name="j-feeling"]:checked');
      if (!feelInput) {
        msg.textContent = "กรุณาเลือกความรู้สึกหลังรับประทาน";
        return;
      }
      const btn = byId("j-submit");
      btn.disabled = true;
      btn.textContent = "กำลังบันทึก...";
      try {
        const file = byId("j-image").files[0];
        const image = file ? await compressImageFile(file, 900, 500000) : "";
        const data = await api("/api/journeys", {
          method: "POST",
          body: { restaurant_id: Number(restId), menu_id: menuId, menu_name: menuName, feeling: feelInput.value, note: byId("j-note").value.trim(), image: image },
        });
        const j = data.journey;
        const resultData = {
          activity: "My Food Journey",
          title: j.restaurant_name || "ร้านอาหาร",
          result: j.menu_name + " • " + j.feeling,
          details: "จังหวัด " + j.province + (j.district ? " • อำเภอ " + j.district : "") + (j.note ? " • " + j.note : ""),
          date: fmtDate(j.created_at),
          image: j.image || "",
          mood: "star",
        };
        let out = cartoonResultHTML(resultData);
        if (data.unlocked_badges && data.unlocked_badges.length) {
          out += cartoonResultHTML({
            activity: "Food Explorer Missions",
            title: "ภารกิจสำเร็จ!",
            result: "ได้รับเหรียญตรา " + data.unlocked_badges.map((b) => b.badge_name).join(", "),
            details: data.unlocked_badges.map((b) => b.title).join(" • "),
            date: fmtDate(new Date().toISOString()),
            mood: "star",
            badges: data.unlocked_badges,
          });
        }
        const resultBox = byId("journey-result");
        resultBox.innerHTML = out;
        resultBox.scrollIntoView({ behavior: "smooth", block: "center" });
        toast("บันทึกประสบการณ์แล้ว");
        byId("j-note").value = "";
        const imageInput = byId("j-image");
        imageInput.value = "";
        byId("j-image-preview").innerHTML = "";
        const updated = await api("/api/journeys");
        renderHistory(updated);
        refreshNotifDot();
        btn.disabled = false;
        btn.textContent = "บันทึกประสบการณ์";
      } catch (err) {
        msg.textContent = err.message;
        btn.disabled = false;
        btn.textContent = "บันทึกประสบการณ์";
      }
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "journey-retry");
    byId("journey-retry").addEventListener("click", renderJourney);
  }
}

async function renderPassport() {
  const el = setPage("passport");
  if (!ME) {
    el.innerHTML =
      '<div class="fun-hero"><div><span class="hero-badge">Halal Food Passport</span><h1>พาสปอร์ตนักสำรวจอาหารฮาลาล</h1><p>สะสมตราประทับจังหวัดที่คุณค้นพบร้านอาหารฮาลาล</p></div><div class="mascot-stage">' + mascotSVG("star", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
      loginRequiredHTML("เข้าสู่ระบบเพื่อสะสมตราประทับจังหวัดและดูพาสปอร์ตของคุณ");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลด Halal Food Passport...");
  try {
    const meta = await ensureMeta();
    const data = await api("/api/passport");
    const stamps = data.stamps || [];
    const stampMap = new Map(stamps.map((s) => [s.province, s]));
    const markers = stamps
      .filter((s) => typeof s.lat === "number" && typeof s.lng === "number" && s.restaurant_id)
      .map((s) => ({ id: Number(s.restaurant_id), name: s.restaurant_name || s.province, lat: s.lat, lng: s.lng, province: s.province }));
    const stampHtml = (meta.provinces || []).map((p) => {
      const st = stampMap.get(p.name_th);
      return '<div class="stamp' + (st ? " earned" : "") + '"><span class="seal">' + (st ? "ตรา" : "ว่าง") + "</span><span>" + esc(p.name_th) + (st ? "<br><small>" + esc(st.restaurant_name || "ค้นพบแล้ว") + "</small>" : "") + "</span></div>";
    }).join("");
    const visited = data.visited_restaurants || [];
    const card = cartoonResultHTML({
      activity: "Halal Food Passport",
      title: "พาสปอร์ตนักสำรวจอาหารฮาลาล",
      result: "สะสมแล้ว " + data.province_count + " / " + data.total_provinces + " จังหวัด",
      details: "บันทึกประสบการณ์ " + data.journey_count + " ครั้ง • ร้านอาหารที่เคยค้นพบ " + visited.length + " ร้าน",
      date: fmtDate(new Date().toISOString()),
      mood: "star",
    });
    el.innerHTML =
      '<div class="passport-header"><div><span class="hero-badge" style="background:rgba(255,255,255,0.16);color:#fff">Halal Food Passport</span><h1>พาสปอร์ตนักสำรวจอาหารฮาลาล</h1><p>ทุกจังหวัดที่คุณค้นพบร้านอาหารจะได้ตราประทับประจำจังหวัด</p></div>' +
      '<div class="passport-count"><strong>' + data.province_count + " / " + data.total_provinces + "</strong><small>จังหวัดที่สำรวจแล้ว</small></div></div>" +
      '<div style="display:flex;gap:0.8rem;align-items:center;flex-wrap:wrap;margin-bottom:0.8rem">' + mascotSVG("star", "tiny mascot-bounce") + card + "</div>" +
      '<div class="detail-card"><h2>แผนที่ประเทศไทย</h2><div id="passport-map" class="tile-map passport-map" aria-label="แผนที่ประเทศไทย"></div><div id="passport-map-info"><p class="note">หมุดบนแผนที่แสดงร้านอาหารที่คุณเคยบันทึกไว้ (เฉพาะร้านที่มีพิกัดจริงในระบบ)</p></div></div>' +
      '<div class="detail-card"><h2>ตราประทับประจำจังหวัด (' + data.province_count + "/" + data.total_provinces + ')</h2><div class="stamp-grid">' + stampHtml + "</div></div>" +
      '<div class="section-head"><h2>ร้านอาหารที่เคยบันทึก</h2><span class="help-text">รวมร้านโปรดและร้านใน My Food Journey</span></div>' +
      (visited.length ? '<div class="rest-grid">' + visited.map(restaurantCardHTML).join("") + "</div>" : emptyHTML("ยังไม่มีร้านอาหารที่เคยบันทึก", "ลองบันทึก My Food Journey หรือเพิ่มร้านโปรด แล้วกลับมาดูพาสปอร์ตของคุณ", '<a class="btn btn-primary" href="#/journey">บันทึก My Food Journey</a>'));
    renderTileMap(byId("passport-map"), markers, {
      zoom: 6,
      lat: 13.75,
      lng: 100.5,
      onSelect: (id) => {
        const st = stamps.find((s) => Number(s.restaurant_id) === Number(id));
        const info = byId("passport-map-info");
        if (!info || !st) return;
        info.innerHTML = '<div class="card" style="margin-top:0.6rem"><strong>' + esc(st.restaurant_name || "ร้านอาหาร") + "</strong><p class=\"rest-meta\">จังหวัด" + esc(st.province) + " • " + esc(fmtDate(st.created_at)) + '</p><a class="btn btn-outline btn-sm" href="#/restaurant/' + st.restaurant_id + '">ดูรายละเอียดร้าน</a></div>';
      },
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "passport-retry");
    byId("passport-retry").addEventListener("click", renderPassport);
  }
}

async function renderQuiz() {
  const el = setPage("quiz");
  el.innerHTML = loadingHTML("กำลังโหลด Food Personality Quiz...");
  try {
    const meta = await ensureMeta();
    let history = [];
    if (ME) {
      try {
        history = await api("/api/quiz/results");
      } catch {}
    }
    let qIndex = 0;
    let answers = [];
    let scores = { spicy: 0, sweet: 0, seaside: 0, cafe: 0, classic: 0 };

    el.innerHTML =
      '<div class="fun-hero"><div><span class="hero-badge">Food Personality Quiz</span><h1>ค้นหาสไตล์อาหารที่ใช่สำหรับคุณ</h1><p>ตอบคำถามสั้น ๆ 4 ข้อ แล้วรับตัวการ์ตูนประจำตัวพร้อมคำแนะนำหมวดหมู่ร้านอาหารที่ตรงกับความสนใจ</p></div>' +
      '<div class="mascot-stage">' + mascotSVG("wink", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
      '<div id="quiz-area"></div>' +
      '<div class="section-head"><h2>ผลแบบทดสอบย้อนหลัง</h2></div><div id="quiz-history"></div>';

    const area = () => byId("quiz-area");

    function renderHistory() {
      const box = byId("quiz-history");
      if (!box) return;
      if (!ME) {
        box.innerHTML = '<p class="note"><a href="#/login">เข้าสู่ระบบ</a> เพื่อบันทึกผลแบบทดสอบและเรียกดูย้อนหลัง</p>';
        return;
      }
      if (!history.length) {
        box.innerHTML = '<p class="note">ยังไม่มีประวัติการทำแบบทดสอบของคุณ</p>';
        return;
      }
      box.innerHTML = '<div class="list-stack">' + history.map((h) => {
        const p = QUIZ_PERSONALITIES[h.personality] || { name: h.personality, badge: "" };
        return '<div class="notif-item"><div class="admin-item-head"><div><h3>' + esc(p.name) + ' <span class="personality-badge">' + esc(p.badge) + '</span></h3><p class="notif-date">' + esc(fmtDate(h.created_at)) + "</p></div></div></div>";
      }).join("") + "</div>";
    }

    function finishQuiz() {
      const keys = ["spicy", "sweet", "seaside", "cafe", "classic"];
      let best = keys[0];
      keys.forEach((k) => {
        if (scores[k] > scores[best]) best = k;
      });
      const p = QUIZ_PERSONALITIES[best];
      const catLinks = (p.categories || []).map((slug) => {
        const cat = (meta.categories || []).find((c) => c.slug === slug);
        return '<a class="badge badge-certified" style="text-decoration:none" href="#/category/' + encodeURIComponent(slug) + '">' + esc(cat ? cat.name : slug) + "</a>";
      }).join(" ");
      const now = fmtDate(new Date().toISOString());
      const resultMarkup = (date, saved) =>
        '<div class="quiz-box">' +
        '<div class="quiz-result-head">' + mascotSVG(p.mood, "small mascot-bounce") +
        '<div><span class="personality-badge">' + esc(p.badge) + '</span><h2>' + esc(p.name) + "</h2><p class=\"note\">" + esc(p.desc) + "</p>" +
        '<p><span class="help-text">หมวดหมู่ที่แนะนำ:</span> ' + catLinks + "</p></div></div>" +
        cartoonResultHTML({
          activity: "Food Personality Quiz",
          title: p.name,
          result: "ตัวการ์ตูนประจำตัว: " + p.badge,
          details: p.desc + " • หมวดหมู่ที่แนะนำ: " + (p.categories || []).map((slug) => {
            const c = (meta.categories || []).find((x) => x.slug === slug);
            return c ? c.name : slug;
          }).join(", "),
          date: date,
          mood: p.mood,
        }) +
        (ME ? '<p class="note success">' + (saved ? "บันทึกผลแบบทดสอบของคุณแล้ว" : "กำลังบันทึกผล...") + "</p>" : '<p class="note"><a href="#/login">เข้าสู่ระบบ</a> เพื่อบันทึกผลและดูย้อนหลัง</p>') +
        '<div class="btn-row"><button type="button" class="btn btn-primary" id="quiz-retake">ทำแบบทดสอบอีกครั้ง</button><a class="btn btn-outline" href="#/fun">กลับกิจกรรมพิเศษ</a></div></div>';

      if (ME) {
        area().innerHTML = resultMarkup(now, false);
        byId("quiz-retake").addEventListener("click", startQuiz);
        api("/api/quiz/results", { method: "POST", body: { answers: answers, personality: best } })
          .then(async (saved) => {
            const date = fmtDate(saved.result.created_at);
            area().innerHTML = resultMarkup(date, true);
            byId("quiz-retake").addEventListener("click", startQuiz);
            try {
              history = await api("/api/quiz/results");
              renderHistory();
            } catch {}
          })
          .catch((err) => {
            toast(err.message);
          });
      } else {
        area().innerHTML = resultMarkup(now, false);
        byId("quiz-retake").addEventListener("click", startQuiz);
      }
    }

    function renderQuestion() {
      if (qIndex >= QUIZ_QUESTIONS.length) {
        finishQuiz();
        return;
      }
      const q = QUIZ_QUESTIONS[qIndex];
      const pct = Math.round((qIndex / QUIZ_QUESTIONS.length) * 100);
      area().innerHTML =
        '<div class="quiz-box">' +
        '<div class="quiz-progress"><span style="width:' + pct + '%"></span></div>' +
        '<p class="help-text">คำถามข้อ ' + (qIndex + 1) + " จาก " + QUIZ_QUESTIONS.length + "</p>" +
        '<div class="quiz-question">' + mascotSVG("happy", "tiny") + "<h2>" + esc(q.q) + "</h2></div>" +
        '<div class="quiz-options">' + q.options.map((opt, i) =>
          '<button type="button" class="quiz-option" data-quiz-opt="' + i + '"><span class="quiz-art">' + quizIllustration(opt.art) + "</span><span>" + esc(opt.text) + "</span><small>" + esc(opt.sub) + "</small></button>"
        ).join("") + "</div></div>";
      area().querySelectorAll("[data-quiz-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.dataset.quizOpt);
          const opt = q.options[idx];
          answers.push({ question: qIndex, option: idx, text: opt.text });
          Object.keys(opt.scores).forEach((k) => {
            scores[k] = (scores[k] || 0) + opt.scores[k];
          });
          qIndex += 1;
          renderQuestion();
        });
      });
    }

    function startQuiz() {
      qIndex = 0;
      answers = [];
      scores = { spicy: 0, sweet: 0, seaside: 0, cafe: 0, classic: 0 };
      renderQuestion();
    }

    startQuiz();
    renderHistory();
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "quiz-retry");
    byId("quiz-retry").addEventListener("click", renderQuiz);
  }
}

async function renderSurprise() {
  const el = setPage("surprise");
  el.innerHTML = loadingHTML("กำลังโหลด Surprise Me...");
  try {
    const meta = await ensureMeta();
    const provOpts = '<option value="">ทุกจังหวัด</option>' + (meta.provinces || []).map((p) => '<option value="' + esc(p.name_th) + '">' + esc(p.name_th) + "</option>").join("");
    const catOpts = '<option value="">ทุกประเภทอาหาร</option>' + (meta.categories || []).map((c) => '<option value="' + esc(c.slug) + '">' + esc(c.name) + "</option>").join("");
    el.innerHTML =
      '<div class="surprise-hero">' + mascotSVG("wow", "small mascot-bounce") +
      '<div><span class="hero-badge">Surprise Me</span><h1>ให้ Halal Buddy สุ่มร้านอาหารให้คุณ</h1><p>เลือกจังหวัด อำเภอ หรือประเภทอาหาร แล้วกดปุ่มสุ่ม ระบบจะสุ่มร้านอาหารฮาลาลจากฐานข้อมูลจริงพร้อมเมนูและเส้นทาง</p></div></div>' +
      '<div class="surprise-panel"><div class="form-grid three">' +
      '<label><span>จังหวัด</span><select id="sp-province">' + provOpts + "</select></label>" +
      '<label><span>อำเภอ/เขต</span><select id="sp-district"><option value="">ทุกอำเภอ/เขต</option></select></label>' +
      '<label><span>ประเภทอาหาร</span><select id="sp-category">' + catOpts + "</select></label>" +
      "</div>" +
      '<div class="btn-row"><button type="button" class="btn btn-primary" id="sp-roll">สุ่มร้านอาหารให้ฉัน</button><span class="help-text" id="sp-msg"></span></div></div>' +
      '<div id="sp-result"><p class="note">ยังไม่ได้สุ่มร้าน กดปุ่มด้านบนเพื่อเริ่มต้น</p></div>';

    byId("sp-province").addEventListener("change", async () => {
      const prov = byId("sp-province").value;
      const distSel = byId("sp-district");
      distSel.innerHTML = '<option value="">ทุกอำเภอ/เขต</option>';
      if (!prov) return;
      try {
        const data = await api("/api/areas?province=" + encodeURIComponent(prov));
        distSel.innerHTML = '<option value="">ทุกอำเภอ/เขต</option>' + (data.districts || []).map((d) => '<option value="' + esc(d) + '">' + esc(d) + "</option>").join("");
      } catch {}
    });

    function renderSurpriseResult(data) {
      const r = data.restaurant;
      const menus = data.menus || [];
      const box = byId("sp-result");
      const card = cartoonResultHTML({
        activity: "Surprise Me",
        title: r.name,
        result: "สุ่มได้ร้านนี้!",
        details: (r.categories || []).map((c) => c.name).join(", ") + " • " + r.province + (r.district ? " • " + r.district : ""),
        date: fmtDate(new Date().toISOString()),
        image: r.cover_image || "",
        mood: "wow",
      });
      const menusHtml = menus.length
        ? menus.map((m) =>
            '<div class="menu-item" style="margin-top:0.5rem">' +
            '<div class="menu-thumb">' + (m.image ? '<img src="' + esc(m.image) + '" alt="ภาพเมนู ' + esc(m.name) + '" data-lightbox="' + esc(m.image) + '">' : "ยังไม่มีภาพ") + "</div>" +
            '<div class="menu-info"><h4>' + esc(m.name) + (m.available ? ' <span class="badge badge-certified">พร้อมจำหน่าย</span>' : ' <span class="badge badge-expired">ไม่พร้อมจำหน่าย</span>') + "</h4>" +
            (m.category_name ? "<p>" + esc(m.category_name) + "</p>" : "") +
            (m.description ? "<p>" + esc(m.description) + "</p>" : "") +
            '<p class="menu-price">' + (m.price > 0 ? "฿" + m.price : "ยังไม่ระบุราคา") + "</p></div></div>"
          ).join("")
        : '<p class="note">ยังไม่มีข้อมูลเมนูอาหารของร้านนี้</p>';
      const navigate = typeof r.lat === "number" && typeof r.lng === "number"
        ? '<a class="btn btn-primary btn-sm" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + r.lat + "," + r.lng + '">นำทางด้วย Google Maps</a>'
        : '<button type="button" class="btn btn-outline btn-sm" disabled>ยังไม่มีข้อมูลพิกัดสำหรับนำทาง</button>';
      box.innerHTML =
        card +
        '<div class="surprise-result-card">' +
        '<div class="surprise-cover">' + (r.cover_image ? '<img src="' + esc(r.cover_image) + '" alt="ภาพร้าน ' + esc(r.name) + '">' : "ยังไม่มีภาพร้าน") + "</div>" +
        '<div><div class=\"badge-row\">' + halalBadge(r.halal_status) + categoryBadges(r.categories) + openBadge(r.open_status) + "</div>" +
        '<h2><a href="#/restaurant/' + r.id + '">' + esc(r.name) + "</a></h2>" +
        '<p class="rest-meta">' + esc(r.province) + (r.district ? " • " + esc(r.district) : "") + (r.subdistrict ? " • " + esc(r.subdistrict) : "") + "</p>" +
        '<p class="rest-meta">ที่อยู่: ' + esc(r.address || "ยังไม่มีข้อมูล") + "</p>" +
        '<p class="rest-meta">โทร: ' + (r.phone ? '<a href="tel:' + esc(r.phone) + '">' + esc(r.phone) + "</a>" : "ยังไม่มีข้อมูล") + " • เวลา: " + esc(r.hours || "ยังไม่มีข้อมูล") + "</p>" +
        '<p class="rest-meta">' + esc(priceText(r)) + " • " + ratingHTML(r) + "</p>" +
        '<p class="rest-meta">แหล่งข้อมูล: ' + esc(sourceLabel(r.source)) + "</p>" +
        (r.about ? '<p class="rest-desc">' + esc(r.about) + "</p>" : "") +
        '<div class="btn-row"><a class="btn btn-outline btn-sm" href="#/restaurant/' + r.id + '">ดูรายละเอียดร้าน</a>' + navigate + "</div>" +
        '<h3 style="margin-top:0.8rem">เมนูอาหาร</h3>' + menusHtml +
        "</div></div>";
    }

    byId("sp-roll").addEventListener("click", async () => {
      const msg = byId("sp-msg");
      msg.textContent = "";
      const params = new URLSearchParams();
      const province = byId("sp-province").value;
      const district = byId("sp-district").value;
      const category = byId("sp-category").value;
      if (province) params.set("province", province);
      if (district) params.set("district", district);
      if (category) params.set("category", category);
      const box = byId("sp-result");
      box.innerHTML = loadingHTML("Halal Buddy กำลังสุ่มร้านอาหาร...");
      try {
        const data = await api("/api/surprise" + (params.toString() ? "?" + params.toString() : ""));
        renderSurpriseResult(data);
      } catch (err) {
        box.innerHTML = '<div class="state-box">' + mascotSVG("wow", "small") + "<h3>ยังไม่พบร้านที่ตรงเงื่อนไข</h3><p>" + esc(err.message) + '</p><a class="btn btn-outline" href="#/add">เพิ่มร้านอาหาร</a></div>';
      }
    });
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "surprise-retry");
    byId("surprise-retry").addEventListener("click", renderSurprise);
  }
}

async function renderMissions() {
  const el = setPage("missions");
  if (!ME) {
    el.innerHTML =
      '<div class="fun-hero"><div><span class="hero-badge">Food Explorer Missions</span><h1>ภารกิจนักสำรวจอาหาร</h1><p>ทำภารกิจเพื่อรับเหรียญตราดิจิทัลและภาพการ์ตูนแสดงความสำเร็จ</p></div><div class="mascot-stage">' + mascotSVG("star", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
      loginRequiredHTML("เข้าสู่ระบบเพื่อเริ่มสะสมภารกิจและเหรียญตราของคุณ");
    return;
  }
  el.innerHTML = loadingHTML("กำลังโหลดภารกิจ...");
  try {
    const data = await api("/api/missions");
    const missions = data.missions || [];
    const badges = data.badges || [];
    const newly = data.newly_earned || [];
    const doneCount = missions.filter((m) => m.completed).length;
    let successHtml = "";
    if (newly.length) {
      successHtml = cartoonResultHTML({
        activity: "Food Explorer Missions",
        title: "ภารกิจสำเร็จ!",
        result: "ได้รับเหรียญตรา " + newly.map((b) => b.badge_name).join(", "),
        details: newly.map((b) => b.title).join(" • "),
        date: fmtDate(new Date().toISOString()),
        mood: "star",
        badges: newly,
      });
    } else if (badges.length) {
      const latest = badges[0];
      successHtml = cartoonResultHTML({
        activity: "Food Explorer Missions",
        title: "เหรียญตราล่าสุดของคุณ",
        result: latest.badge_name,
        details: "ได้รับเมื่อ " + fmtDate(latest.earned_at),
        date: fmtDate(latest.earned_at),
        mood: "star",
      });
    }
    const missionHtml = missions.map((m) =>
      '<div class="mission-card' + (m.completed ? " done" : "") + '">' +
      '<div class="mission-head"><div class="mission-coin">' + esc(String(m.badge_name || "").slice(0, 2)) + '</div><div><h3>' + esc(m.title) + (m.completed ? ' <span class="badge badge-certified">สำเร็จ</span>' : "") + "</h3><p>" + esc(m.description) + "</p></div></div>" +
      '<div class="progress-bar"><span style="width:' + Math.max(0, Math.min(100, Math.round((m.progress / m.goal) * 100))) + '%"></span></div>' +
      '<p class="rest-meta">ความคืบหน้า ' + m.progress + " / " + m.goal + (m.earned_at ? " • ได้รับเมื่อ " + esc(fmtDate(m.earned_at)) : "") + "</p></div>"
    ).join("");
    const badgeHtml = badges.length
      ? '<div class="badge-collection">' + badges.map((b) => '<span class="badge-pill"><span class="mission-coin">' + esc(String(b.badge_name || "").slice(0, 2)) + "</span>" + esc(b.badge_name || b.mission_key) + "</span>").join("") + "</div>"
      : '<p class="note">ยังไม่มีเหรียญตรา ทำภารกิจด้านบนเพื่อรับเหรียญแรกของคุณ</p>';
    el.innerHTML =
      '<div class="fun-hero"><div><span class="hero-badge">Food Explorer Missions</span><h1>ภารกิจนักสำรวจอาหาร</h1><p>คุณทำสำเร็จแล้ว ' + doneCount + " / " + missions.length + ' ภารกิจ สะสมเหรียญตราและกลับมาทำภารกิจใหม่ได้เรื่อย ๆ</p></div>' +
      '<div class="mascot-stage">' + mascotSVG("star", "mascot-bounce") + "<span>Halal Buddy</span></div></div>" +
      successHtml +
      '<div class="section-head"><h2>ภารกิจของคุณ</h2></div>' +
      '<div class="mission-list">' + missionHtml + "</div>" +
      '<div class="section-head"><h2>เหรียญตราที่ได้รับ</h2></div>' +
      badgeHtml +
      '<div class="btn-row"><a class="btn btn-primary" href="#/journey">ไปบันทึก My Food Journey</a><a class="btn btn-outline" href="#/passport">ดู Halal Food Passport</a></div>';
    refreshNotifDot();
  } catch (e) {
    el.innerHTML = errorHTML(e.message, "missions-retry");
    byId("missions-retry").addEventListener("click", renderMissions);
  }
}

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, qs] = raw.split("?");
  return { parts: path ? path.split("/") : [], query: new URLSearchParams(qs || "") };
}

const PAGE_ROUTES = {
  "": { page: "home", nav: "home", title: "หน้าแรก", run: () => renderHome() },
  explore: { page: "explore", nav: "explore", title: "ค้นหาร้านอาหาร", run: (parts, q) => renderExplore(q) },
  map: { page: "map", nav: "map", title: "แผนที่", run: (parts, q) => renderMap(q) },
  categories: { page: "categories", nav: "categories", title: "หมวดหมู่อาหาร", run: () => renderCategories() },
  favorites: { page: "favorites", nav: "favorites", title: "ร้านโปรด", run: () => renderFavorites() },
  add: { page: "add", nav: "add", title: "เพิ่มร้านอาหาร", run: () => renderAdd() },
  profile: { page: "profile", nav: "profile", title: "โปรไฟล์ผู้ใช้งาน", run: () => renderProfile() },
  owner: { page: "owner", nav: "owner", title: "จัดการร้านของฉัน", run: () => renderOwner() },
  admin: { page: "admin", nav: "admin", title: "แดชบอร์ดผู้ดูแลระบบ", run: () => renderAdmin() },
  notifications: { page: "notifications", nav: "notifications", title: "การแจ้งเตือน", run: () => renderNotifications() },
  report: { page: "report", nav: "", title: "แจ้งข้อมูลและปัญหา", run: (parts, q) => renderReport(q) },
  login: { page: "login", nav: "", title: "เข้าสู่ระบบ", run: () => renderLogin() },
  register: { page: "register", nav: "", title: "สมัครสมาชิก", run: () => renderRegister() },
  forgot: { page: "forgot", nav: "", title: "ลืมรหัสผ่าน", run: () => renderForgot() },
  about: { page: "static", nav: "", title: "เกี่ยวกับ HALAL FIND", run: () => renderStatic("about") },
  contact: { page: "static", nav: "", title: "ติดต่อเรา", run: () => renderStatic("contact") },
  privacy: { page: "static", nav: "", title: "นโยบายความเป็นส่วนตัว", run: () => renderStatic("privacy") },
  terms: { page: "static", nav: "", title: "เงื่อนไขการใช้งาน", run: () => renderStatic("terms") },
  fun: { page: "fun", nav: "fun", title: "กิจกรรมพิเศษ", run: () => renderFun() },
  journey: { page: "journey", nav: "journey", title: "My Food Journey", run: () => renderJourney() },
  passport: { page: "passport", nav: "passport", title: "Halal Food Passport", run: () => renderPassport() },
  quiz: { page: "quiz", nav: "quiz", title: "Food Personality Quiz", run: () => renderQuiz() },
  surprise: { page: "surprise", nav: "surprise", title: "Surprise Me", run: () => renderSurprise() },
  missions: { page: "missions", nav: "missions", title: "Food Explorer Missions", run: () => renderMissions() },
};

async function route() {
  closeDrawer();
  const { parts, query } = parseHash();
  const head = parts[0] || "";
  if (head === "restaurant" && parts[1]) {
    syncNav("explore");
    document.title = tr("รายละเอียดร้านอาหาร") + " • HALAL MEAL FOOD";
    window.scrollTo(0, 0);
    renderRestaurant(parts[1]);
    return;
  }
  if (head === "category" && parts[1]) {
    syncNav("categories");
    document.title = tr("หมวดหมู่อาหาร") + " • HALAL MEAL FOOD";
    window.scrollTo(0, 0);
    renderCategoryDetail(decodeURIComponent(parts[1]));
    return;
  }
  if (head === "province" && parts[1]) {
    syncNav("home");
    document.title = tr("ร้านอาหารตามจังหวัด") + " • HALAL MEAL FOOD";
    window.scrollTo(0, 0);
    renderProvincePage(decodeURIComponent(parts[1]));
    return;
  }
  const r = PAGE_ROUTES[head] || (parts.length === 1 ? PAGE_ROUTES[head] : null);
  if (!r) {
    syncNav("");
    document.title = tr("ไม่พบหน้า") + " • HALAL MEAL FOOD";
    renderNotFound();
    return;
  }
  if (head === "owner") ADMIN_TAB = ADMIN_TAB || "overview";
  syncNav(r.nav);
  document.title = tr(r.title) + " • HALAL MEAL FOOD";
  window.scrollTo(0, 0);
  r.run(parts, query);
}

async function init() {
  byId("footer-year").textContent = String(new Date().getFullYear());
  const menuBtn = byId("menu-toggle");
  if (menuBtn) menuBtn.addEventListener("click", openDrawer);
  const closeBtn = byId("drawer-close");
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  const overlay = byId("drawer-overlay");
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.querySelectorAll("#drawer a, .desktop-nav a").forEach((a) => a.addEventListener("click", closeDrawer));
  const lightbox = byId("lightbox");
  const lightboxClose = byId("lightbox-close");
  if (lightboxClose) lightboxClose.addEventListener("click", () => { lightbox.hidden = true; });
  if (lightbox) lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) lightbox.hidden = true;
  });
  document.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      toggleFavorite(Number(fav.dataset.fav), fav);
      return;
    }
    const lb = e.target.closest("[data-lightbox]");
    if (lb) {
      e.preventDefault();
      showLightbox(lb.dataset.lightbox);
      return;
    }
    const saveCard = e.target.closest("[data-save-card]");
    if (saveCard) {
      e.preventDefault();
      saveResultCard(saveCard.dataset.saveCard);
      return;
    }
    const shareCard = e.target.closest("[data-share-card]");
    if (shareCard) {
      e.preventDefault();
      shareResultCard(shareCard.dataset.shareCard);
    }
  });
  document.querySelectorAll(".lang-toggle").forEach((btn) => {
    btn.addEventListener("click", () => setLang(LANG === "en" ? "th" : "en"));
  });
  syncLangUI();
  startI18nObserver();
  applyI18n(document.body);
  window.addEventListener("hashchange", route);
  if (TOKEN) {
    try {
      const data = await api("/api/auth/me");
      ME = data.user;
    } catch {
      setToken("");
      ME = null;
    }
  }
  syncAuthUI();
  if (ME) refreshNotifDot();
  route();
}

init();
