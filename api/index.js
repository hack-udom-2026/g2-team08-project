import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const DEMO_FOODS = [
  { slug: "salad", name: "สลัดผักสดรวมมิตร", name_en: "Fresh Garden Salad", category: "salad", img: "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=800&auto=format&fit=crop", cal: 120, sugar: 5, fat: 6, protein: 4, cost: 45, ingredients: ["ผักสลัดรวม 2 ถ้วย", "มะเขือเทศ 1 ลูก", "แตงกวา 1 ผล", "แครอท 1 ราก", "น้ำมันมะกอก 2 ช้อนโต๊ะ", "น้ำมะนาว 1 ช้อนโต๊ะ", "งาขาว 1 ช้อนชา"], allergens: ["งา"], healthy: 1, veg: 1 },
  { slug: "chicken-salad", name: "สลัดอกไก่นึ่งไข่ต้ม", name_en: "Steamed Chicken Salad", category: "salad", img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop", cal: 320, sugar: 4, fat: 12, protein: 28, cost: 70, ingredients: ["อกไก่ฮาลาล 200 กรัม", "ผักสลัดรวม 2 ถ้วย", "ไข่ไก่ 1 ฟอง", "น้ำสลัดงา 3 ช้อนโต๊ะ", "พริกไทยดำเล็กน้อย"], allergens: ["ไข่", "งา"], healthy: 1, veg: 0 },
  { slug: "salmon", name: "แซลมอนย่างสมุนไพร", name_en: "Herb Grilled Salmon", category: "main", img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop", cal: 420, sugar: 2, fat: 22, protein: 34, cost: 150, ingredients: ["แซลมอน 1 ชิ้น (180 กรัม)", "มะนาว 1/2 ลูก", "โหระพาและต้นหอมสด", "เกลือและพริกไทย", "ผักย่างรวม 1 ถ้วย"], allergens: ["อาหารทะเล"], healthy: 1, veg: 0 },
  { slug: "skewers", name: "เนื้อย่างเสียบไม้พริกไทยดำ", name_en: "Black Pepper Beef Skewers", category: "main", img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop", cal: 380, sugar: 6, fat: 18, protein: 32, cost: 95, ingredients: ["เนื้อวัวฮาลาล 300 กรัม", "พริกไทยดำบด 1 ช้อนโต๊ะ", "พริกหวาน 1 ผล", "หัวหอม 1 หัว", "น้ำมันมะกอก 2 ช้อนโต๊ะ"], allergens: [], healthy: 0, veg: 0 },
  { slug: "pasta", name: "พาสต้าโฮลวีตซอสมะเขือเทศ", name_en: "Whole Wheat Tomato Pasta", category: "main", img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?q=80&w=800&auto=format&fit=crop", cal: 410, sugar: 8, fat: 9, protein: 15, cost: 55, ingredients: ["พาสต้าโฮลวีต 100 กรัม", "มะเขือเทศ 4 ลูก", "กระเทียม 3 กลีบ", "น้ำมันมะกอก 1 ช้อนโต๊ะ", "ใบโหระพาสด"], allergens: ["ข้าวสาลี/แป้งข้าวสาลี"], healthy: 1, veg: 1 },
  { slug: "bowl", name: "ชามผักอบข้าวกล้อง", name_en: "Warm Veggie & Brown Rice Bowl", category: "main", img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=800&auto=format&fit=crop", cal: 350, sugar: 7, fat: 8, protein: 9, cost: 40, ingredients: ["ข้าวกล้อง 1 ถ้วย", "บรอกโคลี 1 ถ้วย", "แครอท 1 ราก", "ฟักทอง 1 ชิ้น", "ซอสงา 2 ช้อนโต๊ะ", "งาขาวโรยหน้า"], allergens: ["งา", "ถั่วเหลือง"], healthy: 1, veg: 1 },
  { slug: "parfait", name: "โยเกิร์ตกรีกผลไม้เบอร์รี่", name_en: "Greek Yogurt Berry Parfait", category: "snack", img: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop", cal: 180, sugar: 14, fat: 4, protein: 12, cost: 35, ingredients: ["โยเกิร์ตกรีก 1 ถ้วย", "ผลเบอร์รี่รวม 1/2 ถ้วย", "กราโนลาโฮลวีต 3 ช้อนโต๊ะ", "น้ำผึ้ง 1 ช้อนชา"], allergens: ["นม"], healthy: 1, veg: 1 },
  { slug: "smoothie-bowl", name: "สมูทตี้โบว์ลเบอร์รี่", name_en: "Berry Smoothie Bowl", category: "snack", img: "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop", cal: 240, sugar: 20, fat: 5, protein: 6, cost: 45, ingredients: ["กล้วยสุก 1 ผล", "ผลเบอร์รี่แช่แข็ง 1 ถ้วย", "นมจืดหรือนมถั่วเหลือง 1/2 ถ้วย", "เมล็ดเชีย 1 ช้อนโต๊ะ", "กราโนลาโรยหน้า"], allergens: ["นม", "ถั่วเหลือง"], healthy: 1, veg: 1 },
  { slug: "avocado-toast", name: "ขนมปังโฮลวีตอะโวคาโดไข่ต้ม", name_en: "Avocado Toast with Egg", category: "snack", img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop", cal: 320, sugar: 3, fat: 16, protein: 14, cost: 50, ingredients: ["ขนมปังโฮลวีต 2 แผ่น", "อะโวคาโด 1/2 ลูก", "ไข่ต้ม 1 ฟอง", "มะนาว 1/4 ลูก"], allergens: ["ข้าวสาลี/แป้งข้าวสาลี", "ไข่"], healthy: 1, veg: 1 },
  { slug: "veg-soup", name: "ซุปผักรวมมิตร", name_en: "Mixed Vegetable Soup", category: "soup", img: "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop", cal: 150, sugar: 6, fat: 4, protein: 4, cost: 35, ingredients: ["แครอท 1 ราก", "มันฝรั่งเล็ก 1 หัว", "บรอกโคลี 1 ถ้วย", "หัวหอม 1/2 หัว", "น้ำซุปผัก 3 ถ้วย"], allergens: [], healthy: 1, veg: 1 },
  { slug: "oatmeal", name: "โอ๊ตมีลผลไม้", name_en: "Fruit Oatmeal Bowl", category: "snack", img: "https://images.unsplash.com/photo-1517673400267-0251440c45dc?q=80&w=800&auto=format&fit=crop", cal: 280, sugar: 12, fat: 6, protein: 9, cost: 30, ingredients: ["โอ๊ต 1/2 ถ้วย", "นมจืด 1 ถ้วย", "กล้วย 1/2 ผล", "ผลไม้รวมสับ 1/2 ถ้วย", "งาขาว 1 ช้อนชา"], allergens: ["นม", "ข้าวสาลี/แป้งข้าวสาลี"], healthy: 1, veg: 1 },
  { slug: "fruit-salad", name: "สลัดผลไม้รวม", name_en: "Mixed Fruit Salad", category: "snack", img: "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=800&auto=format&fit=crop", cal: 130, sugar: 18, fat: 1, protein: 2, cost: 40, ingredients: ["แตงโม 1 ชิ้น", "สับปะรด 1/2 ถ้วย", "องุ่น 1/2 ถ้วย", "แอปเปิล 1/2 ลูก", "มะละกอสุก 1/2 ถ้วย", "น้ำมะนาว 2 ช้อนโต๊ะ"], allergens: [], healthy: 1, veg: 1 },
  { slug: "padthai", name: "ผัดไทยกุ้ง", name_en: "Pad Thai with Shrimp", category: "rice-noodle", img: "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=800&auto=format&fit=crop", cal: 450, sugar: 12, fat: 14, protein: 22, cost: 50, ingredients: ["เส้นผัดไทย 150 กรัม", "กุ้ง 5 ตัว", "ไข่ไก่ 1 ฟอง", "ถั่วงอกและกุยช่าย 1 ถ้วย", "ถั่วลิสงบด 2 ช้อนโต๊ะ", "น้ำมะขามเปียก"], allergens: ["อาหารทะเล", "ถั่วลิสง", "ไข่"], healthy: 0, veg: 0 },
  { slug: "noodle-soup", name: "ก๋วยเตี๋ยวน้ำตกไก่", name_en: "Thai Chicken Noodle Soup", category: "rice-noodle", img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop", cal: 380, sugar: 5, fat: 8, protein: 24, cost: 40, ingredients: ["เส้นก๋วยเตี๋ยว 150 กรัม", "ไก่ตุ๋นหั่น 100 กรัม", "น้ำซุปไก่ 2 ถ้วย", "ต้นหอมและผักชี", "ผักลวก เช่น คะน้า"], allergens: ["ถั่วเหลือง"], healthy: 1, veg: 0 },
  { slug: "friedrice", name: "ข้าวผัดไข่", name_en: "Egg Fried Rice", category: "rice-noodle", img: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop", cal: 400, sugar: 3, fat: 12, protein: 12, cost: 30, ingredients: ["ข้าวสวย 1 ถ้วย", "ไข่ไก่ 1 ฟอง", "แครอทและหัวหอมสับ", "ต้นหอมหั่นท่อน", "น้ำมันพืช 1 ช้อนโต๊ะ", "ซีอิ๊วขาว"], allergens: ["ไข่", "ถั่วเหลือง"], healthy: 0, veg: 1 },
  { slug: "tomkha", name: "ต้มข่าไก่", name_en: "Chicken Coconut Soup", category: "soup", img: "https://images.unsplash.com/photo-1547496502-affa22d38842?q=80&w=800&auto=format&fit=crop", cal: 320, sugar: 6, fat: 14, protein: 24, cost: 45, ingredients: ["อกไก่หั่น 150 กรัม", "กะทิ 1 ถ้วย", "ข่า ตะไคร้ ใบมะกรูด", "เห็ดฟาง 1 ถ้วย", "น้ำซุปไก่ 1 ถ้วย"], allergens: [], healthy: 0, veg: 0 },
  { slug: "chickenrice", name: "ข้าวมันไก่", name_en: "Steamed Chicken Rice", category: "rice-noodle", img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop", cal: 520, sugar: 2, fat: 16, protein: 32, cost: 45, ingredients: ["อกไก่ฮาลาล 200 กรัม", "ข้าวสวย 1 ถ้วย", "น้ำซุปไก่ 1.5 ถ้วย", "ขิงและต้นหอม", "ซอสถั่วเหลืองและน้ำมะนาว"], allergens: ["ถั่วเหลือง"], healthy: 1, veg: 0 },
  { slug: "somtam", name: "ส้มตำมะละกอ", name_en: "Green Papaya Salad", category: "salad", img: "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop", cal: 150, sugar: 8, fat: 2, protein: 3, cost: 25, ingredients: ["มะละกอดองหั่นฝอย 2 ถ้วย", "มะเขือเทศเชอรี่ 5 ลูก", "ถั่วลิสง 2 ช้อนโต๊ะ", "พริกขี้หนูและกระเทียม", "น้ำมะนาว 2 ช้อนโต๊ะ"], allergens: ["ถั่วลิสง"], healthy: 1, veg: 1 },
  { slug: "greencurry", name: "แกงเขียวหวานไก่", name_en: "Green Curry with Chicken", category: "main", img: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop", cal: 400, sugar: 5, fat: 18, protein: 28, cost: 55, ingredients: ["อกไก่หั่น 150 กรัม", "พริกแกงเขียวหวาน 2 ช้อนโต๊ะ", "กะทิ 1 ถ้วย", "มะเขือเทศเชอรี่และพริกหวาน", "ใบโหระพา"], allergens: [], healthy: 0, veg: 0 },
  { slug: "thai-tea", name: "ชาเย็นไทย", name_en: "Thai Iced Tea", category: "drink", img: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop", cal: 120, sugar: 15, fat: 3, protein: 2, cost: 15, ingredients: ["ใบชาไทย 2 ช้อนโต๊ะ", "น้ำเดือด 1 ถ้วย", "นมข้นจืด 2 ช้อนโต๊ะ", "น้ำตาลน้อยเท่าที่จำเป็น", "น้ำแข็ง"], allergens: ["นม"], healthy: 0, veg: 1 },
  { slug: "matcha-latte", name: "ชาเขียวมัทฉะลาเต้", name_en: "Matcha Green Tea Latte", category: "drink", img: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop", cal: 150, sugar: 12, fat: 4, protein: 5, cost: 35, ingredients: ["ผงมัทฉะ 1 ช้อนชา", "นมจืดหรือนมถั่วเหลือง 1 ถ้วย", "น้ำร้อน 2 ช้อนโต๊ะ", "น้ำผึ้ง 1 ช้อนชา"], allergens: ["นม", "ถั่วเหลือง"], healthy: 0, veg: 1 },
  { slug: "fruit-smoothie", name: "สมูทตี้ผลไม้สด", name_en: "Fresh Fruit Smoothie", category: "drink", img: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=800&auto=format&fit=crop", cal: 200, sugar: 25, fat: 2, protein: 4, cost: 30, ingredients: ["สตรอเบอร์รี่ 1/2 ถ้วย", "กล้วยสุก 1/2 ผล", "น้ำส้มคั้น 1/2 ลูก", "นมจืดหรือโยเกิร์ต 1/2 ถ้วย"], allergens: ["นม"], healthy: 0, veg: 1 },
  { slug: "orange-juice", name: "น้ำส้มคั้นสด", name_en: "Fresh Orange Juice", category: "drink", img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=800&auto=format&fit=crop", cal: 110, sugar: 20, fat: 0, protein: 1, cost: 20, ingredients: ["ส้มสด 3 ลูก", "น้ำเย็นเล็กน้อย", "เกลือปลายมีด"], allergens: [], healthy: 0, veg: 1 },
];

const FOOD_COVERAGE_TARGET = 60;

const CATEGORY_EN = { main: "Main Dish", "rice-noodle": "Rice & Noodle", salad: "Salad", soup: "Soup", snack: "Snack", drink: "Drink" };

const FOOD_GEN = {
  main: {
    prefixes: ["แกงเขียวหวาน", "แกงมัสมั่น", "แกงพะแนง", "ผัดกะเพรา", "ผัดพริกเผา", "ผัดขี้เมา", "ผัดเปรี้ยวหวาน", "ทอดกระเทียมพริกไทย", "ผัดผงกะหรี่", "ต้มกะทิ", "ผัดคะน้า", "ผัดบล็อกโคลี", "ผัดเผ็ด"],
    variants: ["ไก่", "เนื้อ", "ปลา", "กุ้ง", "เต้าหู้"],
    protein: true,
    cal: 380,
    sugar: 4,
    fat: 14,
    baseProtein: 0,
    cost: 50,
  },
  "rice-noodle": {
    prefixes: ["ข้าวผัด", "ข้าวมัน", "ข้าวหมก", "ข้าวซอย", "ก๋วยเตี๋ยวน้ำใส", "ก๋วยเตี๋ยวต้มยำ", "ก๋วยเตี๋ยวแห้ง", "บะหมี่น้ำ", "ราดหน้า", "ผัดซีอิ๊ว", "ข้าวคลุกกะปิ", "ข้าวหน้า", "หมี่ผัด"],
    variants: ["ไก่", "เนื้อ", "ปลา", "กุ้ง", "เต้าหู้"],
    protein: true,
    cal: 400,
    sugar: 4,
    fat: 11,
    baseProtein: 0,
    cost: 45,
  },
  salad: {
    prefixes: ["ยำวุ้นเส้น", "ยำเนื้อย่าง", "ยำไก่ฉีก", "ยำปลากระป๋อง", "ยำรวมมิตร", "ยำมะม่วง", "ยำถั่วพู", "ยำหัวปลี", "ลาบ", "น้ำตก", "พล่า", "สลัดผัก", "ยำตะไคร้"],
    variants: ["ไก่", "เนื้อ", "ปลา", "กุ้ง", "เต้าหู้"],
    protein: true,
    cal: 180,
    sugar: 7,
    fat: 6,
    baseProtein: 0,
    cost: 45,
  },
  soup: {
    prefixes: ["ต้มยำ", "ต้มข่า", "ต้มโคล้ง", "ต้มจืด", "แกงจืด", "ซุปฟักทอง", "ซุปเห็ด", "ซุปมะเขือเทศ", "ซุปข้าวโพด", "แกงเลียง", "แกงป่า", "แกงส้ม", "ต้มแซ่บ"],
    variants: ["ไก่", "เนื้อ", "ปลา", "กุ้ง", "เต้าหู้"],
    protein: true,
    cal: 220,
    sugar: 5,
    fat: 8,
    baseProtein: 0,
    cost: 45,
  },
  snack: {
    prefixes: ["โยเกิร์ตกรีก", "สมูทตี้โบว์ล", "โอ๊ตมีล", "มูสลี่", "พุดดิ้งชียา", "แพนเค้กข้าวโอ๊ต", "วาฟเฟิลโฮลวีต", "ขนมปังโฮลวีต", "ครัวซองต์โฮลวีต", "ข้าวเหนียวดำ", "กล้วยบวชชี", "ข้าวต้มมัด", "ขนมปังผลไม้แห้ง"],
    variants: ["กล้วยหอม", "มะม่วง", "สตรอเบอร์รี่", "น้ำผึ้ง", "อัลมอนด์"],
    protein: false,
    cal: 210,
    sugar: 12,
    fat: 5,
    baseProtein: 7,
    cost: 35,
  },
  drink: {
    prefixes: ["ชาไทย", "ชาเขียว", "ชามะนาว", "ชาดำ", "กาแฟ", "ลาเต้", "คาปูชิโน่", "มอคค่า", "โกโก้", "นมสด", "น้ำส้ม", "น้ำมะนาว", "น้ำแตงโม"],
    variants: ["เย็น", "ปั่น", "หวานน้อย", "สูตรคลีน", "ไม่ใส่น้ำตาล"],
    protein: false,
    cal: 130,
    sugar: 10,
    fat: 3,
    baseProtein: 3,
    cost: 25,
  },
};

function escapeXml(s) {
  return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&apos;" }[c]));
}

function foodImageSvg(food) {
  const category = food.category || "main";
  const name = food.name || "เมนูอาหาร";
  let seed = 0;
  for (const ch of String(food.slug || name)) seed = (seed * 31 + ch.codePointAt(0)) >>> 0;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const baseHue = { main: 24, "rice-noodle": 42, salad: 125, soup: 172, snack: 335, drink: 200 }[category];
  const hue = (((baseHue === undefined ? 24 : baseHue) + Math.round(rnd() * 28 - 14)) % 360 + 360) % 360;
  const bg1 = `hsl(${hue}, 82%, 92%)`;
  const bg2 = `hsl(${hue}, 62%, 76%)`;
  const accent = `hsl(${hue}, 55%, 25%)`;
  const food1 = `hsl(${hue}, 68%, 48%)`;
  const food2 = `hsl(${(hue + 330) % 360}, 62%, 58%)`;
  const ink = "#1B4332";
  const deco1x = 80 + Math.round(rnd() * 90);
  const deco1y = 70 + Math.round(rnd() * 50);
  const deco2x = 700 - Math.round(rnd() * 90);
  const deco2y = 80 + Math.round(rnd() * 50);
  const sparkle1x = 120 + Math.round(rnd() * 60);
  const sparkle1y = 160 + Math.round(rnd() * 60);
  const sparkle2x = 680 - Math.round(rnd() * 60);
  const sparkle2y = 170 + Math.round(rnd() * 60);
  const steam = [325, 400, 475]
    .map((x) => `<path d="M${x + Math.round(rnd() * 14 - 7)} 182 q-18 -34 0 -66" stroke="${ink}" stroke-width="16" fill="none" stroke-linecap="round" opacity="0.18"/><path d="M${x + Math.round(rnd() * 14 - 7)} 182 q-18 -34 0 -66" stroke="#ffffff" stroke-width="9" fill="none" stroke-linecap="round"/>`)
    .join("");
  const face = (cx, cy, s) =>
    `<circle cx="${cx - 26 * s}" cy="${cy}" r="${8 * s}" fill="${ink}"/><circle cx="${cx + 26 * s}" cy="${cy}" r="${8 * s}" fill="${ink}"/>` +
    `<path d="M${cx - 22 * s} ${cy + 18 * s} Q${cx} ${cy + 38 * s} ${cx + 22 * s} ${cy + 18 * s}" stroke="${ink}" stroke-width="${7 * s}" fill="none" stroke-linecap="round"/>` +
    `<circle cx="${cx - 46 * s}" cy="${cy + 15 * s}" r="${9 * s}" fill="#FF9B9B" opacity="0.75"/><circle cx="${cx + 46 * s}" cy="${cy + 15 * s}" r="${9 * s}" fill="#FF9B9B" opacity="0.75"/>`;
  const bowl =
    `<ellipse cx="400" cy="392" rx="200" ry="26" fill="#122E25" opacity="0.12"/>` +
    `<path d="M196 246 Q204 400 400 400 Q596 400 604 246 Z" fill="#ffffff" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>` +
    `<ellipse cx="400" cy="246" rx="206" ry="60" fill="#fffaf2" stroke="${ink}" stroke-width="9"/>`;
  let art = "";
  if (category === "drink") {
    const bubbles = [0, 1, 2, 3, 4]
      .map(() => `<circle cx="${350 + Math.round(rnd() * 100)}" cy="${290 + Math.round(rnd() * 90)}" r="${5 + Math.round(rnd() * 8)}" fill="#ffffff" opacity="0.6"/>`)
      .join("");
    art =
      `<ellipse cx="400" cy="420" rx="140" ry="22" fill="#122E25" opacity="0.12"/>` +
      `<path d="M318 170 L482 170 L458 400 Q455 420 436 420 L364 420 Q345 420 342 400 Z" fill="#ffffff" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>` +
      `<path d="M330 264 L470 264 L451 394 Q449 408 434 408 L366 408 Q351 408 349 394 Z" fill="${food1}" opacity="0.92"/>` +
      `<line x1="450" y1="74" x2="420" y2="236" stroke="${ink}" stroke-width="20" stroke-linecap="round"/>` +
      `<line x1="450" y1="74" x2="420" y2="236" stroke="${food2}" stroke-width="11" stroke-linecap="round"/>` +
      `<rect x="304" y="154" width="192" height="20" rx="10" fill="#ffffff" stroke="${ink}" stroke-width="9"/>` +
      bubbles +
      face(400, 222, 0.85);
  } else if (category === "snack") {
    const toppings = [0, 1, 2, 3, 4]
      .map(() => `<circle cx="${335 + Math.round(rnd() * 130)}" cy="${182 + Math.round(rnd() * 16)}" r="${14 + Math.round(rnd() * 10)}" fill="${rnd() > 0.5 ? food2 : food1}" stroke="${ink}" stroke-width="5"/>`)
      .join("");
    art =
      `<ellipse cx="400" cy="374" rx="215" ry="34" fill="#122E25" opacity="0.12"/>` +
      `<ellipse cx="400" cy="342" rx="208" ry="64" fill="#ffffff" stroke="${ink}" stroke-width="9"/>` +
      `<ellipse cx="400" cy="338" rx="172" ry="46" fill="#FFF7EC" stroke="${ink}" stroke-width="6"/>` +
      `<path d="M325 190 L475 190 L447 330 Q400 356 353 330 Z" fill="#ffffff" stroke="${ink}" stroke-width="9" stroke-linejoin="round"/>` +
      `<path d="M334 226 L466 226 L458 264 L342 264 Z" fill="${food2}" opacity="0.92" stroke="${ink}" stroke-width="5"/>` +
      `<path d="M342 264 L458 264 L449 308 L351 308 Z" fill="${food1}" opacity="0.92" stroke="${ink}" stroke-width="5"/>` +
      `<rect x="320" y="180" width="160" height="18" rx="9" fill="#ffffff" stroke="${ink}" stroke-width="7"/>` +
      toppings;
  } else {
    let filling = "";
    if (category === "salad") {
      const leaves = [0, 1, 2, 3, 4, 5]
        .map((i) => `<ellipse cx="${300 + Math.round(rnd() * 200)}" cy="${232 + Math.round(rnd() * 22)}" rx="${30 + Math.round(rnd() * 16)}" ry="${16 + Math.round(rnd() * 10)}" fill="${i % 3 === 0 ? food2 : i % 2 ? food1 : "#8FCB7A"}" stroke="${ink}" stroke-width="5"/>`)
        .join("");
      filling = `<ellipse cx="400" cy="246" rx="164" ry="42" fill="#E6F2DF"/>` + leaves;
    } else if (category === "rice-noodle") {
      const noodles = [0, 1, 2]
        .map((i) => `<path d="M246 ${230 + i * 18} C316 ${196 + i * 16} 372 ${286 + i * 8} 442 ${242 + i * 14} S538 ${218 + i * 14} 558 ${256 + i * 12}" stroke="${ink}" stroke-width="19" fill="none" stroke-linecap="round" opacity="0.35"/><path d="M246 ${230 + i * 18} C316 ${196 + i * 16} 372 ${286 + i * 8} 442 ${242 + i * 14} S538 ${218 + i * 14} 558 ${256 + i * 12}" stroke="#FFF1C9" stroke-width="12" fill="none" stroke-linecap="round"/>`)
        .join("");
      filling =
        `<ellipse cx="400" cy="246" rx="164" ry="42" fill="${food1}" opacity="0.85"/>` +
        noodles +
        `<line x1="542" y1="112" x2="592" y2="252" stroke="${ink}" stroke-width="15" stroke-linecap="round"/>` +
        `<line x1="574" y1="104" x2="624" y2="244" stroke="${ink}" stroke-width="15" stroke-linecap="round"/>` +
        `<circle cx="336" cy="236" r="20" fill="${food2}" stroke="${ink}" stroke-width="5"/><circle cx="472" cy="252" r="16" fill="#FFF4D6" stroke="${ink}" stroke-width="5"/>`;
    } else if (category === "soup") {
      const bits = [0, 1, 2, 3]
        .map((i) => `<ellipse cx="${320 + Math.round(rnd() * 160)}" cy="${232 + Math.round(rnd() * 18)}" rx="${16 + Math.round(rnd() * 12)}" ry="${10 + Math.round(rnd() * 8)}" fill="${i % 2 ? food2 : "#FFF2CF"}" stroke="${ink}" stroke-width="5"/>`)
        .join("");
      filling = `<ellipse cx="400" cy="246" rx="164" ry="42" fill="${food1}"/>` + bits;
    } else {
      const chunks = [0, 1, 2, 3, 4]
        .map((i) => `<ellipse cx="${312 + Math.round(rnd() * 176)}" cy="${232 + Math.round(rnd() * 18)}" rx="${24 + Math.round(rnd() * 14)}" ry="${13 + Math.round(rnd() * 8)}" fill="${i % 2 ? food2 : "#FFF4D6"}" stroke="${ink}" stroke-width="5"/>`)
        .join("");
      filling = `<ellipse cx="400" cy="246" rx="164" ry="42" fill="${food1}"/>` + chunks;
    }
    art = bowl + filling + face(400, 330, 1) + (category === "salad" ? "" : steam);
  }
  const fontSize = name.length > 20 ? 34 : name.length > 16 ? 38 : 42;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">` +
    `<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${bg1}"/><stop offset="1" stop-color="${bg2}"/></linearGradient></defs>` +
    `<rect width="800" height="600" fill="url(#bg)"/>` +
    `<circle cx="${deco1x}" cy="${deco1y}" r="82" fill="#ffffff" opacity="0.28"/>` +
    `<circle cx="${deco2x}" cy="${deco2y}" r="58" fill="#ffffff" opacity="0.24"/>` +
    `<path d="M${sparkle1x} ${sparkle1y - 22} Q${sparkle1x + 4} ${sparkle1y - 4} ${sparkle1x + 22} ${sparkle1y} Q${sparkle1x + 4} ${sparkle1y + 4} ${sparkle1x} ${sparkle1y + 22} Q${sparkle1x - 4} ${sparkle1y + 4} ${sparkle1x - 22} ${sparkle1y} Q${sparkle1x - 4} ${sparkle1y - 4} ${sparkle1x} ${sparkle1y - 22} Z" fill="#ffffff" opacity="0.7"/>` +
    `<path d="M${sparkle2x} ${sparkle2y - 16} Q${sparkle2x + 3} ${sparkle2y - 3} ${sparkle2x + 16} ${sparkle2y} Q${sparkle2x + 3} ${sparkle2y + 3} ${sparkle2x} ${sparkle2y + 16} Q${sparkle2x - 3} ${sparkle2y + 3} ${sparkle2x - 16} ${sparkle2y} Q${sparkle2x - 3} ${sparkle2y - 3} ${sparkle2x} ${sparkle2y - 16} Z" fill="#ffffff" opacity="0.6"/>` +
    art +
    `<rect x="48" y="448" width="704" height="116" rx="32" fill="#ffffff" stroke="${ink}" stroke-width="7" opacity="0.97"/>` +
    `<text x="400" y="510" text-anchor="middle" font-family="Anuphan, 'Noto Sans Thai', Tahoma, sans-serif" font-size="${fontSize}" font-weight="700" fill="${accent}">${escapeXml(name)}</text>` +
    `<text x="400" y="542" text-anchor="middle" font-family="Anuphan, 'Noto Sans Thai', Tahoma, sans-serif" font-size="17" font-weight="700" fill="${accent}" opacity="0.6">HALAL MEAL FOOD</text>` +
    `</svg>`
  );
}

function buildExtraFoods(category) {
  const cfg = FOOD_GEN[category];
  const items = [];
  let n = 0;
  for (const prefix of cfg.prefixes) {
    for (let v = 0; v < cfg.variants.length; v++) {
      n++;
      const variant = cfg.variants[v];
      const name = prefix + variant;
      const slug = "gen-" + category + "-" + n;
      const protein = cfg.protein ? [28, 30, 24, 26, 14][v % 5] : cfg.baseProtein + (n % 3) * 2;
      let allergens = [];
      if (cfg.protein) {
        if (v === 2 || v === 3) allergens = ["อาหารทะเล"];
        else if (v === 4) allergens = ["ถั่วเหลือง"];
      } else {
        if (/โยเกิร์ต|ลาเต้|คาปูชิโน่|มอคค่า|โกโก้|นมสด|ชาไทย|ชาเขียว|พุดดิ้ง/.test(prefix)) allergens.push("นม");
        if (/โอ๊ต|มูสลี่|แพนเค้ก|วาฟเฟิล|ขนมปัง|ครัวซองต์/.test(prefix)) allergens.push("ข้าวสาลี/แป้งข้าวสาลี");
      }
      const healthy = category === "salad" || category === "soup" ? 1 : category === "snack" ? (n % 5 ? 1 : 0) : category === "drink" ? (n % 4 === 0 ? 1 : 0) : (n % 3 === 0 ? 1 : 0);
      const veg = cfg.protein ? (v === 4 ? 1 : 0) : 1;
      const ingredients = cfg.protein
        ? [variant + " 150 กรัม", "ผักรวมตามฤดูกาล 1 ถ้วย", "เครื่องเทศและสมุนไพรไทย", "น้ำมันพืช 1 ช้อนโต๊ะ", "น้ำปรุงรสฮาลาล 2 ช้อนโต๊ะ"]
        : [variant + " 1 ส่วน", "วัตถุดิบหลัก " + prefix, "ความหวานจากธรรมชาติ", "เกลือเล็กน้อย"];
      items.push({
        slug: slug,
        name: name,
        name_en: (CATEGORY_EN[category] || "Dish") + " " + n,
        category: category,
        img: "/api/food-image/" + slug,
        cal: cfg.cal + (n % 7) * 15,
        sugar: cfg.sugar + (n % 4),
        fat: cfg.fat + (n % 4) * 2,
        protein: protein,
        cost: cfg.cost + [5, 15, 10, 15, 0][v % 5] + (n % 3) * 5,
        ingredients: ingredients,
        allergens: allergens,
        healthy: healthy,
        veg: veg,
        is_demo: true,
      });
    }
  }
  return items;
}

const DEMO_RESTAURANTS = [
  { name: "บ้านไร่ฮาลาล", province: "กรุงเทพมหานคร", district: "ลาดพร้าว", subdistrict: "จอมพล", lat: 13.806, lng: 100.573, types: ["halal"], hours: "09:00 - 20:00", phone: "081-111-2233", about: "อาหารไทยฮาลาลปรุงสดใหม่ เน้นผักสวนครัวปลอดสาร", cert: { status: "verified", cert_no: "DEMO-0001", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2026-01-01", valid_until: "2027-12-31", evidence: "สำเนาใบรับรอง (ข้อมูลสาธิต)" } },
  { name: "ตะวันเขียว คาเฟ่สลัด", province: "เชียงใหม่", district: "เมือง", subdistrict: "สุเทวราช", lat: 18.788, lng: 98.985, types: ["healthy", "cafe"], hours: "08:00 - 18:00", phone: "082-234-4455", about: "สลัดและซุปโฮมเมด วัตถุดิบจากเกษตรกรท้องถิ่น", cert: { status: "unverified" } },
  { name: "ครัวมุสลิมหาดใหญ่", province: "สงขลา", district: "หาดใหญ่", subdistrict: "คลองแห", lat: 7.02, lng: 100.474, types: ["halal"], hours: "10:00 - 21:00", phone: "083-345-5566", about: "ข้าวมันไก่และก๋วยเตี๋ยวฮาลาลต้นตำรับปักษ์ใต้", cert: { status: "verified", cert_no: "DEMO-0002", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2026-02-01", valid_until: "2027-06-30", evidence: "สำเนาใบรับรอง (ข้อมูลสาธิต)" } },
  { name: "เรือนก๋วยเตี๋ยวฮาลาล", province: "ขอนแก่น", district: "เมือง", subdistrict: "ในเมือง", lat: 16.442, lng: 102.836, types: ["halal"], hours: "07:00 - 15:00", phone: "084-456-6677", about: "ก๋วยเตี๋ยวน้ำตกไก่น้ำซุปหวานกลมกล่อม", cert: { status: "pending" } },
  { name: "กรีนเลิฟ คาเฟ่", province: "ภูเก็ต", district: "เมือง", subdistrict: "ป่าตอง", lat: 7.896, lng: 98.298, types: ["cafe", "healthy"], hours: "09:00 - 22:00", phone: "085-567-7788", about: "สมูทตี้โบว์ลและโยเกิร์ตกรีก รับชมวิวทะเล", cert: { status: "unverified" } },
  { name: "ข้าวมันไก่ฮาลาลต้นตำรับ", province: "กรุงเทพมหานคร", district: "ห้วยขวาง", subdistrict: "บางกะปิ", lat: 13.738, lng: 100.568, types: ["halal"], hours: "06:00 - 20:00", phone: "086-678-8899", about: "ข้าวมันไก่รสดั้งเดิม เปิดมากว่า 30 ปี", cert: { status: "expired", cert_no: "DEMO-OLD-0009", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2025-01-01", valid_until: "2026-06-30", evidence: "ใบรับรองเดิมหมดอายุ (ข้อมูลสาธิต)" } },
  { name: "เบอร์รี่ดี สลัดบาร์", province: "กรุงเทพมหานคร", district: "วัฒนา", subdistrict: "คลองตันเหนือ", lat: 13.732, lng: 100.561, types: ["healthy", "veg"], hours: "10:00 - 19:00", phone: "087-789-9900", about: "เลือกท็อปปิ้งสลัดได้เอง มีสลัดมังสวิรัติทุกวัน", cert: { status: "unverified" } },
  { name: "บ้านผักสด มังสวิรัติ", province: "เชียงใหม่", district: "หางดง", subdistrict: "สันผีเสื้อ", lat: 18.701, lng: 98.935, types: ["veg"], hours: "09:00 - 17:00", phone: "088-890-0011", about: "อาหารมังสวิรัติปลอดเนื้อสัตว์ เมนูเจทุกวัน", cert: { status: "unverified" } },
  { name: "นภา โยเกิร์ตคาเฟ่", province: "ขอนแก่น", district: "เมือง", subdistrict: "ศรีชุม", lat: 16.475, lng: 102.82, types: ["cafe"], hours: "10:00 - 20:00", phone: "089-901-1122", about: "โยเกิร์ตกรีกและโอ๊ตมีลโฮมเมดหลากเมนู", cert: { status: "unverified" } },
  { name: "ตำมะละกอน้องใหม่", province: "สงขลา", district: "หาดใหญ่", subdistrict: "ทุ่งใหญ่", lat: 7.013, lng: 100.468, types: ["halal"], hours: "10:00 - 22:00", phone: "090-012-2233", about: "ส้มตำฮาลาลปรุงรสได้ตามสั่ง ปิ้งย่างเสิร์ฟร้อน", cert: { status: "verified", cert_no: "DEMO-0003", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2026-03-01", valid_until: "2027-08-31", evidence: "สำเนาใบรับรอง (ข้อมูลสาธิต)" } },
  { name: "ครัวปักษ์ใต้ฮาลาล", province: "ภูเก็ต", district: "เมือง", subdistrict: "รัษฎาธิราช", lat: 7.884, lng: 98.387, types: ["halal"], hours: "10:30 - 21:30", phone: "091-123-3344", about: "แกงเขียวหวานและอาหารปักษ์ใต้รสจัดจ้าน", cert: { status: "verified", cert_no: "DEMO-0004", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2026-04-01", valid_until: "2027-10-31", evidence: "สำเนาใบรับรอง (ข้อมูลสาธิต)" } },
  { name: "บ้านซุปใจดี", province: "กรุงเทพมหานคร", district: "ดินแดง", subdistrict: "ดินแดง", lat: 13.769, lng: 100.565, types: ["healthy"], hours: "08:00 - 18:00", phone: "092-234-4455", about: "ซุปผักและอาหารต้มแบบคลีนสำหรับคนรักสุขภาพ", cert: { status: "pending" } },
  { name: "ลาบอุ่นฮาลาล", province: "ปัตตานี", district: "เมือง", subdistrict: "อาเนาะ", lat: 6.869, lng: 101.321, types: ["halal"], hours: "09:00 - 20:00", phone: "093-345-5566", about: "ลาบและยำฮาลาลรสแซ่บ วัตถุดิบสดทุกวัน", cert: { status: "verified", cert_no: "DEMO-0005", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2026-05-01", valid_until: "2027-11-30", evidence: "สำเนาใบรับรอง (ข้อมูลสาธิต)" } },
  { name: "โรตีสายไหมยะลา", province: "ยะลา", district: "เมือง", subdistrict: "สะเตา", lat: 6.541, lng: 101.281, types: ["halal", "cafe"], hours: "07:00 - 21:00", phone: "094-456-6677", about: "โรตีกรอบหน้านุ่ม ชาเย็นรสเข้มข้น", cert: { status: "verified", cert_no: "DEMO-0006", issuer: "หน่วยงานตัวอย่าง (ข้อมูลสาธิต)", valid_from: "2026-06-01", valid_until: "2027-12-31", evidence: "สำเนาใบรับรอง (ข้อมูลสาธิต)" } },
  { name: "สวนอาหารนนทรี", province: "นนทบุรี", district: "ปากเกร็ด", subdistrict: "คลองเกลือ", lat: 13.913, lng: 100.495, types: ["healthy", "halal"], hours: "10:00 - 20:00", phone: "095-567-7788", about: "อาหารฮาลาลเพื่อสุขภาพริมสวน นั่งชิลได้ทั้งวัน", cert: { status: "unverified" } },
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

const DEMO_MENU_ITEMS = [
  ["ข้าวมันไก่ฮาลาล", 55, "เสิร์ฟพร้อมน้ำซุปและน้ำจิ้ม"],
  ["ก๋วยเตี๋ยวน้ำใสไก่", 45, ""],
  ["ข้าวผัดไก่", 50, ""],
  ["ส้มตำไทย", 40, "ไม่ใส่ปลาร้า (ข้อมูลสาธิต)"],
  ["ชาไทยเย็น", 25, ""],
];

const SCHEMA = [
  "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT UNIQUE NOT NULL, display_name TEXT NOT NULL DEFAULT '', password_hash TEXT NOT NULL, salt TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', email TEXT DEFAULT '', phone TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS foods (id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE, name TEXT NOT NULL, name_en TEXT DEFAULT '', category TEXT NOT NULL, img TEXT DEFAULT '', cal INTEGER DEFAULT 0, sugar INTEGER DEFAULT 0, fat INTEGER DEFAULT 0, protein INTEGER DEFAULT 0, cost INTEGER DEFAULT 0, ingredients TEXT DEFAULT '[]', allergens TEXT DEFAULT '[]', healthy INTEGER DEFAULT 0, veg INTEGER DEFAULT 0, is_demo INTEGER DEFAULT 0)",
  "CREATE TABLE IF NOT EXISTS restaurants (id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, province TEXT NOT NULL, district TEXT DEFAULT '', subdistrict TEXT DEFAULT '', lat REAL, lng REAL, types TEXT DEFAULT '[]', hours TEXT DEFAULT '', phone TEXT DEFAULT '', about TEXT DEFAULT '', owner_id INTEGER, approved INTEGER DEFAULT 0, is_demo INTEGER DEFAULT 0, created_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS halal_certs (id INTEGER PRIMARY KEY AUTOINCREMENT, target_type TEXT NOT NULL, target_id INTEGER NOT NULL, status TEXT NOT NULL DEFAULT 'unverified', issuer TEXT DEFAULT '', cert_no TEXT DEFAULT '', valid_from TEXT DEFAULT '', valid_until TEXT DEFAULT '', verified_at TEXT DEFAULT '', verified_by TEXT DEFAULT '', evidence TEXT DEFAULT '')",
  "CREATE TABLE IF NOT EXISTS reviews (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER NOT NULL, user_id INTEGER NOT NULL, display_name TEXT DEFAULT '', rating INTEGER NOT NULL, comment TEXT DEFAULT '', created_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS restaurant_menu_items (id INTEGER PRIMARY KEY AUTOINCREMENT, restaurant_id INTEGER NOT NULL, name TEXT NOT NULL, price REAL NOT NULL DEFAULT 0, note TEXT DEFAULT '', is_demo INTEGER DEFAULT 0)",
  "CREATE TABLE IF NOT EXISTS favorites (user_id INTEGER NOT NULL, food_id INTEGER NOT NULL, PRIMARY KEY (user_id, food_id))",
  "CREATE TABLE IF NOT EXISTS meal_plans (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, plan_date TEXT NOT NULL, meal_type TEXT NOT NULL, food_id INTEGER, custom_name TEXT)",
  "CREATE TABLE IF NOT EXISTS medicine_reminders (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, name TEXT NOT NULL, instruction TEXT DEFAULT '', relation TEXT DEFAULT 'none', remind_time TEXT NOT NULL, days TEXT DEFAULT '[0,1,2,3,4,5,6]', active INTEGER DEFAULT 1)",
  "CREATE TABLE IF NOT EXISTS meal_reminders (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER NOT NULL, meal_type TEXT NOT NULL, remind_time TEXT NOT NULL, active INTEGER DEFAULT 1)",
  "CREATE TABLE IF NOT EXISTS health_profiles (user_id INTEGER PRIMARY KEY, sex TEXT DEFAULT '', age INTEGER, weight REAL, height REAL, activity REAL DEFAULT 1.375, goal TEXT DEFAULT 'clean', allergies TEXT DEFAULT '[]', diseases TEXT DEFAULT '[]', avoid TEXT DEFAULT '[]', updated_at TEXT DEFAULT (datetime('now')))",
  "CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY AUTOINCREMENT, user_id INTEGER, target_type TEXT DEFAULT '', target_id INTEGER, message TEXT DEFAULT '', status TEXT DEFAULT 'open', created_at TEXT DEFAULT (datetime('now')))",
];

function randomHex(bytes) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return [...arr].map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password, salt) {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 8000, hash: "SHA-256" }, key, 256);
  return [...new Uint8Array(bits)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function parseJson(text, fallback) {
  try {
    const v = JSON.parse(text);
    return v === null || v === undefined ? fallback : v;
  } catch {
    return fallback;
  }
}

function mapFood(r) {
  if (!r || r.id === null || r.id === undefined) return null;
  return {
    id: r.id,
    slug: r.slug || "",
    name: r.name,
    name_en: r.name_en || "",
    category: r.category,
    img: r.img || "",
    cal: r.cal,
    sugar: r.sugar,
    fat: r.fat,
    protein: r.protein,
    cost: r.cost,
    ingredients: parseJson(r.ingredients, []),
    allergens: parseJson(r.allergens, []),
    healthy: !!r.healthy,
    veg: !!r.veg,
    is_demo: !!r.is_demo,
  };
}

function mapRestaurant(r) {
  if (!r) return null;
  return {
    id: r.id,
    name: r.name,
    province: r.province,
    district: r.district || "",
    subdistrict: r.subdistrict || "",
    lat: r.lat,
    lng: r.lng,
    types: parseJson(r.types, []),
    hours: r.hours || "",
    phone: r.phone || "",
    about: r.about || "",
    owner_id: r.owner_id || null,
    approved: !!r.approved,
    is_demo: !!r.is_demo,
    halal_status: r.halal_status || "unverified",
    avg_rating: r.avg_rating || 0,
    review_count: r.review_count || 0,
  };
}

function mapUser(u) {
  if (!u) return null;
  return { id: u.id, username: u.username, display_name: u.display_name, role: u.role, email: u.email || "", phone: u.phone || "", created_at: u.created_at };
}

function mapCert(c) {
  if (!c) return null;
  return { id: c.id, target_type: c.target_type, target_id: c.target_id, status: c.status, issuer: c.issuer || "", cert_no: c.cert_no || "", valid_from: c.valid_from || "", valid_until: c.valid_until || "", verified_at: c.verified_at || "", verified_by: c.verified_by || "", evidence: c.evidence || "", name: c.name || "", province: c.province || "" };
}

async function seed(db) {
  const foodBatch = DEMO_FOODS.map((f) =>
    db.prepare("INSERT INTO foods (slug,name,name_en,category,img,cal,sugar,fat,protein,cost,ingredients,allergens,healthy,veg,is_demo) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)").bind(
      f.slug, f.name, f.name_en, f.category, f.img, f.cal, f.sugar, f.fat, f.protein, f.cost, JSON.stringify(f.ingredients), JSON.stringify(f.allergens), f.healthy ? 1 : 0, f.veg ? 1 : 0
    )
  );
  await db.batch(foodBatch);
  const salt = randomHex(16);
  const hash = await hashPassword("admin1234", salt);
  const adminInfo = await db.prepare("INSERT INTO users (username, display_name, password_hash, salt, role) VALUES (?,?,?,?,?)").bind("admin", "ผู้ดูแลระบบ (สาธิต)", hash, salt, "admin").run();
  const adminId = adminInfo.meta.last_row_id;
  for (const r of DEMO_RESTAURANTS) {
    const info = await db
      .prepare("INSERT INTO restaurants (name,province,district,subdistrict,lat,lng,types,hours,phone,about,approved,is_demo) VALUES (?,?,?,?,?,?,?,?,?,?,1,1)")
      .bind(r.name, r.province, r.district, r.subdistrict, r.lat, r.lng, JSON.stringify(r.types), r.hours, r.phone, r.about)
      .run();
    const rid = info.meta.last_row_id;
    const c = r.cert;
    await db
      .prepare("INSERT INTO halal_certs (target_type,target_id,status,issuer,cert_no,valid_from,valid_until,verified_at,verified_by,evidence) VALUES ('restaurant',?,?,?,?,?,?,?,?,?)")
      .bind(
        rid,
        c.status,
        c.issuer || "",
        c.cert_no || "",
        c.valid_from || "",
        c.valid_until || "",
        c.status === "verified" ? "2026-07-01 10:00" : "",
        c.status === "verified" ? "ผู้ดูแลระบบ (สาธิต)" : "",
        c.evidence || ""
      )
      .run();
  }
  const demoReviews = [
    { rid: 1, rating: 5, comment: "อาหารสะอาด รสชาติกลมกล่อม มากินบ่อยมากครับ (ความคิดเห็นสาธิต)" },
    { rid: 3, rating: 5, comment: "ข้าวมันไก่อร่อยมาก ไก่นุ่ม ราคาเป็นธรรม (ความคิดเห็นสาธิต)" },
    { rid: 10, rating: 4, comment: "ส้มตำรสดี ปรุงได้ตามสั่ง (ความคิดเห็นสาธิต)" },
  ];
  for (const rv of demoReviews) {
    await db.prepare("INSERT INTO reviews (restaurant_id, user_id, display_name, rating, comment) VALUES (?,?,?,?,?)").bind(rv.rid, adminId, "ผู้ใช้ทดสอบ (สาธิต)", rv.rating, rv.comment).run();
  }
}

let dbReady = null;
function ready() {
  if (!dbReady) dbReady = init();
  return dbReady;
}

function demoMenuStatements(db, restaurantId) {
  return DEMO_MENU_ITEMS.map(([name, price, note]) =>
    db.prepare("INSERT INTO restaurant_menu_items (restaurant_id,name,price,note,is_demo) VALUES (?,?,?,?,1)").bind(restaurantId, name, price, note)
  );
}

async function ensureCoverage() {
  const db = env.DB;
  const existing = await db.prepare("SELECT DISTINCT province FROM restaurants").all();
  const have = new Set(existing.results.map((r) => r.province));
  const missing = Object.entries(PROVINCE_CENTERS).filter(([province]) => !have.has(province));
  if (missing.length) {
    const inserts = missing.map(([province, [lat, lng]], i) =>
      db
        .prepare("INSERT INTO restaurants (name,province,district,subdistrict,lat,lng,types,hours,phone,about,approved,is_demo) VALUES (?,?,?,?,?,?,?,?,?,?,1,1)")
        .bind("ครัวฮาลาล" + province, province, "เมือง", "", lat, lng, JSON.stringify(["halal"]), "10:00 - 21:00", "081-000-" + String(i + 1).padStart(4, "0"), "ร้านอาหารฮาลาลตัวอย่างประจำจังหวัด" + province + " (ข้อมูลสาธิต)")
    );
    const results = await db.batch(inserts);
    const followUps = [];
    results.forEach((result) => {
      const rid = result.meta.last_row_id;
      followUps.push(db.prepare("INSERT INTO halal_certs (target_type,target_id,status) VALUES ('restaurant',?,'unverified')").bind(rid));
      followUps.push(...demoMenuStatements(db, rid));
    });
    await db.batch(followUps);
  }
  const noMenu = await db
    .prepare("SELECT r.id FROM restaurants r WHERE r.is_demo = 1 AND NOT EXISTS (SELECT 1 FROM restaurant_menu_items m WHERE m.restaurant_id = r.id)")
    .all();
  const menuStmts = [];
  noMenu.results.forEach((row) => menuStmts.push(...demoMenuStatements(db, row.id)));
  if (menuStmts.length) await db.batch(menuStmts);
}

async function ensureFoodCoverage() {
  const db = env.DB;
  const counts = await db.prepare("SELECT category, COUNT(*) AS c FROM foods GROUP BY category").all();
  const have = {};
  counts.results.forEach((r) => {
    have[r.category] = r.c;
  });
  const existing = await db.prepare("SELECT name FROM foods").all();
  const usedNames = new Set(existing.results.map((r) => r.name));
  const inserts = [];
  for (const category of Object.keys(FOOD_GEN)) {
    let need = FOOD_COVERAGE_TARGET - (have[category] || 0);
    if (need <= 0) continue;
    for (const f of buildExtraFoods(category)) {
      if (need <= 0) break;
      if (usedNames.has(f.name)) continue;
      usedNames.add(f.name);
      inserts.push(
        db
          .prepare("INSERT INTO foods (slug,name,name_en,category,img,cal,sugar,fat,protein,cost,ingredients,allergens,healthy,veg,is_demo) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,1)")
          .bind(f.slug, f.name, f.name_en, f.category, f.img, f.cal, f.sugar, f.fat, f.protein, f.cost, JSON.stringify(f.ingredients), JSON.stringify(f.allergens), f.healthy ? 1 : 0, f.veg ? 1 : 0)
      );
      need--;
    }
  }
  if (inserts.length) await db.batch(inserts);
  await db.prepare("UPDATE foods SET img = '/api/food-image/' || slug WHERE slug IS NOT NULL AND slug != '' AND img != ('/api/food-image/' || slug)").run();
}

async function init() {
  for (const sql of SCHEMA) {
    await env.DB.prepare(sql).run();
  }
  const c = await env.DB.prepare("SELECT COUNT(*) AS c FROM foods").first();
  if (!c || !c.c) {
    await seed(env.DB);
  }
  await ensureFoodCoverage();
  await ensureCoverage();
}

function h(fn) {
  return (req, res) => {
    fn(req, res).catch((e) => {
      console.error(e);
      res.status(500).json({ error: "เกิดข้อผิดพลาดภายในเซิร์ฟเวอร์ กรุณาลองอีกครั้ง" });
    });
  };
}

async function authUser(req) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : "";
  if (!token) return null;
  const row = await env.DB.prepare("SELECT u.* FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?").bind(token).first();
  return row || null;
}

function bad(res, status, message) {
  res.status(status).json({ error: message });
}

const ADMIN_ROLES = ["admin", "food_admin", "halal_officer"];

function hasAdminRole(user) {
  return !!user && ADMIN_ROLES.includes(user.role);
}

app.get(
  "/api/stats",
  h(async (req, res) => {
    await ready();
    const foods = await env.DB.prepare("SELECT COUNT(*) AS c FROM foods").first();
    const restaurants = await env.DB.prepare("SELECT COUNT(*) AS c FROM restaurants WHERE approved = 1").first();
    const provinces = await env.DB.prepare("SELECT COUNT(DISTINCT province) AS c FROM restaurants WHERE approved = 1").first();
    const verified = await env.DB.prepare("SELECT COUNT(*) AS c FROM halal_certs WHERE status = 'verified'").first();
    const users = await env.DB.prepare("SELECT COUNT(*) AS c FROM users").first();
    res.json({ foods: foods.c, restaurants: restaurants.c, provinces: provinces.c, verified: verified.c, users: users.c });
  })
);

app.post(
  "/api/auth/register",
  h(async (req, res) => {
    await ready();
    const username = String(req.body.username || "").trim();
    const displayName = String(req.body.display_name || "").trim();
    const password = String(req.body.password || "");
    if (username.length < 3 || username.length > 30) return bad(res, 400, "ชื่อผู้ใช้ต้องมีความยาว 3-30 ตัวอักษร");
    if (!/^[A-Za-z0-9_.-]+$/.test(username)) return bad(res, 400, "ชื่อผู้ใช้ใช้ได้เฉพาะภาษาอังกฤษ ตัวเลข และ _ . - เท่านั้น");
    if (password.length < 6) return bad(res, 400, "รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร");
    if (!displayName) return bad(res, 400, "กรุณากรอกชื่อที่แสดง");
    const exists = await env.DB.prepare("SELECT id FROM users WHERE username = ?").bind(username).first();
    if (exists) return bad(res, 409, "ชื่อผู้ใช้นี้มีคนใช้แล้ว กรุณาเลือกชื่อใหม่");
    const salt = randomHex(16);
    const hash = await hashPassword(password, salt);
    const info = await env.DB.prepare("INSERT INTO users (username, display_name, password_hash, salt, role) VALUES (?,?,?,?,?)").bind(username, displayName, hash, salt, "user").run();
    const token = randomHex(32);
    await env.DB.prepare("INSERT INTO sessions (token, user_id) VALUES (?,?)").bind(token, info.meta.last_row_id).run();
    const user = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(info.meta.last_row_id).first();
    res.status(201).json({ token, user: mapUser(user) });
  })
);

app.post(
  "/api/auth/login",
  h(async (req, res) => {
    await ready();
    const username = String(req.body.username || "").trim();
    const password = String(req.body.password || "");
    const user = await env.DB.prepare("SELECT * FROM users WHERE username = ?").bind(username).first();
    if (!user) return bad(res, 401, "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    const hash = await hashPassword(password, user.salt);
    if (hash !== user.password_hash) return bad(res, 401, "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง");
    const token = randomHex(32);
    await env.DB.prepare("INSERT INTO sessions (token, user_id) VALUES (?,?)").bind(token, user.id).run();
    res.json({ token, user: mapUser(user) });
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
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    res.json({ user: mapUser(user) });
  })
);

app.put(
  "/api/profile",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const displayName = String(req.body.display_name || user.display_name).trim();
    const email = String(req.body.email || "").trim();
    const phone = String(req.body.phone || "").trim();
    if (!displayName) return bad(res, 400, "กรุณากรอกชื่อที่แสดง");
    await env.DB.prepare("UPDATE users SET display_name = ?, email = ?, phone = ? WHERE id = ?").bind(displayName, email, phone, user.id).run();
    const fresh = await env.DB.prepare("SELECT * FROM users WHERE id = ?").bind(user.id).first();
    res.json({ user: mapUser(fresh) });
  })
);

app.get(
  "/api/foods",
  h(async (req, res) => {
    await ready();
    const search = String(req.query.search || "").trim();
    const category = String(req.query.category || "").trim();
    const sort = String(req.query.sort || "").trim();
    const maxCal = String(req.query.max_cal || "").trim();
    const minCost = String(req.query.min_cost || "").trim();
    const maxCost = String(req.query.max_cost || "").trim();
    const healthy = String(req.query.healthy || "").trim();
    const veg = String(req.query.veg || "").trim();
    const excludeAllergens = String(req.query.exclude_allergens || "");
    let sql = "SELECT * FROM foods WHERE 1=1";
    const params = [];
    if (search) {
      const w = "%" + search + "%";
      sql += " AND (name LIKE ? OR name_en LIKE ? OR ingredients LIKE ?)";
      params.push(w, w, w);
    }
    if (category) {
      sql += " AND category = ?";
      params.push(category);
    }
    if (maxCal) {
      sql += " AND cal <= ?";
      params.push(Number(maxCal));
    }
    if (minCost) {
      sql += " AND cost >= ?";
      params.push(Number(minCost));
    }
    if (maxCost) {
      sql += " AND cost <= ?";
      params.push(Number(maxCost));
    }
    if (healthy === "1") sql += " AND healthy = 1";
    if (veg === "1") sql += " AND veg = 1";
    excludeAllergens.split(",").map((s) => s.trim()).filter(Boolean).forEach((tag) => {
      sql += " AND (allergens IS NULL OR allergens NOT LIKE ?)";
      params.push("%" + tag + "%");
    });
    const order = { cal: "cal ASC", sugar: "sugar ASC", cost: "cost ASC", cal_desc: "cal DESC" }[sort];
    sql += order ? " ORDER BY " + order : " ORDER BY id";
    const rows = await env.DB.prepare(sql).bind(...params).all();
    res.json(rows.results.map(mapFood));
  })
);

const FOOD_CATEGORIES = ["main", "rice-noodle", "salad", "soup", "snack", "drink"];

app.get(
  "/api/items",
  h(async (req, res) => {
    await ready();
    const rows = await env.DB.prepare("SELECT * FROM foods ORDER BY id").all();
    res.json(rows.results.map(mapFood));
  })
);

app.post(
  "/api/items",
  h(async (req, res) => {
    await ready();
    const body = req.body || {};
    const name = String(body.title !== undefined ? body.title : body.name || "").trim().slice(0, 120);
    if (!name) return bad(res, 400, "กรุณากรอกชื่อเมนูอาหาร");
    const category = FOOD_CATEGORIES.includes(body.category) ? body.category : "main";
    const nameEn = String(body.name_en || "").trim().slice(0, 120);
    const cal = Math.max(0, Math.round(Number(body.cal) || 0));
    const sugar = Math.max(0, Math.round(Number(body.sugar) || 0));
    const fat = Math.max(0, Math.round(Number(body.fat) || 0));
    const protein = Math.max(0, Math.round(Number(body.protein) || 0));
    const cost = Math.max(0, Math.round(Number(body.cost) || 0));
    const ingredients = Array.isArray(body.ingredients) ? body.ingredients.map((x) => String(x).trim()).filter(Boolean).slice(0, 50) : [];
    const allergens = Array.isArray(body.allergens) ? body.allergens.map((x) => String(x).trim()).filter(Boolean).slice(0, 20) : [];
    const healthy = body.healthy ? 1 : 0;
    const veg = body.veg ? 1 : 0;
    const slug = "custom-" + Date.now().toString(36) + "-" + randomHex(3);
    const img = "/api/food-image/" + slug;
    const row = await env.DB.prepare("INSERT INTO foods (slug,name,name_en,category,img,cal,sugar,fat,protein,cost,ingredients,allergens,healthy,veg,is_demo) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,0) RETURNING *")
      .bind(slug, name, nameEn, category, img, cal, sugar, fat, protein, cost, JSON.stringify(ingredients), JSON.stringify(allergens), healthy, veg)
      .first();
    res.status(201).json(mapFood(row));
  })
);

app.put(
  "/api/items/:id",
  h(async (req, res) => {
    await ready();
    const id = Number(req.params.id);
    const cur = await env.DB.prepare("SELECT * FROM foods WHERE id = ?").bind(id).first();
    if (!cur) return bad(res, 404, "ไม่พบเมนูอาหารนี้");
    const body = req.body || {};
    const rawName = body.title !== undefined ? body.title : body.name;
    const name = rawName !== undefined ? String(rawName || "").trim().slice(0, 120) : cur.name;
    if (!name) return bad(res, 400, "กรุณากรอกชื่อเมนูอาหาร");
    const category = body.category !== undefined ? (FOOD_CATEGORIES.includes(body.category) ? body.category : cur.category) : cur.category;
    const nameEn = body.name_en !== undefined ? String(body.name_en || "").trim().slice(0, 120) : cur.name_en || "";
    const numField = (key, fallback) => (body[key] !== undefined ? Math.max(0, Math.round(Number(body[key]) || 0)) : fallback);
    const cal = numField("cal", cur.cal);
    const sugar = numField("sugar", cur.sugar);
    const fat = numField("fat", cur.fat);
    const protein = numField("protein", cur.protein);
    const cost = numField("cost", cur.cost);
    const ingredients = Array.isArray(body.ingredients) ? body.ingredients.map((x) => String(x).trim()).filter(Boolean).slice(0, 50) : parseJson(cur.ingredients, []);
    const allergens = Array.isArray(body.allergens) ? body.allergens.map((x) => String(x).trim()).filter(Boolean).slice(0, 20) : parseJson(cur.allergens, []);
    const healthy = body.healthy !== undefined ? (body.healthy ? 1 : 0) : cur.healthy;
    const veg = body.veg !== undefined ? (body.veg ? 1 : 0) : cur.veg;
    const row = await env.DB.prepare("UPDATE foods SET name = ?, name_en = ?, category = ?, cal = ?, sugar = ?, fat = ?, protein = ?, cost = ?, ingredients = ?, allergens = ?, healthy = ?, veg = ? WHERE id = ? RETURNING *")
      .bind(name, nameEn, category, cal, sugar, fat, protein, cost, JSON.stringify(ingredients), JSON.stringify(allergens), healthy, veg, id)
      .first();
    res.json(mapFood(row));
  })
);

app.delete(
  "/api/items/:id",
  h(async (req, res) => {
    await ready();
    const id = Number(req.params.id);
    const info = await env.DB.prepare("DELETE FROM foods WHERE id = ?").bind(id).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบเมนูอาหารนี้");
    await env.DB.prepare("DELETE FROM favorites WHERE food_id = ?").bind(id).run();
    res.status(204).end();
  })
);

app.get(
  "/api/food-image/:slug",
  h(async (req, res) => {
    await ready();
    const row = await env.DB.prepare("SELECT name, slug, category FROM foods WHERE slug = ?").bind(String(req.params.slug || "")).first();
    if (!row) return bad(res, 404, "ไม่พบภาพเมนูนี้");
    res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=86400");
    res.send(foodImageSvg(row));
  })
);

app.get(
  "/api/foods/:id",
  h(async (req, res) => {
    await ready();
    const row = await env.DB.prepare("SELECT * FROM foods WHERE id = ?").bind(Number(req.params.id)).first();
    if (!row) return bad(res, 404, "ไม่พบเมนูอาหารนี้");
    res.json(mapFood(row));
  })
);

app.get(
  "/api/restaurants",
  h(async (req, res) => {
    await ready();
    const search = String(req.query.search || "").trim();
    const province = String(req.query.province || "").trim();
    const district = String(req.query.district || "").trim();
    const subdistrict = String(req.query.subdistrict || "").trim();
    const type = String(req.query.type || "").trim();
    const halal = String(req.query.halal || "").trim();
    const includeAll = String(req.query.all || "") === "1";
    let sql =
      "SELECT r.*, h.status AS halal_status, (SELECT ROUND(AVG(rv.rating),1) FROM reviews rv WHERE rv.restaurant_id = r.id) AS avg_rating, (SELECT COUNT(*) FROM reviews rv WHERE rv.restaurant_id = r.id) AS review_count FROM restaurants r LEFT JOIN halal_certs h ON h.target_type = 'restaurant' AND h.target_id = r.id WHERE 1=1";
    const params = [];
    if (!includeAll) sql += " AND r.approved = 1";
    if (search) {
      const w = "%" + search + "%";
      sql += " AND (r.name LIKE ? OR r.province LIKE ? OR r.district LIKE ? OR r.subdistrict LIKE ? OR r.about LIKE ?)";
      params.push(w, w, w, w, w);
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
    if (type) {
      sql += " AND r.types LIKE ?";
      params.push('%"' + type + '"%');
    }
    if (halal) {
      sql += " AND h.status = ?";
      params.push(halal);
    }
    sql += " ORDER BY r.approved DESC, r.id";
    const rows = await env.DB.prepare(sql).bind(...params).all();
    const lat = req.query.lat ? Number(req.query.lat) : null;
    const lng = req.query.lng ? Number(req.query.lng) : null;
    const list = rows.results.map(mapRestaurant);
    if (lat !== null && lng !== null && !Number.isNaN(lat) && !Number.isNaN(lng)) {
      list.forEach((r) => {
        if (r.lat === null || r.lng === null) {
          r.distance = null;
          return;
        }
        const dLat = ((r.lat - lat) * Math.PI) / 180;
        const dLng = ((r.lng - lng) * Math.PI) / 180;
        const a = Math.sin(dLat / 2) ** 2 + Math.cos((lat * Math.PI) / 180) * Math.cos((r.lat * Math.PI) / 180) * Math.sin(dLng / 2) ** 2;
        r.distance = Math.round(6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
      });
      list.sort((a, b) => (a.distance ?? 9999) - (b.distance ?? 9999));
    }
    res.json(list);
  })
);

app.post(
  "/api/restaurants",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนลงทะเบียนร้านอาหาร");
    const name = String(req.body.name || "").trim();
    const province = String(req.body.province || "").trim();
    const district = String(req.body.district || "").trim();
    const subdistrict = String(req.body.subdistrict || "").trim();
    const hours = String(req.body.hours || "").trim();
    const phone = String(req.body.phone || "").trim();
    const about = String(req.body.about || "").trim();
    const types = Array.isArray(req.body.types) ? req.body.types.filter((t) => ["halal", "healthy", "veg", "cafe"].includes(t)) : [];
    if (!name) return bad(res, 400, "กรุณากรอกชื่อร้าน");
    if (!province) return bad(res, 400, "กรุณาเลือกจังหวัดของร้าน");
    const info = await env.DB
      .prepare("INSERT INTO restaurants (name,province,district,subdistrict,types,hours,phone,about,owner_id,approved) VALUES (?,?,?,?,?,?,?,?,?,0)")
      .bind(name, province, district, subdistrict, JSON.stringify(types), hours, phone, about, user.id)
      .run();
    const rid = info.meta.last_row_id;
    await env.DB.prepare("INSERT INTO halal_certs (target_type,target_id,status) VALUES ('restaurant',?,'unverified')").bind(rid).run();
    const row = await env.DB.prepare("SELECT * FROM restaurants WHERE id = ?").bind(rid).first();
    res.status(201).json(mapRestaurant({ ...row, halal_status: "unverified" }));
  })
);

app.get(
  "/api/restaurants/locations",
  h(async (req, res) => {
    await ready();
    const rows = await env.DB.prepare("SELECT DISTINCT province, district, subdistrict FROM restaurants WHERE approved = 1 ORDER BY province, district, subdistrict").all();
    res.json(rows.results.map((r) => ({ province: r.province, district: r.district || "", subdistrict: r.subdistrict || "" })));
  })
);

app.get(
  "/api/restaurants/:id",
  h(async (req, res) => {
    await ready();
    const id = Number(req.params.id);
    const row = await env.DB
      .prepare(
        "SELECT r.*, h.status AS halal_status, (SELECT ROUND(AVG(rv.rating),1) FROM reviews rv WHERE rv.restaurant_id = r.id) AS avg_rating, (SELECT COUNT(*) FROM reviews rv WHERE rv.restaurant_id = r.id) AS review_count FROM restaurants r LEFT JOIN halal_certs h ON h.target_type = 'restaurant' AND h.target_id = r.id WHERE r.id = ?"
      )
      .bind(id)
      .first();
    if (!row) return bad(res, 404, "ไม่พบร้านอาหารนี้");
    const cert = await env.DB.prepare("SELECT * FROM halal_certs WHERE target_type = 'restaurant' AND target_id = ?").bind(id).first();
    const reviews = await env.DB.prepare("SELECT * FROM reviews WHERE restaurant_id = ? ORDER BY id DESC LIMIT 50").bind(id).all();
    const menu = await env.DB.prepare("SELECT id, name, price, note FROM restaurant_menu_items WHERE restaurant_id = ? ORDER BY id").bind(id).all();
    res.json({
      restaurant: mapRestaurant(row),
      halal: mapCert({ ...cert, name: row.name, province: row.province }),
      menu: menu.results.map((m) => ({ id: m.id, name: m.name, price: m.price, note: m.note || "" })),
      reviews: reviews.results.map((rv) => ({ id: rv.id, rating: rv.rating, comment: rv.comment, display_name: rv.display_name, created_at: rv.created_at })),
    });
  })
);

app.post(
  "/api/restaurants/:id/reviews",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนเขียนรีวิว");
    const id = Number(req.params.id);
    const rest = await env.DB.prepare("SELECT id FROM restaurants WHERE id = ? AND approved = 1").bind(id).first();
    if (!rest) return bad(res, 404, "ไม่พบร้านอาหารนี้");
    const rating = Math.round(Number(req.body.rating));
    if (!rating || rating < 1 || rating > 5) return bad(res, 400, "กรุณาให้คะแนน 1-5 ดาว");
    const comment = String(req.body.comment || "").trim().slice(0, 500);
    const info = await env.DB.prepare("INSERT INTO reviews (restaurant_id, user_id, display_name, rating, comment) VALUES (?,?,?,?,?)").bind(id, user.id, user.display_name, rating, comment).run();
    res.status(201).json({ id: info.meta.last_row_id, rating, comment, display_name: user.display_name, created_at: new Date().toISOString().slice(0, 19).replace("T", " ") });
  })
);

app.get(
  "/api/halal",
  h(async (req, res) => {
    await ready();
    const search = String(req.query.search || "").trim();
    const status = String(req.query.status || "").trim();
    let sql =
      "SELECT h.*, r.name AS name, r.province AS province, r.approved AS approved FROM halal_certs h LEFT JOIN restaurants r ON h.target_type = 'restaurant' AND h.target_id = r.id WHERE COALESCE(r.is_demo, 0) = 0";
    const params = [];
    if (search) {
      const w = "%" + search + "%";
      sql += " AND (h.cert_no LIKE ? OR r.name LIKE ? OR r.province LIKE ?)";
      params.push(w, w, w);
    }
    if (status) {
      sql += " AND h.status = ?";
      params.push(status);
    }
    sql += " ORDER BY h.status = 'verified' DESC, h.id";
    const rows = await env.DB.prepare(sql).bind(...params).all();
    res.json(rows.results.map((r) => mapCert({ ...r, name: r.name || "ร้านอาหาร (รอข้อมูล)" })));
  })
);
app.get(
  "/api/favorites",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const rows = await env.DB
      .prepare("SELECT f.* FROM favorites fv JOIN foods f ON f.id = fv.food_id WHERE fv.user_id = ? ORDER BY f.id")
      .bind(user.id)
      .all();
    res.json(rows.results.map(mapFood));
  })
);

app.post(
  "/api/favorites",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const foodId = Number(req.body.food_id);
    const food = await env.DB.prepare("SELECT id FROM foods WHERE id = ?").bind(foodId).first();
    if (!food) return bad(res, 404, "ไม่พบเมนูอาหารนี้");
    await env.DB.prepare("INSERT OR IGNORE INTO favorites (user_id, food_id) VALUES (?,?)").bind(user.id, foodId).run();
    res.status(201).json({ ok: true });
  })
);

app.delete(
  "/api/favorites/:foodId",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    await env.DB.prepare("DELETE FROM favorites WHERE user_id = ? AND food_id = ?").bind(user.id, Number(req.params.foodId)).run();
    res.json({ ok: true });
  })
);

app.get(
  "/api/plan",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const start = String(req.query.start || "").trim();
    const days = Math.min(Math.max(Number(req.query.days) || 7, 1), 31);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(start)) return bad(res, 400, "รูปแบบวันที่ไม่ถูกต้อง");
    const end = new Date(start + "T00:00:00");
    end.setDate(end.getDate() + days - 1);
    const endDate = end.toISOString().slice(0, 10);
    const rows = await env.DB
      .prepare("SELECT p.id AS pid, p.plan_date, p.meal_type, p.food_id, p.custom_name, f.* FROM meal_plans p LEFT JOIN foods f ON f.id = p.food_id WHERE p.user_id = ? AND p.plan_date >= ? AND p.plan_date <= ? ORDER BY p.plan_date, p.id")
      .bind(user.id, start, endDate)
      .all();
    res.json(
      rows.results.map((r) => ({
        id: r.pid,
        plan_date: r.plan_date,
        meal_type: r.meal_type,
        food_id: r.food_id,
        custom_name: r.custom_name,
        food: mapFood(r),
      }))
    );
  })
);

app.post(
  "/api/plan",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const planDate = String(req.body.plan_date || "").trim();
    const mealType = String(req.body.meal_type || "").trim();
    const foodId = req.body.food_id ? Number(req.body.food_id) : null;
    const customName = String(req.body.custom_name || "").trim().slice(0, 60);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(planDate)) return bad(res, 400, "รูปแบบวันที่ไม่ถูกต้อง");
    if (!["breakfast", "lunch", "dinner", "snack"].includes(mealType)) return bad(res, 400, "ประเภทมื้ออาหารไม่ถูกต้อง");
    if (!foodId && !customName) return bad(res, 400, "กรุณาเลือกเมนู หรือพิมพ์ชื่อเมนูเอง");
    let food = null;
    if (foodId) {
      const row = await env.DB.prepare("SELECT * FROM foods WHERE id = ?").bind(foodId).first();
      if (!row) return bad(res, 404, "ไม่พบเมนูอาหารนี้");
      food = mapFood(row);
    }
    const info = await env.DB.prepare("INSERT INTO meal_plans (user_id, plan_date, meal_type, food_id, custom_name) VALUES (?,?,?,?,?)").bind(user.id, planDate, mealType, foodId, foodId ? "" : customName).run();
    res.status(201).json({ id: info.meta.last_row_id, plan_date: planDate, meal_type: mealType, food_id: foodId, custom_name: foodId ? "" : customName, food });
  })
);

app.put(
  "/api/plan/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const id = Number(req.params.id);
    const entry = await env.DB.prepare("SELECT * FROM meal_plans WHERE id = ? AND user_id = ?").bind(id, user.id).first();
    if (!entry) return bad(res, 404, "ไม่พบรายการนี้ในแผนของคุณ");
    const foodId = req.body.food_id !== undefined ? Number(req.body.food_id) || null : entry.food_id;
    const customName = req.body.custom_name !== undefined ? String(req.body.custom_name || "").trim().slice(0, 60) : entry.custom_name;
    if (!foodId && !customName) return bad(res, 400, "กรุณาเลือกเมนู หรือพิมพ์ชื่อเมนูเอง");
    let food = null;
    if (foodId) {
      const row = await env.DB.prepare("SELECT * FROM foods WHERE id = ?").bind(foodId).first();
      if (!row) return bad(res, 404, "ไม่พบเมนูอาหารนี้");
      food = mapFood(row);
    }
    await env.DB.prepare("UPDATE meal_plans SET food_id = ?, custom_name = ? WHERE id = ?").bind(foodId, foodId ? "" : customName, id).run();
    res.json({ id, plan_date: entry.plan_date, meal_type: entry.meal_type, food_id: foodId, custom_name: foodId ? "" : customName, food });
  })
);

app.delete(
  "/api/plan/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const info = await env.DB.prepare("DELETE FROM meal_plans WHERE id = ? AND user_id = ?").bind(Number(req.params.id), user.id).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบรายการนี้ในแผนของคุณ");
    res.json({ ok: true });
  })
);

app.get(
  "/api/health-profile",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const row = await env.DB.prepare("SELECT * FROM health_profiles WHERE user_id = ?").bind(user.id).first();
    if (!row) return res.json(null);
    res.json({
      user_id: row.user_id,
      sex: row.sex || "",
      age: row.age,
      weight: row.weight,
      height: row.height,
      activity: row.activity,
      goal: row.goal,
      allergies: parseJson(row.allergies, []),
      diseases: parseJson(row.diseases, []),
      avoid: parseJson(row.avoid, []),
      updated_at: row.updated_at,
    });
  })
);

app.put(
  "/api/health-profile",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const sex = ["male", "female"].includes(req.body.sex) ? req.body.sex : "";
    const age = Number(req.body.age) || null;
    const weight = Number(req.body.weight) || null;
    const height = Number(req.body.height) || null;
    const activity = Number(req.body.activity) || 1.375;
    const goal = ["lose", "sugar", "clean"].includes(req.body.goal) ? req.body.goal : "clean";
    const allergies = Array.isArray(req.body.allergies) ? req.body.allergies.filter((x) => typeof x === "string").slice(0, 20) : [];
    const diseases = Array.isArray(req.body.diseases) ? req.body.diseases.filter((x) => typeof x === "string").slice(0, 20) : [];
    const avoid = Array.isArray(req.body.avoid) ? req.body.avoid.filter((x) => typeof x === "string").slice(0, 20) : [];
    if (age !== null && (age < 1 || age > 120)) return bad(res, 400, "อายุไม่ถูกต้อง");
    if (weight !== null && (weight < 20 || weight > 250)) return bad(res, 400, "น้ำหนักไม่ถูกต้อง");
    if (height !== null && (height < 100 || height > 250)) return bad(res, 400, "ส่วนสูงไม่ถูกต้อง");
    await env.DB
      .prepare(
        "INSERT INTO health_profiles (user_id, sex, age, weight, height, activity, goal, allergies, diseases, avoid, updated_at) VALUES (?,?,?,?,?,?,?,?,?,?,datetime('now')) ON CONFLICT(user_id) DO UPDATE SET sex = excluded.sex, age = excluded.age, weight = excluded.weight, height = excluded.height, activity = excluded.activity, goal = excluded.goal, allergies = excluded.allergies, diseases = excluded.diseases, avoid = excluded.avoid, updated_at = datetime('now')"
      )
      .bind(user.id, sex, age, weight, height, activity, goal, JSON.stringify(allergies), JSON.stringify(diseases), JSON.stringify(avoid))
      .run();
    res.json({ ok: true });
  })
);

app.get(
  "/api/medicine",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const rows = await env.DB.prepare("SELECT * FROM medicine_reminders WHERE user_id = ? ORDER BY remind_time, id").bind(user.id).all();
    res.json(rows.results.map(mapMedicine));
  })
);

function mapMedicine(r) {
  return { id: r.id, name: r.name, instruction: r.instruction || "", relation: r.relation || "none", remind_time: r.remind_time, days: parseJson(r.days, [0, 1, 2, 3, 4, 5, 6]).filter((d) => d >= 0 && d <= 6), active: !!r.active };
}

app.post(
  "/api/medicine",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const name = String(req.body.name || "").trim().slice(0, 80);
    const instruction = String(req.body.instruction || "").trim().slice(0, 200);
    const relation = ["before", "after", "none"].includes(req.body.relation) ? req.body.relation : "none";
    const remindTime = String(req.body.remind_time || "").trim();
    const days = Array.isArray(req.body.days) ? req.body.days.map(Number).filter((d) => d >= 0 && d <= 6) : [0, 1, 2, 3, 4, 5, 6];
    if (!name) return bad(res, 400, "กรุณากรอกชื่อยา");
    if (!/^\d{2}:\d{2}$/.test(remindTime)) return bad(res, 400, "กรุณาตั้งเวลาแจ้งเตือน");
    if (!days.length) days.push(0, 1, 2, 3, 4, 5, 6);
    const info = await env.DB.prepare("INSERT INTO medicine_reminders (user_id, name, instruction, relation, remind_time, days, active) VALUES (?,?,?,?,?,?,1)").bind(user.id, name, instruction, relation, remindTime, JSON.stringify(days)).run();
    const row = await env.DB.prepare("SELECT * FROM medicine_reminders WHERE id = ?").bind(info.meta.last_row_id).first();
    res.status(201).json(mapMedicine(row));
  })
);

app.put(
  "/api/medicine/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const id = Number(req.params.id);
    const entry = await env.DB.prepare("SELECT * FROM medicine_reminders WHERE id = ? AND user_id = ?").bind(id, user.id).first();
    if (!entry) return bad(res, 404, "ไม่พบรายการแจ้งเตือนนี้");
    const name = req.body.name !== undefined ? String(req.body.name || "").trim().slice(0, 80) : entry.name;
    const instruction = req.body.instruction !== undefined ? String(req.body.instruction || "").trim().slice(0, 200) : entry.instruction;
    const relation = ["before", "after", "none"].includes(req.body.relation) ? req.body.relation : entry.relation;
    const remindTime = req.body.remind_time !== undefined && /^\d{2}:\d{2}$/.test(String(req.body.remind_time)) ? String(req.body.remind_time) : entry.remind_time;
    const days = Array.isArray(req.body.days) ? req.body.days.map(Number).filter((d) => d >= 0 && d <= 6) : parseJson(entry.days, [0, 1, 2, 3, 4, 5, 6]);
    const active = req.body.active !== undefined ? (req.body.active ? 1 : 0) : entry.active;
    await env.DB.prepare("UPDATE medicine_reminders SET name = ?, instruction = ?, relation = ?, remind_time = ?, days = ?, active = ? WHERE id = ?").bind(name, instruction, relation, remindTime, JSON.stringify(days.length ? days : [0, 1, 2, 3, 4, 5, 6]), active, id).run();
    const row = await env.DB.prepare("SELECT * FROM medicine_reminders WHERE id = ?").bind(id).first();
    res.json(mapMedicine(row));
  })
);

app.delete(
  "/api/medicine/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const info = await env.DB.prepare("DELETE FROM medicine_reminders WHERE id = ? AND user_id = ?").bind(Number(req.params.id), user.id).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบรายการแจ้งเตือนนี้");
    res.json({ ok: true });
  })
);

app.get(
  "/api/meal-reminders",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    let rows = await env.DB.prepare("SELECT * FROM meal_reminders WHERE user_id = ? ORDER BY remind_time, id").bind(user.id).all();
    if (!rows.results.length) {
      const defaults = [
        ["breakfast", "07:00"],
        ["lunch", "12:00"],
        ["snack", "15:00"],
        ["dinner", "18:00"],
      ];
      for (const [meal, time] of defaults) {
        await env.DB.prepare("INSERT INTO meal_reminders (user_id, meal_type, remind_time, active) VALUES (?,?,?,1)").bind(user.id, meal, time).run();
      }
      rows = await env.DB.prepare("SELECT * FROM meal_reminders WHERE user_id = ? ORDER BY remind_time, id").bind(user.id).all();
    }
    res.json(rows.results.map((r) => ({ id: r.id, meal_type: r.meal_type, remind_time: r.remind_time, active: !!r.active })));
  })
);

app.post(
  "/api/meal-reminders",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const mealType = String(req.body.meal_type || "").trim().slice(0, 20);
    const remindTime = String(req.body.remind_time || "").trim();
    if (!mealType) return bad(res, 400, "กรุณาระบุชื่อมื้ออาหาร");
    if (!/^\d{2}:\d{2}$/.test(remindTime)) return bad(res, 400, "กรุณาตั้งเวลาแจ้งเตือน");
    const info = await env.DB.prepare("INSERT INTO meal_reminders (user_id, meal_type, remind_time, active) VALUES (?,?,?,1)").bind(user.id, mealType, remindTime).run();
    res.status(201).json({ id: info.meta.last_row_id, meal_type: mealType, remind_time: remindTime, active: true });
  })
);

app.put(
  "/api/meal-reminders/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const id = Number(req.params.id);
    const entry = await env.DB.prepare("SELECT * FROM meal_reminders WHERE id = ? AND user_id = ?").bind(id, user.id).first();
    if (!entry) return bad(res, 404, "ไม่พบรายการแจ้งเตือนนี้");
    const remindTime = req.body.remind_time !== undefined && /^\d{2}:\d{2}$/.test(String(req.body.remind_time)) ? String(req.body.remind_time) : entry.remind_time;
    const active = req.body.active !== undefined ? (req.body.active ? 1 : 0) : entry.active;
    await env.DB.prepare("UPDATE meal_reminders SET remind_time = ?, active = ? WHERE id = ?").bind(remindTime, active, id).run();
    res.json({ id, meal_type: entry.meal_type, remind_time: remindTime, active: !!active });
  })
);

app.delete(
  "/api/meal-reminders/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนใช้งาน");
    const info = await env.DB.prepare("DELETE FROM meal_reminders WHERE id = ? AND user_id = ?").bind(Number(req.params.id), user.id).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบรายการแจ้งเตือนนี้");
    res.json({ ok: true });
  })
);

app.post(
  "/api/reports",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user) return bad(res, 401, "กรุณาเข้าสู่ระบบก่อนแจ้งปัญหา");
    const targetType = String(req.body.target_type || "").trim().slice(0, 20);
    const targetId = Number(req.body.target_id) || null;
    const message = String(req.body.message || "").trim().slice(0, 500);
    if (!message) return bad(res, 400, "กรุณาอธิบายปัญหาที่พบ");
    const info = await env.DB.prepare("INSERT INTO reports (user_id, target_type, target_id, message, status) VALUES (?,?,?,?,'open')").bind(user.id, targetType, targetId, message).run();
    res.status(201).json({ id: info.meta.last_row_id, ok: true });
  })
);

app.get(
  "/api/admin/stats",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!hasAdminRole(user)) return bad(res, 403, "สำหรับผู้ดูแลระบบเท่านั้น");
    const users = await env.DB.prepare("SELECT COUNT(*) AS c FROM users").first();
    const foods = await env.DB.prepare("SELECT COUNT(*) AS c FROM foods").first();
    const restaurants = await env.DB.prepare("SELECT COUNT(*) AS c FROM restaurants").first();
    const pendingRest = await env.DB.prepare("SELECT COUNT(*) AS c FROM restaurants WHERE approved = 0").first();
    const verified = await env.DB.prepare("SELECT COUNT(*) AS c FROM halal_certs WHERE status = 'verified'").first();
    const unverified = await env.DB.prepare("SELECT COUNT(*) AS c FROM halal_certs WHERE status != 'verified'").first();
    const openReports = await env.DB.prepare("SELECT COUNT(*) AS c FROM reports WHERE status = 'open'").first();
    const plans = await env.DB.prepare("SELECT COUNT(*) AS c FROM meal_plans").first();
    const reviews = await env.DB.prepare("SELECT COUNT(*) AS c FROM reviews").first();
    const byProvince = await env.DB.prepare("SELECT province, COUNT(*) AS c FROM restaurants GROUP BY province ORDER BY c DESC LIMIT 10").all();
    res.json({ users: users.c, foods: foods.c, restaurants: restaurants.c, pending_restaurants: pendingRest.c, verified: verified.c, unverified: unverified.c, open_reports: openReports.c, plans: plans.c, reviews: reviews.c, by_province: byProvince.results });
  })
);

app.get(
  "/api/admin/restaurants",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!hasAdminRole(user)) return bad(res, 403, "สำหรับผู้ดูแลระบบเท่านั้น");
    const rows = await env.DB
      .prepare(
        "SELECT r.*, h.status AS halal_status, (SELECT ROUND(AVG(rv.rating),1) FROM reviews rv WHERE rv.restaurant_id = r.id) AS avg_rating, (SELECT COUNT(*) FROM reviews rv WHERE rv.restaurant_id = r.id) AS review_count FROM restaurants r LEFT JOIN halal_certs h ON h.target_type = 'restaurant' AND h.target_id = r.id ORDER BY r.approved ASC, r.id DESC"
      )
      .all();
    res.json(rows.results.map(mapRestaurant));
  })
);

app.put(
  "/api/admin/restaurants/:id/approve",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user || !["admin", "food_admin"].includes(user.role)) return bad(res, 403, "สำหรับผู้ดูแลข้อมูลอาหารเท่านั้น");
    const approved = req.body.approved ? 1 : 0;
    const info = await env.DB.prepare("UPDATE restaurants SET approved = ? WHERE id = ?").bind(approved, Number(req.params.id)).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบร้านอาหารนี้");
    res.json({ ok: true, approved: !!approved });
  })
);

app.get(
  "/api/admin/halal-queue",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user || !["admin", "halal_officer"].includes(user.role)) return bad(res, 403, "สำหรับเจ้าหน้าที่ตรวจสอบฮาลาลเท่านั้น");
    const rows = await env.DB
      .prepare("SELECT h.*, r.name AS name, r.province AS province FROM halal_certs h LEFT JOIN restaurants r ON h.target_type = 'restaurant' AND h.target_id = r.id WHERE h.status != 'verified' ORDER BY h.id")
      .all();
    res.json(rows.results.map((r) => mapCert({ ...r, name: r.name || "ร้านอาหาร (รอข้อมูล)" })));
  })
);

app.put(
  "/api/admin/halal/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user || !["admin", "halal_officer"].includes(user.role)) return bad(res, 403, "สำหรับเจ้าหน้าที่ตรวจสอบฮาลาลเท่านั้น");
    const status = ["verified", "pending", "expired", "unverified"].includes(req.body.status) ? req.body.status : "unverified";
    const issuer = String(req.body.issuer || "").trim().slice(0, 120);
    const certNo = String(req.body.cert_no || "").trim().slice(0, 40);
    const validFrom = String(req.body.valid_from || "").trim().slice(0, 10);
    const validUntil = String(req.body.valid_until || "").trim().slice(0, 10);
    const evidence = String(req.body.evidence || "").trim().slice(0, 200);
    if (status === "verified" && (!issuer || !certNo || !validUntil)) return bad(res, 400, "การรับรองต้องมีหน่วยงานผู้ออก หมายเลขใบรับรอง และวันหมดอายุ");
    await env.DB
      .prepare("UPDATE halal_certs SET status = ?, issuer = ?, cert_no = ?, valid_from = ?, valid_until = ?, evidence = ?, verified_at = datetime('now'), verified_by = ? WHERE id = ?")
      .bind(status, issuer, certNo, validFrom, validUntil, evidence, user.display_name, Number(req.params.id))
      .run();
    const row = await env.DB.prepare("SELECT h.*, r.name AS name, r.province AS province FROM halal_certs h LEFT JOIN restaurants r ON h.target_type = 'restaurant' AND h.target_id = r.id WHERE h.id = ?").bind(Number(req.params.id)).first();
    if (!row) return bad(res, 404, "ไม่พบรายการนี้");
    res.json(mapCert({ ...row, name: row.name || "ร้านอาหาร (รอข้อมูล)" }));
  })
);

app.get(
  "/api/admin/reports",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!hasAdminRole(user)) return bad(res, 403, "สำหรับผู้ดูแลระบบเท่านั้น");
    const rows = await env.DB.prepare("SELECT rp.*, u.display_name AS reporter FROM reports rp LEFT JOIN users u ON u.id = rp.user_id ORDER BY rp.id DESC LIMIT 100").all();
    res.json(rows.results.map((r) => ({ id: r.id, target_type: r.target_type, target_id: r.target_id, message: r.message, status: r.status, reporter: r.reporter || "ไม่ทราบผู้แจ้ง", created_at: r.created_at })));
  })
);

app.put(
  "/api/admin/reports/:id",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!hasAdminRole(user)) return bad(res, 403, "สำหรับผู้ดูแลระบบเท่านั้น");
    const status = ["open", "resolved", "dismissed"].includes(req.body.status) ? req.body.status : "open";
    const info = await env.DB.prepare("UPDATE reports SET status = ? WHERE id = ?").bind(status, Number(req.params.id)).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบรายงานนี้");
    res.json({ ok: true, status });
  })
);

app.get(
  "/api/admin/users",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user || user.role !== "admin") return bad(res, 403, "สำหรับผู้ดูแลระบบหลักเท่านั้น");
    const rows = await env.DB.prepare("SELECT * FROM users ORDER BY id").all();
    res.json(rows.results.map(mapUser));
  })
);

app.put(
  "/api/admin/users/:id/role",
  h(async (req, res) => {
    await ready();
    const user = await authUser(req);
    if (!user || user.role !== "admin") return bad(res, 403, "สำหรับผู้ดูแลระบบหลักเท่านั้น");
    const role = ["user", "admin", "food_admin", "halal_officer"].includes(req.body.role) ? req.body.role : "user";
    const info = await env.DB.prepare("UPDATE users SET role = ? WHERE id = ?").bind(role, Number(req.params.id)).run();
    if (!info.meta.changes) return bad(res, 404, "ไม่พบผู้ใช้นี้");
    res.json({ ok: true, role });
  })
);

app.use("/api", (req, res) => {
  res.status(404).json({ error: "ไม่พบ API ที่ร้องขอ" });
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
