const PROVINCES = ["กรุงเทพมหานคร","กระบี่","กาญจนบุรี","กาฬสินธุ์","กำแพงเพชร","ขอนแก่น","จันทบุรี","ฉะเชิงเทรา","ชลบุรี","ชัยนาท","ชัยภูมิ","ชุมพร","เชียงราย","เชียงใหม่","ตรัง","ตราด","ตาก","นครนายก","นครปฐม","นครพนม","นครราชสีมา","นครศรีธรรมราช","นครสวรรค์","นนทบุรี","นราธิวาส","น่าน","บึงกาฬ","บุรีรัมย์","ปทุมธานี","ประจวบคีรีขันธ์","ปราจีนบุรี","ปัตตานี","พระนครศรีอยุธยา","พะเยา","พังงา","พัทลุง","พิจิตร","พิษณุโลก","เพชรบุรี","เพชรบูรณ์","แพร่","ภูเก็ต","มหาสารคาม","มุกดาหาร","แม่ฮ่องสอน","ยโสธร","ยะลา","ระยอง","ร้อยเอ็ด","ระนอง","ราชบุรี","ลพบุรี","ลำปาง","ลำพูน","เลย","ศรีสะเกษ","สกลนคร","สงขลา","สตูล","สมุทรปราการ","สมุทรสงคราม","สมุทรสาคร","สระแก้ว","สระบุรี","สิงห์บุรี","สุโขทัย","สุพรรณบุรี","สุราษฎร์ธานี","สุรินทร์","หนองคาย","หนองบัวลำภู","อ่างทอง","อำนาจเจริญ","อุดรธานี","อุตรดิตถ์","อุทัยธานี","อุบลราชธานี"];

const CATEGORIES = [
  { id: "main", name: "อาหารจานหลัก", desc: "เมนูหลักที่อิ่มท้อง มีโปรตีนและผักครบมื้อ" },
  { id: "rice-noodle", name: "ข้าวและก๋วยเตี๋ยว", desc: "ข้าวและก๋วยเตี๋ยวทั้งแบบผัดและน้ำซุป" },
  { id: "salad", name: "สลัดและยำ", desc: "ผักสดและยำรสไทย เบาและสดชื่น" },
  { id: "soup", name: "ซุปและต้ม", desc: "ซุปร้อน ๆ ย่อยง่าย เหมาะกับทุกวัย" },
  { id: "snack", name: "อาหารเช้าและของว่าง", desc: "มื้อเช้าและของว่างที่มีประโยชน์" },
  { id: "drink", name: "เครื่องดื่ม", desc: "เครื่องดื่มสดและชาที่คัดสรร" },
];

const ALLERGENS = [
  { tag: "ถั่วลิสง", words: ["ถั่วลิสง", "peanut"] },
  { tag: "ไข่", words: ["ไข่", "egg"] },
  { tag: "นม", words: ["นม", "โยเกิร์ต", "เนย", "ชีส", "ครีม", "milk", "yogurt", "cheese", "butter", "cream"] },
  { tag: "อาหารทะเล", words: ["กุ้ง", "ปลา", "ปู", "หอย", "ปลาหมึก", "แซลมอน", "อาหารทะเล", "shrimp", "fish", "salmon", "seafood"] },
  { tag: "ถั่วเหลือง", words: ["ถั่วเหลือง", "ซีอิ๊ว", "นมถั่วเหลือง", "โปรตีนถั่วเหลือง", "soy", "tofu"] },
  { tag: "ข้าวสาลี/แป้งข้าวสาลี", words: ["ข้าวสาลี", "แป้งสาลี", "แป้งข้าวสาลี", "ขนมปัง", "พาสต้า", "ก๋วยเตี๋ยวปลา", "wheat", "bread", "pasta"] },
  { tag: "งา", words: ["งา", "sesame"] },
];

const DISEASES = ["เบาหวาน", "ความดันโลหิตสูง", "ไขมันในเลือดสูง", "โรคไต", "ภูมิแพ้"];

const HARAM_FLAGS = [
  { words: ["หมู", "สุกร", "เปอร์ก", "ไขมันหมู", "lard", "pork"], label: "ส่วนประกอบจากหมู" },
  { words: ["เยลาติน", "เจลาติน", "gelatin"], label: "เจลาติน (ต้องตรวจสอบที่มาจากสัตว์ใด)" },
  { words: ["แอลกอฮอล์", "เหล้า", "ไวน์", "เบียร์", "alcohol", "wine", "beer", "brandy"], label: "มีแอลกอฮอล์" },
  { words: ["คอลลาเจน", "collagen"], label: "คอลลาเจน (ไม่ทราบที่มาชัดเจน)" },
  { words: ["ไขมันสัตว์ไม่ระบุชนิด", "shortening"], label: "ไขมันสัตว์ไม่ระบุที่มา" },
];

const UNCERTAIN_FLAGS = [
  { words: ["แต่งกลิ่นรวม", "กลิ่นรวม", "รสชาติรวม", "สารแต่งกลิ่น", "natural flavor", "artificial flavor", "flavour", "ผงชูรสรวม"], label: "ส่วนประกอบรวมไม่ระบุที่มาชัดเจน" },
  { words: ["วัตถุกันเสียรวม", "preservative"], label: "วัตถุกันเสียไม่ระบุชนิด" },
];

const MEALS = { breakfast: "มื้อเช้า", lunch: "มื้อกลางวัน", dinner: "มื้อเย็น", snack: "ของว่าง" };
const MEAL_ORDER = ["breakfast", "lunch", "dinner", "snack"];
const REL_LABEL = { before: "รับประทานก่อนอาหาร", after: "รับประทานหลังอาหาร", none: "ไม่ระบุช่วงเวลา" };
const HALAL_LABEL = { verified: "ผ่านการตรวจสอบฮาลาล", pending: "อยู่ระหว่างตรวจสอบ", expired: "ใบรับรองหมดอายุ", unverified: "ยังไม่ได้รับการตรวจสอบ" };
const TYPE_LABEL = { halal: "ฮาลาล", healthy: "เพื่อสุขภาพ", veg: "มังสวิรัติ", cafe: "คาเฟ่" };
const CATEGORY_FALLBACK_IMG = {
  main: [
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
  ],
  "rice-noodle": [
    "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
  ],
  salad: [
    "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1552611052-33e04de081de?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=800&auto=format&fit=crop",
  ],
  soup: [
    "https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1547496502-affa22d38842?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
  ],
  snack: [
    "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1511690656952-34342bb7c2f2?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517673400267-0251440c45dc?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1490474418585-ba9bad8fd0ea?q=80&w=800&auto=format&fit=crop",
  ],
  drink: [
    "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1553530666-ba11a7da3888?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1613478223719-2ab802602423?q=80&w=800&auto=format&fit=crop",
  ],
};

function foodFallbackImg(f) {
  const arr = CATEGORY_FALLBACK_IMG[f.category] || [];
  return arr.length ? arr[(f.id || 0) % arr.length] : "";
}
const ROLE_LABEL = { user: "ผู้ใช้ทั่วไป", admin: "ผู้ดูแลระบบหลัก", food_admin: "ผู้ดูแลข้อมูลอาหาร", halal_officer: "เจ้าหน้าที่ตรวจสอบฮาลาล" };
const ADMIN_ROLES = ["admin", "food_admin", "halal_officer"];
const MONTHS_TH = ["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"];
const SHORT_MONTHS_TH = ["ม.ค.","ก.พ.","มี.ค.","เม.ย.","พ.ค.","มิ.ย.","ก.ค.","ส.ค.","ก.ย.","ต.ค.","พ.ย.","ธ.ค."];
const DAY_MON_FIRST = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์", "อาทิตย์"];
const DAY_SUN_FIRST = ["อาทิตย์", "จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์", "เสาร์"];

let TOKEN = localStorage.getItem("hmf_token") || "";
let ME = null;
let HPROFILE = null;
let FOODS = [];
let FAV_IDS = new Set();
let MEDS = [];
let MREM = [];
let PLAN = [];
let notifLog = [];
const firedKeys = new Set();
let provincePref = localStorage.getItem("hmf_province") || "";
let weekOffset = 0;
let adminTab = "overview";
let loginNext = "#/";
let homeDishFilter = "popular";
let catState = { cat: "main", search: "", sort: "default" };
let rstState = { search: "", province: "", district: "", subdistrict: "", type: "", halal: "" };
let REST_LOCATIONS = [];
let healthyState = { search: "", filter: "all" };
let srchState = { q: "", scope: "all", healthy: false, veg: false, exclude: [] };
let nutState = { search: "", sort: "default" };
let favState = { search: "" };
let halalState = { search: "", status: "" };
let ownerTypes = new Set();
let PICKER = null;
let pickerState = { cat: "all", search: "" };
let medEditing = null;
let HP_ALLERGY_SEL = new Set();
let HP_DISEASE_SEL = new Set();
let SF_EXCLUDE = new Set();

function byId(id) {
  return document.getElementById(id);
}

function esc(s) {
  return String(s === null || s === undefined ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

async function api(path, opts = {}) {
  const headers = { "Content-Type": "application/json" };
  if (TOKEN) headers.Authorization = "Bearer " + TOKEN;
  const res = await fetch(path, { method: opts.method || "GET", headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }
  if (!res.ok) {
    if (res.status === 401 && TOKEN) setToken("");
    throw new Error((data && data.error) || "เชื่อมต่อเซิร์ฟเวอร์ไม่สำเร็จ (" + res.status + ")");
  }
  return data;
}

function setToken(t) {
  TOKEN = t;
  if (t) localStorage.setItem("hmf_token", t);
  else localStorage.removeItem("hmf_token");
  const btn = byId("nav-user");
  if (btn) {
    if (t && ME) {
      btn.textContent = ME.display_name;
      btn.href = "#/profile";
    } else {
      btn.textContent = "เข้าสู่ระบบ";
      btn.href = "#/login";
    }
  }
}

function stateBox(kind, msg, retryFn) {
  const box = document.createElement("div");
  box.className = "state-box " + kind;
  if (kind === "loading") {
    box.innerHTML = '<div class="spinner"></div><p>กำลังโหลดข้อมูล...</p>';
    return box;
  }
  if (kind === "empty") {
    box.innerHTML =
      '<svg viewBox="0 0 24 24" class="state-icon"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/></svg><p></p>';
    box.querySelector("p").textContent = msg || "ยังไม่มีข้อมูล";
    return box;
  }
  box.innerHTML =
    '<svg viewBox="0 0 24 24" class="state-icon"><path d="M12 3 22 20H2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 10v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="17" r="1" fill="currentColor"/></svg><h4>เกิดข้อผิดพลาด</h4><p class="err-msg"></p><button class="retry-btn" type="button">ลองโหลดอีกครั้ง</button>';
  box.querySelector(".err-msg").textContent = msg || "โหมดข้อมูลไม่สำเร็จ กรุณาลองอีกครั้ง";
  if (retryFn) box.querySelector(".retry-btn").addEventListener("click", retryFn);
  return box;
}

async function withLoader(el, fetchFn, renderFn) {
  el.innerHTML = "";
  el.append(stateBox("loading"));
  try {
    const data = await fetchFn();
    el.innerHTML = "";
    renderFn(el, data);
  } catch (e) {
    el.innerHTML = "";
    el.append(stateBox("error", e.message, () => withLoader(el, fetchFn, renderFn)));
  }
}

function ifEmpty(el, list, msg) {
  if (!list || (Array.isArray(list) && !list.length)) {
    el.append(stateBox("empty", msg));
    return true;
  }
  return false;
}

let toastTimer = null;
function showToast(msg) {
  const t = byId("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
}

function debounce(fn, ms) {
  let timer = null;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

function dateKey(d) {
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}

function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function weekStart(offset) {
  const now = new Date();
  const day = (now.getDay() + 6) % 7;
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() - day + offset * 7);
}

function thaiDate(d) {
  return d.getDate() + " " + MONTHS_TH[d.getMonth()] + " " + (d.getFullYear() + 543);
}

function shortThaiDay(d) {
  return DAY_MON_FIRST[(d.getDay() + 6) % 7] + " " + d.getDate() + " " + SHORT_MONTHS_TH[d.getMonth()];
}

function hhmmNow() {
  const n = new Date();
  return String(n.getHours()).padStart(2, "0") + ":" + String(n.getMinutes()).padStart(2, "0");
}

function catName(id) {
  const c = CATEGORIES.find((x) => x.id === id);
  return c ? c.name : id;
}

function intersectAllergens(f) {
  if (!HPROFILE || !Array.isArray(HPROFILE.allergies) || !f.allergens) return [];
  return f.allergens.filter((a) => HPROFILE.allergies.includes(a));
}

function halalBadge(status) {
  return '<span class="badge halal-' + (status || "unverified") + '">' + (HALAL_LABEL[status] || "ยังไม่ได้รับการตรวจสอบ") + "</span>";
}

function typeBadge(t) {
  return '<span class="badge type-badge">' + (TYPE_LABEL[t] || t) + "</span>";
}

function foodCardHTML(f, opts) {
  opts = opts || {};
  const fav = FAV_IDS.has(f.id);
  const warn = intersectAllergens(f);
  const reasons = opts.reasons && opts.reasons.length ? '<div class="reason-row">' + opts.reasons.map((r) => '<span class="reason-chip">' + esc(r) + "</span>").join("") + "</div>" : "";
  const fb = foodFallbackImg(f);
  const onerr = fb ? "if(!this.dataset.fb){this.dataset.fb='1';this.src='" + fb + "';}else{this.style.display='none'}" : "this.style.display='none'";
  const favCls = "fav-btn" + (opts.showImage ? "" : " fav-inline") + (fav ? " active" : "");
  const favBtn = '<button class="' + favCls + '" type="button" data-fav="' + f.id + '" aria-label="เพิ่มหรือลบในเมนูโปรด">♥</button>';
  const imgHtml = opts.showImage
    ? '<div class="card-img-wrap"><img src="' + esc(f.img) + '" alt="' + esc(f.name) + '" loading="lazy" onerror="' + onerr + '">' + favBtn + (f.is_demo ? '<span class="demo-tag">ข้อมูลสาธิต</span>' : "") + "</div>"
    : "";
  const titleHtml = opts.showImage
    ? "<h3>" + esc(f.name) + "</h3>"
    : '<div class="card-head">' + favBtn + "<h3>" + esc(f.name) + "</h3></div>";
  const demoHtml = !opts.showImage && f.is_demo ? '<span class="demo-tag card-demo">ข้อมูลสาธิต</span>' : "";
  return (
    '<article class="food-card">' + imgHtml + '<div class="card-body">' + titleHtml +
    '<p class="card-en">' + esc(f.name_en) + "</p>" + demoHtml +
    '<p class="card-meta">' +
    f.cal + " kcal • น้ำตาล " + f.sugar + " ก. • ไขมัน " + f.fat + " ก. • โปรตีน " + f.protein + " ก. • ฿" + f.cost +
    "</p>" +
    (warn.length ? '<p class="allergen-warn">⚠ มีสารก่อภูมิแพ้ที่คุณแพ้: ' + esc(warn.join(", ")) + "</p>" : "") +
    reasons +
    '<button class="recipe-btn" type="button" data-recipe="' + f.id + '">ดูวัตถุดิบและโภชนาการ</button>' +
    "</div></article>"
  );
}

function renderFoodGrid(el, list, emptyMsg, opts) {
  if (ifEmpty(el, list, emptyMsg || "ไม่พบเมนูที่ตรงกับการค้นหา")) return;
  const grid = document.createElement("div");
  grid.className = "card-grid";
  grid.innerHTML = list.map((f) => foodCardHTML(f, opts)).join("");
  el.append(grid);
}

function restCardHTML(r) {
  const badges = r.types.map(typeBadge).join(" ") + halalBadge(r.halal_status);
  return (
    '<article class="rest-card"><div class="rest-head"><h3>' +
    esc(r.name) +
    '</h3><span class="rating">★ ' + (r.avg_rating || "-") + ' <small>(' + r.review_count + ' รีวิว)</small></span></div><div class="badge-row">' +
    badges +
    '</div><p class="rest-meta">📍 ' +
    esc(r.province) + (r.district ? " • อ." + esc(r.district) : "") + (r.subdistrict ? " • ต." + esc(r.subdistrict) : "") +
    (typeof r.distance === "number" ? ' • <b>ห่าง ' + r.distance + " กม.</b>" : "") +
    '</p><p class="rest-meta">🕐 ' +
    esc(r.hours || "-") +
    ' • โทร. <a href="tel:' + esc(r.phone) + '">' + esc(r.phone || "-") + "</a></p>" +
    (r.about ? '<p class="rest-desc">' + esc(r.about) + "</p>" : "") +
    (r.is_demo ? '<span class="demo-tag">ข้อมูลสาธิต</span>' : "") +
    (r.approved ? '<a class="recipe-btn" href="#/restaurants/' + r.id + '">ดูรายละเอียด รีวิว และแผนที่</a>' : '<p class="note">รอการอนุมัติจากผู้ดูแลระบบ</p>') +
    "</article>"
  );
}

function renderRestGrid(el, list, msg) {
  if (ifEmpty(el, list, msg || "ไม่พบร้านอาหารที่ตรงกับการค้นหา")) return;
  const grid = document.createElement("div");
  grid.className = "rest-grid";
  grid.innerHTML = list.map(restCardHTML).join("");
  el.append(grid);
}

function catCardHTML(c) {
  return (
    '<a class="cat-card" href="#/categories/' + c.id + '"><span class="cat-icon">' +
    '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/></svg>' +
    "</span><h3>" + esc(c.name) + '</h3><p class="cat-desc">' + esc(c.desc) + "</p></a>"
  );
}

function statBox(num, label) {
  return '<div class="stat-box"><span>' + num + "</span><p>" + esc(label) + "</p></div>";
}

function loginRequiredHTML() {
  return '<div class="state-box empty"><h4>ต้องเข้าสู่ระบบก่อนใช้หน้านี้</h4><p>ระบบจะบันทึกข้อมูลของคุณลงฐานข้อมูลจริง จึงต้องมีบัญชีผู้ใช้</p><a href="#/login" class="btn-primary">ไปหน้าเข้าสู่ระบบ / สมัครสมาชิก</a></div>';
}

function buildFoodQuery(params) {
  const q = {};
  if (params.search) q.search = params.search;
  if (params.category) q.category = params.category;
  if (params.sort && params.sort !== "default") q.sort = params.sort;
  if (params.max_cal) q.max_cal = params.max_cal;
  if (params.min_cost) q.min_cost = params.min_cost;
  if (params.max_cost) q.max_cost = params.max_cost;
  if (params.healthy) q.healthy = 1;
  if (params.veg) q.veg = 1;
  if (params.exclude && params.exclude.length) q.exclude_allergens = params.exclude.join(",");
  return "/api/foods?" + new URLSearchParams(q).toString();
}

function buildRestQuery(params) {
  const q = {};
  if (params.search) q.search = params.search;
  if (params.province) q.province = params.province;
  if (params.district) q.district = params.district;
  if (params.subdistrict) q.subdistrict = params.subdistrict;
  if (params.type) q.type = params.type;
  if (params.halal) q.halal = params.halal;
  if (params.lat) q.lat = params.lat;
  if (params.lng) q.lng = params.lng;
  return "/api/restaurants?" + new URLSearchParams(q).toString();
}

const PAGES = {
  home: null,
  categories: null,
  category: null,
  restaurants: null,
  restaurant: null,
  healthy: null,
  search: null,
  planner: null,
  medicine: null,
  mealreminders: null,
  halal: null,
  scan: null,
  nutrition: null,
  health: null,
  favorites: null,
  notifications: null,
  profile: null,
  settings: null,
  admin: null,
  login: null,
  notfound: null,
};

function showPage(key) {
  Object.values(PAGES).forEach((p) => {
    if (p) p.hidden = true;
  });
  PAGES[key].hidden = false;
}

const routes = [
  { parts: [], nav: "home", title: "หน้าหลัก", run: renderHome },
  { parts: ["categories"], nav: "categories", title: "หมวดหมู่อาหาร", run: renderCategories },
  { parts: ["categories", ":cat"], nav: "categories", title: "หมวดหมู่อาหาร", run: renderCategory },
  { parts: ["restaurants"], nav: "restaurants", title: "ร้านอาหารฮาลาล", run: renderRestaurants },
  { parts: ["restaurants", ":id"], nav: "restaurants", title: "ร้านอาหารฮาลาล", run: renderRestaurant },
  { parts: ["healthy"], nav: "healthy", title: "อาหารเพื่อสุขภาพ", run: renderHealthy },
  { parts: ["search"], nav: "search", title: "ระบบค้นหาอาหาร", run: renderSearch },
  { parts: ["planner"], nav: "planner", title: "ระบบวางแผนมื้ออาหาร", run: renderPlanner },
  { parts: ["medicine"], nav: "medicine", title: "ระบบแจ้งเตือนการรับประทานยา", run: renderMedicine },
  { parts: ["meal-reminders"], nav: "mealreminders", title: "ระบบแจ้งเตือนมื้ออาหาร", run: renderMealReminders },
  { parts: ["halal"], nav: "halal", title: "ระบบตรวจสอบฮาลาล", run: renderHalal },
  { parts: ["scan"], nav: "scan", title: "ระบบสแกนอาหาร", run: renderScan },
  { parts: ["nutrition"], nav: "nutrition", title: "ข้อมูลโภชนาการ", run: renderNutrition },
  { parts: ["health"], nav: "health", title: "โปรไฟล์สุขภาพ", run: renderHealth },
  { parts: ["favorites"], nav: "favorites", title: "รายการโปรด", run: renderFavorites },
  { parts: ["notifications"], nav: "notifications", title: "การแจ้งเตือน", run: renderNotifications },
  { parts: ["profile"], nav: "profile", title: "โปรไฟล์ผู้ใช้งาน", run: renderProfile },
  { parts: ["settings"], nav: "settings", title: "การตั้งค่า", run: renderSettings },
  { parts: ["admin"], nav: "settings", title: "แดชบอร์ดผู้ดูแลระบบ", run: renderAdmin },
  { parts: ["login"], nav: "login", title: "เข้าสู่ระบบ", run: renderLogin },
];

function parseHash() {
  const raw = location.hash.replace(/^#\/?/, "");
  const [path, qs] = raw.split("?");
  const parts = path ? path.split("/") : [];
  return { parts: parts, query: new URLSearchParams(qs || "") };
}

function matchRoute(parts) {
  return routes.find((r) => r.parts.length === parts.length && r.parts.every((p, i) => p.startsWith(":") || p === parts[i]));
}

function syncNav(nav) {
  document.querySelectorAll(".drawer-menu a, .nav-links a").forEach((a) => {
    a.classList.toggle("active", !!nav && a.dataset.nav === nav);
  });
}

async function handleRoute() {
  closeDrawer();
  const { parts, query } = parseHash();
  const route = matchRoute(parts);
  Object.values(PAGES).forEach((p) => {
    if (p) p.hidden = true;
  });
  if (!route) {
    PAGES.notfound.hidden = false;
    document.title = "ไม่พบหน้า • HALAL MEAL FOOD";
    syncNav(null);
    return;
  }
  document.title = route.title + " • HALAL MEAL FOOD";
  syncNav(route.nav);
  window.scrollTo(0, 0);
  try {
    await route.run(parts, query);
  } catch (e) {
    console.error(e);
    const el = PAGES.notfound;
    el.hidden = false;
    el.querySelector("h1").textContent = "เกิดข้อผิดพลาดในการเปิดหน้านี้";
  }
}

function openDrawer() {
  document.body.classList.add("drawer-open");
  byId("drawer-overlay").hidden = false;
}

function closeDrawer() {
  document.body.classList.remove("drawer-open");
  byId("drawer-overlay").hidden = true;
}

function goBack() {
  if (window.history.length > 1) window.history.back();
  else location.hash = "#/";
}

function ensureFoods() {
  if (FOODS.length) return Promise.resolve(FOODS);
  return api("/api/foods").then((list) => {
    FOODS = list;
    return list;
  });
}
function renderHome() {
  showPage("home");
  withLoader(byId("home-cat-body"), () => ensureFoods(), (el, foods) => renderCatCards(el, foods, ""));
  loadHomeDishes();
}

function renderCatCards(el, foods, text) {
  el.innerHTML = "";
  const t = (text || "").trim().toLowerCase();
  const cats = CATEGORIES.filter((c) => !t || c.name.toLowerCase().includes(t) || c.desc.toLowerCase().includes(t));
  if (ifEmpty(el, cats, "ไม่พบหมวดหมู่ที่ตรงกับการค้นหา")) return;
  const grid = document.createElement("div");
  grid.className = "cat-grid";
  grid.innerHTML = cats.map((c) => catCardHTML(c)).join("");
  el.append(grid);
}

function loadHomeDishes() {
  const el = byId("home-dish-body");
  const fetchFn = () => ensureFoods();
  withLoader(el, fetchFn, (el2, foods) => {
    let list = foods;
    if (homeDishFilter === "popular") list = foods.slice(0, 6);
    else if (homeDishFilter === "healthy") list = foods.filter((f) => f.healthy).slice(0, 6);
    else list = foods.slice(0, 9);
    el2.innerHTML = "";
    if (homeDishFilter === "all") {
      const note = document.createElement("p");
      note.className = "count-note";
      note.textContent = "ใช้ระบบค้นหาเพื่อดูเมนูทั้งหมด";
      el2.append(note);
    }
    renderFoodGrid(el2, list, "ไม่พบเมนู", { showImage: true });
  });
}

function renderCategories() {
  showPage("categories");
  const reload = debounce(() => renderCatCards(byId("cat-body"), FOODS, byId("cat-search").value), 200);
  byId("cat-search").oninput = () => {
    if (FOODS.length) reload();
  };
  withLoader(byId("cat-body"), () => ensureFoods(), (el, foods) => renderCatCards(el, foods, byId("cat-search").value));
}

function renderCategory(parts) {
  const cat = CATEGORIES.find((c) => c.id === parts[1]);
  if (!cat) {
    PAGES.notfound.hidden = false;
    return;
  }
  showPage("category");
  catState = { cat: cat.id, search: "", sort: "default" };
  byId("category-title").textContent = cat.name;
  byId("category-sub").textContent = cat.desc;
  byId("dish-search").value = "";
  byId("dish-sort").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.sort === "default"));
  reloadCategoryDishes();
}

function reloadCategoryDishes() {
  const el = byId("cat-dish-body");
  withLoader(
    el,
    () => api(buildFoodQuery({ category: catState.cat, search: catState.search, sort: catState.sort })),
    (el2, list) => {
      el2.innerHTML = "";
      renderFoodGrid(el2, list, "ไม่พบเมนูที่ตรงกับการค้นหาในหมวดนี้");
    }
  );
}

async function loadRestLocations() {
  try {
    REST_LOCATIONS = await api("/api/restaurants/locations");
  } catch (err) {
    REST_LOCATIONS = REST_LOCATIONS || [];
  }
}

function populateAreaOptions() {
  const rows = REST_LOCATIONS || [];
  const province = byId("rest-province").value;
  const inProvince = rows.filter((r) => !province || r.province === province);
  const districts = [...new Set(inProvince.map((r) => r.district).filter(Boolean))].sort((a, b) => a.localeCompare(b, "th"));
  const dSel = byId("rest-district");
  dSel.innerHTML = '<option value="">ทุกอำเภอ</option>' + districts.map((d) => '<option value="' + esc(d) + '">' + esc(d) + "</option>").join("");
  if (!districts.includes(rstState.district)) rstState.district = "";
  dSel.value = rstState.district;

  const subdistricts = [...new Set(inProvince.filter((r) => !rstState.district || r.district === rstState.district).map((r) => r.subdistrict).filter(Boolean))].sort((a, b) => a.localeCompare(b, "th"));
  const sSel = byId("rest-subdistrict");
  sSel.innerHTML = '<option value="">ทุกตำบล</option>' + subdistricts.map((s) => '<option value="' + esc(s) + '">' + esc(s) + "</option>").join("");
  if (!subdistricts.includes(rstState.subdistrict)) rstState.subdistrict = "";
  sSel.value = rstState.subdistrict;
}

async function renderRestaurants() {
  showPage("restaurants");
  rstState = { search: "", province: provincePref, district: "", subdistrict: "", type: "", halal: "" };
  byId("rest-search").value = "";
  byId("rest-province").value = provincePref;
  byId("rest-type").value = "";
  byId("rest-halal").value = "";
  byId("rest-count").textContent = "";
  await loadRestLocations();
  populateAreaOptions();
  reloadRestaurants();
}

function reloadRestaurants(coords) {
  const el = byId("rest-body");
  const params = { search: rstState.search, province: rstState.province, district: rstState.district, subdistrict: rstState.subdistrict, type: rstState.type, halal: rstState.halal };
  if (coords) {
    params.lat = coords.lat;
    params.lng = coords.lng;
  }
  withLoader(
    el,
    () => api(buildRestQuery(params)),
    (el2, list) => {
      el2.innerHTML = "";
      byId("rest-count").textContent = "พบ " + list.length + " ร้าน" + (coords ? " (เรียงตามระยะทางจากตำแหน่งของคุณ)" : "");
      renderRestGrid(el2, list, "ไม่พบร้านอาหารที่ตรงกับการค้นหา ลองเปลี่ยนตัวกรอง");
    }
  );
}

function renderRestaurant(parts) {
  const id = parts[1];
  showPage("restaurant");
  byId("rd-title").textContent = "ร้านอาหาร";
  reloadRestaurant(id);
}

function openStatusText(hours) {
  const m = String(hours || "").match(/(\d{1,2}):(\d{2})\s*[-–]\s*(\d{1,2}):(\d{2})/);
  if (!m) return "";
  const now = new Date();
  const cur = now.getHours() * 60 + now.getMinutes();
  const start = Number(m[1]) * 60 + Number(m[2]);
  const end = Number(m[3]) * 60 + Number(m[4]);
  const open = end >= start ? cur >= start && cur < end : cur >= start || cur < end;
  return open ? "เปิดอยู่ตอนนี้" : "ปิดอยู่ตอนนี้";
}

function reloadRestaurant(id) {
  withLoader(
    byId("rd-body"),
    () => api("/api/restaurants/" + id),
    (el, data) => {
      const r = data.restaurant;
      const halal = data.halal;
      const menu = data.menu || [];
      byId("rd-title").textContent = r.name;
      el.innerHTML = "";
      const hasCoords = typeof r.lat === "number" && typeof r.lng === "number";
      const mapQuery = hasCoords ? r.lat + "," + r.lng : encodeURIComponent(r.name + " " + r.province + (r.district ? " " + r.district : ""));
      const openText = openStatusText(r.hours);
      const card = document.createElement("div");
      card.className = "rd-card";
      card.innerHTML =
        '<div class="badge-row">' + r.types.map(typeBadge).join("") + halalBadge(r.halal_status) + (r.is_demo ? '<span class="demo-tag">ข้อมูลสาธิต</span>' : "") + "</div>" +
        '<p class="rest-meta">📍 ' + esc(r.province) + (r.district ? " • อ." + esc(r.district) : "") + (r.subdistrict ? " • ต." + esc(r.subdistrict) : "") + "</p>" +
        '<p class="rest-meta">🕐 เปิด ' + esc(r.hours || "-") + (openText ? " • " + openText : "") + ' • โทร. <a href="tel:' + esc(r.phone) + '">' + esc(r.phone || "-") + "</a> • ★ " + (r.avg_rating || "-") + " (" + r.review_count + " รีวิว)</p>" +
        (r.about ? '<p class="rest-desc">' + esc(r.about) + "</p>" : "") +
        '<div class="rd-halal"><h3>ข้อมูลการรับรองฮาลาล</h3>' +
        '<p class="rest-meta">สถานะ: ' + (HALAL_LABEL[halal.status] || HALAL_LABEL.unverified) + "</p>" +
        (halal.issuer ? '<p class="rest-meta">หน่วยงานผู้ออก: ' + esc(halal.issuer) + "</p>" : "") +
        (halal.cert_no ? '<p class="rest-meta">หมายเลขใบรับรอง: ' + esc(halal.cert_no) + "</p>" : "") +
        (halal.valid_from || halal.valid_until ? '<p class="rest-meta">มีผลตั้งแต่ ' + esc(halal.valid_from || "-") + ' ถึง ' + esc(halal.valid_until || "-") + "</p>" : "") +
        (halal.verified_at ? '<p class="rest-meta">ตรวจสอบล่าสุด: ' + esc(halal.verified_at) + " โดย " + esc(halal.verified_by || "-") + "</p>" : "") +
        (halal.evidence ? '<p class="rest-meta">หลักฐานอ้างอิง: ' + esc(halal.evidence) + "</p>" : "") +
        (halal.status === "unverified" ? '<p class="note warn">ร้านนี้ยังไม่ผ่านการตรวจสอบฮาลาลจากหน่วยงานที่เกี่ยวข้อง โปรดใช้วิจารณญาณก่อนรับประทาน</p>' : "") +
        "</div>" +
        '<div class="rd-map"><iframe src="https://maps.google.com/maps?q=' + mapQuery + '&z=15&output=embed" loading="lazy" title="แผนที่ร้าน"></iframe></div>' +
        '<div class="btn-row">' +
        '<a class="btn-primary" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=' + mapQuery + '">🧭 นำทางไปร้าน</a>' +
        (r.phone ? '<a class="btn-ghost" href="tel:' + esc(r.phone) + '">📞 โทรติดต่อร้าน</a>' : "") +
        "</div>";
      el.append(card);

      const menuSec = document.createElement("div");
      menuSec.className = "rd-card rd-menu";
      if (menu.length) {
        menuSec.innerHTML =
          "<h3>เมนูอาหารและราคา</h3>" +
          '<ul class="menu-list">' +
          menu.map((m) => "<li><span>" + esc(m.name) + (m.note ? "<small>" + esc(m.note) + "</small>" : "") + "</span><b>" + Number(m.price) + " บาท</b></li>").join("") +
          "</ul>" +
          (r.is_demo ? '<p class="note">รายการเมนูและราคาเป็นข้อมูลสาธิตสำหรับทดสอบระบบ</p>' : "");
      } else {
        menuSec.innerHTML = "<h3>เมนูอาหารและราคา</h3><p class=\"note\">ร้านนี้ยังไม่ได้แจ้งเมนูอาหารไว้ในระบบ</p>";
      }
      el.append(menuSec);

      const revSec = document.createElement("div");
      revSec.className = "rd-reviews";
      let revHtml = "<h3>รีวิวและคะแนน (" + data.reviews.length + ")</h3>";
      if (data.reviews.length) {
        revHtml += '<ul class="review-list">' + data.reviews.map((rv) => "<li><b>" + esc(rv.display_name || "ผู้ใช้") + "</b> • " + "★".repeat(rv.rating) + "<p>" + esc(rv.comment || "(ไม่มีข้อความ)") + "</p></li>").join("") + "</ul>";
      } else {
        revHtml += '<p class="note">ยังไม่มีรีวิว เป็นคนแรกที่รีวิวร้านนี้ได้</p>';
      }
      if (ME) {
        revHtml +=
          '<form id="rev-form" class="review-form"><label><span>คะแนน</span><select id="rev-rating"><option value="5">★★★★★ 5</option><option value="4">★★★★ 4</option><option value="3">★★★ 3</option><option value="2">★★ 2</option><option value="1">★ 1</option></select></label>' +
          '<label><span>ความคิดเห็น</span><textarea id="rev-comment" rows="2" placeholder="เล่าประสบการณ์ของคุณกับร้านนี้"></textarea></label>' +
          '<button type="submit" class="save-btn">ส่งรีวิว</button></form>' +
          '<details class="details-card"><summary>พบข้อมูลร้านนี้ผิดพลาด? แจ้งปัญหาให้ผู้ดูแล</summary>' +
          '<textarea id="report-msg" rows="2" placeholder="อธิบายปัญหา เช่น ข้อมูลฮาลาลไม่ถูกต้อง เบอร์โทรผิด"></textarea>' +
          '<button type="button" class="ghost-btn" data-send-report="' + r.id + '">ส่งรายงานปัญหา</button></details>';
      } else {
        revHtml += '<p class="note"><a href="#/login">เข้าสู่ระบบ</a> เพื่อเขียนรีวิวและแจ้งปัญหาข้อมูลร้านนี้</p>';
      }
      revSec.innerHTML = revHtml;
      el.append(revSec);
      const revForm = byId("rev-form");
      if (revForm) {
        revForm.addEventListener("submit", async (e) => {
          e.preventDefault();
          try {
            await api("/api/restaurants/" + id + "/reviews", { method: "POST", body: { rating: Number(byId("rev-rating").value), comment: byId("rev-comment").value } });
            showToast("ส่งรีวิวเรียบร้อย ขอบคุณค่ะ");
            reloadRestaurant(id);
          } catch (err) {
            showToast(err.message);
          }
        });
      }
      const sendBtn = el.querySelector("[data-send-report]");
      if (sendBtn) {
        sendBtn.addEventListener("click", async () => {
          const msg = byId("report-msg").value.trim();
          if (!msg) {
            showToast("กรุณาอธิบายปัญหาก่อนส่ง");
            return;
          }
          try {
            await api("/api/reports", { method: "POST", body: { target_type: "restaurant", target_id: Number(id), message: msg } });
            showToast("ส่งรายงานปัญหาเรียบร้อย ผู้ดูแลจะตรวจสอบต่อไป");
            byId("report-msg").value = "";
          } catch (err) {
            showToast(err.message);
          }
        });
      }
    }
  );
}

function renderHealthy() {
  showPage("healthy");
  healthyState = { search: "", filter: "all" };
  byId("healthy-search").value = "";
  byId("healthy-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.filter === "all"));
  reloadHealthy();
}

function reloadHealthy() {
  const el = byId("healthy-body");
  withLoader(
    el,
    () => api(buildFoodQuery({ healthy: 1, search: healthyState.search })),
    (el2, list) => {
      let filtered = list;
      if (healthyState.filter === "lowcal") filtered = list.filter((f) => f.cal <= 300);
      if (healthyState.filter === "lowsugar") filtered = list.filter((f) => f.sugar <= 8);
      if (healthyState.filter === "veg") filtered = list.filter((f) => f.veg);
      el2.innerHTML = "";
      renderFoodGrid(el2, filtered, "ไม่พบเมนูเพื่อสุขภาพที่ตรงกับเงื่อนไข");
    }
  );
}

function readSearchFilters() {
  return {
    q: byId("search-q").value.trim(),
    category: byId("sf-category").value,
    min_cost: byId("sf-mincost").value,
    max_cost: byId("sf-maxcost").value,
    max_cal: byId("sf-maxcal").value,
    healthy: srchState.healthy,
    veg: srchState.veg,
    exclude: srchState.exclude.length ? srchState.exclude : [],
    r_province: byId("sr-province").value,
    r_halal: byId("sr-halal").value,
    r_type: byId("sr-type").value,
  };
}

function doSearch() {
  const f = readSearchFilters();
  const foodsQ = api(buildFoodQuery({ search: f.q, category: f.category, min_cost: f.min_cost, max_cost: f.max_cost, max_cal: f.max_cal, healthy: f.healthy, veg: f.veg, exclude: f.exclude }));
  const restsQ = api(buildRestQuery({ search: f.q, province: f.r_province, halal: f.r_halal, type: f.r_type }));
  return Promise.all([foodsQ, restsQ]).then((r) => ({ dishes: r[0], rests: r[1], filters: f }));
}

function foodReasons(f, ctx) {
  const out = [];
  const q = (ctx.q || "").toLowerCase();
  if (q && (f.name.toLowerCase().includes(q) || f.name_en.toLowerCase().includes(q))) out.push("ชื่อตรงคำค้น");
  if (ctx.category) out.push("อยู่หมวด" + catName(ctx.category));
  if (ctx.max_cal && f.cal <= Number(ctx.max_cal)) out.push("แคลอรี่ " + f.cal + " ≤ " + ctx.max_cal);
  if (ctx.max_cost && f.cost <= Number(ctx.max_cost)) out.push("ราคา ฿" + f.cost + " ≤ ฿" + ctx.max_cost);
  if (ctx.min_cost && f.cost >= Number(ctx.min_cost)) out.push("ราคา ฿" + f.cost + " ≥ ฿" + ctx.min_cost);
  if (ctx.healthy && f.healthy) out.push("เมนูเพื่อสุขภาพ");
  if (ctx.veg && f.veg) out.push("มังสวิรัติ");
  ctx.exclude.forEach((tag) => {
    if (!f.allergens.includes(tag)) out.push("ไม่มี " + tag);
  });
  return out.slice(0, 4);
}

function renderSearch(parts, query) {
  showPage("search");
  const q = query.get("q") || "";
  byId("search-q").value = q;
  srchState = { q: q, scope: "all", healthy: false, veg: false, exclude: [] };
  byId("scope-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.scope === "all"));
  byId("sf-flags").querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  byId("sf-allergens").querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
  if (HPROFILE && HPROFILE.allergies && HPROFILE.allergies.length) {
    byId("sf-allergens").querySelectorAll(".chip").forEach((c) => {
      if (HPROFILE.allergies.includes(c.dataset.allergen)) {
        c.classList.add("active");
        srchState.exclude.push(c.dataset.allergen);
      }
    });
  }
  byId("sf-category").value = "";
  byId("sf-mincost").value = "";
  byId("sf-maxcost").value = "";
  byId("sf-maxcal").value = "";
  byId("sr-province").value = provincePref;
  byId("sr-halal").value = "";
  byId("sr-type").value = "";
  reloadSearch();
}

function reloadSearch() {
  const el = byId("search-body");
  withLoader(
    el,
    () => doSearch(),
    (el2, data) => {
      const ctx = data.filters;
      const showDish = srchState.scope === "all" || srchState.scope === "dish";
      const showRest = srchState.scope === "all" || srchState.scope === "restaurant";
      el2.innerHTML = "";
      const activeFilters = [];
      if (ctx.q) activeFilters.push('คำค้น "' + esc(ctx.q) + '"');
      if (ctx.category) activeFilters.push("หมวด" + catName(ctx.category));
      if (ctx.max_cal) activeFilters.push("แคลอรี่ ≤ " + ctx.max_cal);
      if (ctx.min_cost || ctx.max_cost) activeFilters.push("ราคา " + (ctx.min_cost || 0) + "-" + (ctx.max_cost || "∞") + " บาท");
      if (ctx.healthy) activeFilters.push("เพื่อสุขภาพ");
      if (ctx.veg) activeFilters.push("มังสวิรัติ");
      if (ctx.exclude.length) activeFilters.push("ไม่รวมสารก่อภูมิแพ้: " + ctx.exclude.join(", "));
      if (ctx.r_province) activeFilters.push("จังหวัด" + ctx.r_province);
      if (ctx.r_halal) activeFilters.push("สถานะฮาลาล: " + HALAL_LABEL[ctx.r_halal]);
      if (ctx.r_type) activeFilters.push("ประเภทร้าน: " + TYPE_LABEL[ctx.r_type]);
      const note = document.createElement("p");
      note.className = "count-note";
      note.innerHTML = activeFilters.length ? "เงื่อนไขที่ใช้: " + activeFilters.map((s) => "<b>" + s + "</b>").join(" • ") : "ยังไม่ได้เลือกตัวกรองเพิ่มเติม ผลลัพธ์แสดงทุกรายการที่ตรงคำค้น";
      el2.append(note);
      if (showDish) {
        const sec = document.createElement("div");
        sec.className = "search-sec";
        const list = data.dishes;
        sec.innerHTML = "<h3>เมนูอาหาร</h3>";
        el2.append(sec);
        renderFoodGrid(sec, list, "ไม่พบเมนูอาหารที่ตรงเงื่อนไข");
        if (list.length) {
          const grid = sec.querySelector(".card-grid");
          if (grid) {
            const cards = grid.querySelectorAll(".food-card");
            cards.forEach((cardEl, i) => {
              const reasons = foodReasons(list[i], ctx);
              if (reasons.length) {
                const row = document.createElement("div");
                row.className = "reason-row";
                row.innerHTML = reasons.map((r) => '<span class="reason-chip">✔ ' + esc(r) + "</span>").join("");
                cardEl.querySelector(".card-body").append(row);
              }
            });
          }
        }
      }
      if (showRest) {
        const sec = document.createElement("div");
        sec.className = "search-sec";
        const list = data.rests;
        sec.innerHTML = "<h3>ร้านอาหาร (" + list.length + " ร้าน)</h3>";
        el2.append(sec);
        renderRestGrid(sec, list, "ไม่พบร้านอาหารที่ตรงเงื่อนไข");
      }
    }
  );
}

function renderNutrition() {
  showPage("nutrition");
  nutState = { search: "", sort: "default" };
  byId("nut-search").value = "";
  byId("nut-sort").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.sort === "default"));
  reloadNutrition();
}

function reloadNutrition() {
  const el = byId("nut-body");
  withLoader(el, () => ensureFoods(), (el2, foods) => renderNutTable(el2, foods, nutState.search, nutState.sort));
}

function renderNutTable(el, foods, text, sort) {
  let list = foods.slice();
  const t = (text || "").trim().toLowerCase();
  if (t) list = list.filter((f) => f.name.toLowerCase().includes(t) || f.name_en.toLowerCase().includes(t) || f.ingredients.some((i) => i.toLowerCase().includes(t)));
  if (sort === "cal") list.sort((a, b) => a.cal - b.cal);
  if (sort === "cal_desc") list.sort((a, b) => b.cal - a.cal);
  if (sort === "protein") list.sort((a, b) => b.protein - a.protein);
  if (sort === "cost") list.sort((a, b) => a.cost - b.cost);
  el.innerHTML = "";
  if (ifEmpty(el, list, "ไม่พบเมนูที่ตรงกับการค้นหา")) return;
  const wrap = document.createElement("div");
  wrap.className = "table-wrap";
  const table = document.createElement("table");
  table.className = "data-table";
  table.innerHTML =
    "<thead><tr><th>เมนู</th><th>kcal</th><th>น้ำตาล(ก.)</th><th>ไขมัน(ก.)</th><th>โปรตีน(ก.)</th><th>ราคา</th><th>สารก่อภูมิแพ้</th></tr></thead>";
  const tbody = document.createElement("tbody");
  list.forEach((f) => {
    const warn = intersectAllergens(f);
    const tr = document.createElement("tr");
    tr.setAttribute("data-recipe", f.id);
    tr.style.cursor = "pointer";
    tr.innerHTML =
      "<td><b>" + esc(f.name) + "</b><br><small>" + esc(f.name_en) + "</small></td><td>" + f.cal + "</td><td>" + f.sugar + "</td><td>" + f.fat + "</td><td>" + f.protein + "</td><td>฿" + f.cost + "</td><td>" +
      (f.allergens.length ? f.allergens.map((a) => '<span class="allergen-chip' + (warn.includes(a) ? " hit" : "") + '">' + esc(a) + "</span>").join(" ") : '<span class="note">ไม่มีข้อมูลที่บันทึก</span>') +
      "</td>";
    tbody.append(tr);
  });
  table.append(tbody);
  wrap.append(table);
  el.append(wrap);
  const note = document.createElement("p");
  note.className = "note";
  note.textContent = "กดที่แถวเพื่อดูวัตถุดิบและข้อมูลโภชนาการเต็ม";
  el.append(note);
}

function renderFavorites() {
  showPage("favorites");
  favState = { search: "" };
  byId("fav-search").value = "";
  if (!ME) {
    byId("fav-body").innerHTML = loginRequiredHTML();
    return;
  }
  reloadFavorites();
}

function reloadFavorites() {
  withLoader(
    byId("fav-body"),
    () => api("/api/favorites"),
    (el, list) => {
      const t = favState.search.trim().toLowerCase();
      const filtered = t ? list.filter((f) => f.name.toLowerCase().includes(t) || f.name_en.toLowerCase().includes(t)) : list;
      el.innerHTML = "";
      renderFoodGrid(el, filtered, "ยังไม่มีเมนูโปรด หรือไม่พบเมนูที่ค้นหา กดรูปหัวใจ ♥ บนการ์ดเมนูเพื่อเพิ่มในรายการโปรด");
    }
  );
}

function renderHalal() {
  showPage("halal");
  halalState = { search: "", status: "" };
  byId("halal-search").value = "";
  reloadHalal();
}

function reloadHalal() {
  const el = byId("halal-body");
  withLoader(
    el,
    () => api("/api/halal?" + new URLSearchParams(Object.assign(halalState.search ? { search: halalState.search } : {}, halalState.status ? { status: halalState.status } : {})).toString()),
    (el2, list) => {
      el2.innerHTML = "";
      if (ifEmpty(el2, list, "ยังไม่มีข้อมูลในระบบ")) return;
      const grid = document.createElement("div");
      grid.className = "halal-grid";
      grid.innerHTML = list
        .map((c) => {
          return (
            '<article class="halal-card">' +
            '<div class="rest-head"><h3>' + esc(c.name) + "</h3></div>" +
            '<p class="rest-meta">จังหวัด' + esc(c.province || "-") + "</p>" +
            (c.cert_no ? '<p class="rest-meta">หมายเลขใบรับรอง: ' + esc(c.cert_no) + "</p>" : "") +
            (c.issuer ? '<p class="rest-meta">หน่วยงานผู้ออก: ' + esc(c.issuer) + "</p>" : "") +
            (c.valid_from || c.valid_until ? '<p class="rest-meta">มีผลตั้งแต่ ' + esc(c.valid_from || "-") + ' ถึง ' + esc(c.valid_until || "-") + "</p>" : "") +
            (c.target_type === "restaurant" ? '<a class="recipe-btn" href="#/restaurants/' + c.target_id + '">ดูหน้าร้าน</a>' : "") +
            "</article>"
          );
        })
        .join("");
      el2.append(grid);
    }
  );
}

function openRecipe(id) {
  const f = FOODS.find((x) => x.id === Number(id));
  if (!f) return;
  const imgEl = byId("modal-img");
  imgEl.onerror = null;
  imgEl.removeAttribute("src");
  imgEl.style.display = "none";
  byId("modal-name").textContent = f.name;
  byId("modal-en").textContent = f.name_en;
  byId("modal-meta").textContent = catName(f.category) + " • ฿" + f.cost;
  const warn = byId("modal-warn");
  const hits = intersectAllergens(f);
  if (hits.length) {
    warn.hidden = false;
    warn.textContent = "⚠ สารก่อภูมิแพ้ที่คุณแพ้: " + hits.join(", ");
  } else {
    warn.hidden = true;
  }
  byId("modal-ingredients").innerHTML = f.ingredients.map((i) => "<li>" + esc(i) + "</li>").join("");
  byId("modal-nutrition").textContent = "พลังงาน " + f.cal + " kcal • น้ำตาล " + f.sugar + " ก. • ไขมัน " + f.fat + " ก. • โปรตีน " + f.protein + " ก.";
  byId("recipe-modal").hidden = false;
}

function closeRecipe() {
  byId("recipe-modal").hidden = true;
}
function renderPlanner() {
  showPage("planner");
  if (!ME) {
    byId("planner-body").innerHTML = loginRequiredHTML();
    byId("week-label").textContent = "สัปดาห์ปัจจุบัน";
    byId("week-summary").innerHTML = "";
    return;
  }
  weekOffset = 0;
  reloadPlanner();
}

function reloadPlanner() {
  const start = weekStart(weekOffset);
  byId("week-label").textContent = "สัปดาห์ที่ " + thaiDate(start) + " - " + thaiDate(addDays(start, 6));
  withLoader(
    byId("planner-body"),
    () => api("/api/plan?start=" + dateKey(start) + "&days=7"),
    (el, list) => {
      PLAN = list;
      renderPlannerGrid(el, start);
    }
  );
}

function renderPlannerGrid(el, start) {
  el.innerHTML = "";
  const grid = document.createElement("div");
  grid.className = "planner-grid";
  let weekCal = 0;
  let weekCost = 0;
  let weekMeals = 0;
  for (let i = 0; i < 7; i++) {
    const d = addDays(start, i);
    const key = dateKey(d);
    const dayEntries = PLAN.filter((p) => p.plan_date === key);
    let dayCal = 0;
    let dayCost = 0;
    const cells = MEAL_ORDER.map((m) => {
      const items = dayEntries.filter((p) => p.meal_type === m);
      const chips = items
        .map((p) => {
          if (p.food) {
            dayCal += p.food.cal;
            dayCost += p.food.cost;
          }
          const name = p.food ? p.food.name : p.custom_name;
          const meta = p.food ? p.food.cal + " kcal • ฿" + p.food.cost : "เมนูกำหนดเอง (ไม่ทราบข้อมูลโภชนาการ)";
          const w = p.food ? intersectAllergens(p.food) : [];
          return (
            '<div class="plan-item' + (w.length ? " warn" : "") + '"><b>' + esc(name) + "</b><small>" + meta +
            (w.length ? " • ⚠ มีสารที่คุณแพ้: " + esc(w.join(", ")) : "") +
            '</small><span class="plan-item-btns"><button type="button" class="mini-btn" data-replace="' + p.id + '">เปลี่ยน</button>' +
            '<button type="button" class="mini-btn danger" data-del="' + p.id + '">ลบ</button></span></div>'
          );
        })
        .join("");
      return '<div class="plan-meal"><h4>' + MEALS[m] + "</h4>" + (chips || '<p class="note small">ยังไม่มีเมนู</p>') + '<button type="button" class="mini-btn add" data-add="' + key + "|" + m + '">+ เพิ่มเมนู</button></div>';
    }).join("");
    weekCal += dayCal;
    weekCost += dayCost;
    weekMeals += dayEntries.length;
    const isToday = dateKey(new Date()) === key;
    grid.insertAdjacentHTML(
      "beforeend",
      '<div class="plan-day' + (isToday ? " today" : "") + '"><h3>' + shortThaiDay(d) + (isToday ? " (วันนี้)" : "") + "</h3>" + cells + '<p class="day-sum">รวมวันนี้ ' + dayCal + " kcal • ฿" + dayCost + "</p></div>"
    );
  }
  el.append(grid);
  byId("week-summary").innerHTML =
    statBox(weekMeals, "มื้ออาหารในสัปดาห์นี้") + statBox(Math.round(weekCal / 7), "kcal เฉลี่ยต่อวัน") + statBox(weekCal, "kcal รวมทั้งสัปดาห์") + statBox(weekCost, "ค่าวัตถุดิบรวม (฿)");
}

function openPicker(ctx) {
  PICKER = ctx;
  pickerState = { cat: "all", search: "" };
  const d = ctx.date ? new Date(ctx.date + "T00:00:00") : null;
  byId("picker-title").textContent = ctx.replaceId ? "เลือกเมนูใหม่เพื่อเปลี่ยน" : "เพิ่มเมนูใน" + MEALS[ctx.meal] + (d ? " • " + thaiDate(d) : "");
  byId("picker-search").value = "";
  byId("picker-custom").value = "";
  byId("picker-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.cat === "all"));
  renderPickerList();
  byId("picker-overlay").hidden = false;
}

function closePicker() {
  byId("picker-overlay").hidden = true;
  PICKER = null;
}

function renderPickerList() {
  ensureFoods().then(() => {
    const el = byId("picker-body");
    let list = FOODS.slice();
    if (pickerState.cat !== "all") list = list.filter((f) => f.category === pickerState.cat);
    const t = pickerState.search.trim().toLowerCase();
    if (t) list = list.filter((f) => f.name.toLowerCase().includes(t) || f.name_en.toLowerCase().includes(t) || f.ingredients.some((x) => x.toLowerCase().includes(t)));
    const safe = [];
    const risky = [];
    list.forEach((f) => {
      (intersectAllergens(f).length ? risky : safe).push(f);
    });
    const mk = (label, arr) => {
      if (!arr.length) return "";
      return (
        '<p class="filter-label">' + esc(label) + " (" + arr.length + ')</p><div class="picker-grid">' +
        arr
          .map((f) => {
            const w = intersectAllergens(f);
            return '<button type="button" class="picker-item' + (w.length ? " warn" : "") + '" data-pick="' + f.id + '"><b>' + esc(f.name) + "</b><small>" + f.cal + " kcal • ฿" + f.cost + (w.length ? " • ⚠ แพ้: " + esc(w.join(", ")) : "") + "</small></button>";
          })
          .join("") +
        "</div>"
      );
    };
    const allergyNote = HPROFILE && HPROFILE.allergies && HPROFILE.allergies.length ? "สารที่คุณแพ้: " + HPROFILE.allergies.join(", ") : "ยังไม่ได้ตั้งค่าประวัติการแพ้ จึงไม่มีการคัดกรอง";
    el.innerHTML =
      mk("แนะนำสำหรับคุณ — " + allergyNote, safe) +
      mk("ควรหลีกเลี่ยง — มีสารก่อภูมิแพ้ที่คุณแพ้", risky);
    if (!safe.length && !risky.length) el.append(stateBox("empty", "ไม่พบเมนูที่ตรงกับการค้นหา"));
  });
}

async function commitPick(foodId) {
  const wasReplace = PICKER && PICKER.replaceId;
  const date = PICKER ? PICKER.date : null;
  const meal = PICKER ? PICKER.meal : null;
  const replaceId = PICKER ? PICKER.replaceId : null;
  try {
    if (wasReplace) await api("/api/plan/" + replaceId, { method: "PUT", body: { food_id: foodId } });
    else await api("/api/plan", { method: "POST", body: { plan_date: date, meal_type: meal, food_id: foodId } });
    closePicker();
    showToast(wasReplace ? "เปลี่ยนเมนูเรียบร้อย" : "เพิ่มเมนูในแผนเรียบร้อย");
    reloadPlanner();
  } catch (e) {
    closePicker();
    showToast(e.message);
  }
}

async function commitCustom() {
  const name = byId("picker-custom").value.trim();
  if (!name) {
    showToast("พิมพ์ชื่อเมนูก่อนกดปุ่มใช้เมนูเอง");
    return;
  }
  const wasReplace = PICKER && PICKER.replaceId;
  const date = PICKER ? PICKER.date : null;
  const meal = PICKER ? PICKER.meal : null;
  const replaceId = PICKER ? PICKER.replaceId : null;
  try {
    if (wasReplace) await api("/api/plan/" + replaceId, { method: "PUT", body: { custom_name: name } });
    else await api("/api/plan", { method: "POST", body: { plan_date: date, meal_type: meal, custom_name: name } });
    closePicker();
    showToast((wasReplace ? "เปลี่ยน" : "เพิ่ม") + "เมนูเรียบร้อย (เมนูกำหนดเอง: ไม่ทราบข้อมูลสารก่อภูมิแพ้และโภชนาการ)");
    reloadPlanner();
  } catch (e) {
    closePicker();
    showToast(e.message);
  }
}

async function deletePlan(id) {
  try {
    await api("/api/plan/" + id, { method: "DELETE" });
    showToast("ลบเมนูออกจากแผนแล้ว");
    reloadPlanner();
  } catch (e) {
    showToast(e.message);
  }
}

function renderMedicine() {
  showPage("medicine");
  if (!ME) {
    byId("med-body").innerHTML = loginRequiredHTML();
    byId("med-form").hidden = true;
    return;
  }
  byId("med-form").hidden = false;
  resetMedForm();
  reloadMeds();
}

function resetMedForm() {
  medEditing = null;
  byId("med-form-title").textContent = "เพิ่มคำแจ้งเตือนยา";
  byId("md-name").value = "";
  byId("md-instruction").value = "";
  byId("md-relation").value = "none";
  byId("md-time").value = "08:00";
  byId("md-days").querySelectorAll(".chip").forEach((c) => c.classList.add("active"));
  byId("med-cancel-edit").hidden = true;
}

async function reloadMeds() {
  await withLoader(byId("med-body"), () => api("/api/medicine"), (el, list) => {
    MEDS = list;
    el.innerHTML = "";
    if (ifEmpty(el, list, "ยังไม่มีการแจ้งเตือนยา เพิ่มได้จากแบบฟอร์มด้านล่าง")) return;
    el.innerHTML =
      '<div class="med-list">' +
      list
        .map((m) => {
          const daysLabel = m.days.length === 7 ? "ทุกวัน" : m.days.map((d) => DAY_SUN_FIRST[d]).join(", ");
          return (
            '<article class="med-card' + (m.active ? "" : " off") + '"><div class="med-head"><h3>' + esc(m.name) + '</h3><span class="med-time">⏰ ' + m.remind_time + "</span></div>" +
            '<p class="rest-meta">' + REL_LABEL[m.relation] + (m.instruction ? " • " + esc(m.instruction) : "") + "</p>" +
            '<p class="rest-meta">กำหนดวัน: ' + esc(daysLabel) + " • สถานะ: " + (m.active ? "เปิดใช้งาน" : "หยุดชั่วคราว") + "</p>" +
            '<div class="btn-row"><button type="button" class="mini-btn" data-med-toggle="' + m.id + '">' + (m.active ? "หยุดชั่วคราว" : "เปิดใช้งาน") + "</button>" +
            '<button type="button" class="mini-btn" data-med-edit="' + m.id + '">แก้ไข</button>' +
            '<button type="button" class="mini-btn danger" data-med-delete="' + m.id + '">ลบ</button></div></article>'
          );
        })
        .join("") +
      "</div>";
  });
}

function fillMedForm(m) {
  medEditing = m.id;
  byId("med-form-title").textContent = "แก้ไขคำแจ้งเตือน: " + m.name;
  byId("md-name").value = m.name;
  byId("md-instruction").value = m.instruction || "";
  byId("md-relation").value = m.relation || "none";
  byId("md-time").value = m.remind_time;
  byId("md-days").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", m.days.includes(Number(c.dataset.day))));
  byId("med-cancel-edit").hidden = false;
  byId("med-form").scrollIntoView({ behavior: "smooth" });
}

function renderMealReminders() {
  showPage("mealreminders");
  if (!ME) {
    byId("mr-body").innerHTML = loginRequiredHTML();
    byId("mr-form").hidden = true;
    return;
  }
  byId("mr-form").hidden = false;
  reloadMRem();
}

async function reloadMRem() {
  await withLoader(byId("mr-body"), () => api("/api/meal-reminders"), (el, list) => {
    MREM = list;
    el.innerHTML = "";
    if (ifEmpty(el, list, "ไม่มีการแจ้งเตือนมื้ออาหาร")) return;
    el.innerHTML =
      '<div class="med-list">' +
      list
        .map((r) => {
          const label = MEALS[r.meal_type] || r.meal_type;
          const isCustom = !Object.prototype.hasOwnProperty.call(MEALS, r.meal_type);
          return (
            '<article class="med-card' + (r.active ? "" : " off") + '"><div class="med-head"><h3>' + esc(label) + '</h3><input type="time" class="time-input" value="' + r.remind_time + '" data-mr-time="' + r.id + '"></div>' +
            '<p class="rest-meta">สถานะ: ' + (r.active ? "เปิดใช้งาน" : "ปิดอยู่") + (isCustom ? " • รายการพิเศษ (ลบได้)" : " • รายการมาตรฐาน (แก้เวลาได้)") + "</p>" +
            '<div class="btn-row"><button type="button" class="mini-btn" data-mr-toggle="' + r.id + '">' + (r.active ? "ปิดใช้งาน" : "เปิดใช้งาน") + "</button>" +
            (isCustom ? '<button type="button" class="mini-btn danger" data-mr-delete="' + r.id + '">ลบ</button>' : "") +
            "</div></article>"
          );
        })
        .join("") +
      "</div>";
  });
}

function renderNotifications() {
  showPage("notifications");
  updatePermStatus();
  renderUpcoming();
  renderNotifLog();
}

function updatePermStatus() {
  const el = byId("perm-status");
  if (!("Notification" in window)) {
    el.textContent = "เบราว์เซอร์นี้ไม่รองรับการแจ้งเตือน ระบบจะแสดงการแจ้งเตือนเป็นข้อความในหน้าเว็บแทน";
    return;
  }
  const map = { default: "ยังไม่ได้ขออนุญาต กดปุ่มด้านล่างเพื่อขออนุญาตกับอุปกรณ์", granted: "อนุญาตแล้ว ระบบส่งการแจ้งเตือนได้", denied: "ถูกปฏิเสธ ให้เปิดอนุญาตในการตั้งค่าเบราว์เซอร์ของอุปกรณ์" };
  el.textContent = "สถานะการแจ้งเตือนปัจจุบัน: " + (map[Notification.permission] || "ไม่ทราบ");
}

function renderUpcoming() {
  const el = byId("upcoming-body");
  if (!ME) {
    el.innerHTML = loginRequiredHTML();
    return;
  }
  const day = new Date().getDay();
  const items = [];
  MEDS.forEach((m) => {
    if (m.active && m.days.includes(day)) items.push({ time: m.remind_time, label: "ยา: " + m.name + " (" + REL_LABEL[m.relation] + ")" });
  });
  MREM.forEach((r) => {
    if (r.active) items.push({ time: r.remind_time, label: MEALS[r.meal_type] || r.meal_type });
  });
  items.sort((a, b) => a.time.localeCompare(b.time));
  el.innerHTML = "";
  if (ifEmpty(el, items, "ไม่มีแจ้งเตือนที่ตั้งไว้ในวันนี้ ไปตั้งได้ที่หน้าแจ้งเตือนยาและหน้าแจ้งเตือนมื้ออาหาร")) return;
  el.innerHTML = '<ul class="upcoming-list">' + items.map((i) => "<li><b>" + esc(i.time) + "</b> " + esc(i.label) + "</li>").join("") + "</ul>";
}

function renderNotifLog() {
  const el = byId("notif-log-body");
  el.innerHTML = "";
  if (!notifLog.length) {
    el.append(stateBox("empty", "ยังไม่มีประวัติการแจ้งเตือนบนอุปกรณ์นี้ เมื่อถึงเวลาแจ้งเตือน ประวัติจะแสดงที่นี่"));
    return;
  }
  el.innerHTML = '<ul class="upcoming-list">' + notifLog.slice(0, 30).map((n) => "<li><b>" + esc(n.time) + "</b> " + esc(n.title) + (n.body ? " — " + esc(n.body) : "") + "</li>").join("") + "</ul>";
}

function pushNotifLog(entry) {
  notifLog.unshift(entry);
  notifLog = notifLog.slice(0, 50);
  localStorage.setItem("hmf_notif_log", JSON.stringify(notifLog));
  if (PAGES.notifications && !PAGES.notifications.hidden) renderNotifLog();
}

function fireNotif(title, body) {
  showToast(title);
  pushNotifLog({ time: hhmmNow(), title: title, body: body || "" });
  if ("Notification" in window && Notification.permission === "granted") {
    try {
      new Notification("HALAL MEAL FOOD", { body: title + (body ? "\n" + body : "") });
    } catch (e) {}
  }
}

function tickReminders() {
  if (!ME) return;
  const now = new Date();
  const hhmm = hhmmNow();
  const day = now.getDay();
  const fires = [];
  MEDS.forEach((m) => {
    if (m.active && m.remind_time === hhmm && m.days.includes(day)) {
      fires.push({ key: "med" + m.id, title: "ถึงเวลารับประทานยา: " + m.name, body: REL_LABEL[m.relation] + (m.instruction ? " — " + m.instruction : "") });
    }
  });
  MREM.forEach((r) => {
    if (r.active && r.remind_time === hhmm) {
      fires.push({ key: "mr" + r.id, title: (MEALS[r.meal_type] || r.meal_type) + "ตามเวลาแล้ว (" + r.remind_time + ")", body: "อย่าลืมมื้ออาหารของคุณนะ" });
    }
  });
  const stamp = dateKey(now) + " " + hhmm;
  fires.forEach((f) => {
    const k = f.key + "@" + stamp;
    if (firedKeys.has(k)) return;
    firedKeys.add(k);
    fireNotif(f.title, f.body);
  });
}

function renderHealth() {
  showPage("health");
  if (!ME) {
    byId("health-body").innerHTML = loginRequiredHTML();
    byId("health-form").hidden = true;
    return;
  }
  byId("health-form").hidden = false;
  reloadHealth();
}

async function reloadHealth() {
  await withLoader(
    byId("health-body"),
    () => api("/api/health-profile"),
    (el, p) => {
      HPROFILE = p;
      fillHealthForm(p);
      renderHealthResult(el, p);
    }
  );
}

function fillHealthForm(p) {
  byId("hp-sex").value = p && p.sex ? p.sex : "female";
  byId("hp-age").value = p && p.age ? p.age : "";
  byId("hp-weight").value = p && p.weight ? p.weight : "";
  byId("hp-height").value = p && p.height ? p.height : "";
  byId("hp-activity").value = p && p.activity ? String(p.activity) : "1.375";
  byId("hp-goal").value = p && p.goal ? p.goal : "clean";
  byId("hp-avoid").value = p && p.avoid && p.avoid.length ? p.avoid.join(", ") : "";
  HP_ALLERGY_SEL = new Set(p && p.allergies ? p.allergies : []);
  HP_DISEASE_SEL = new Set(p && p.diseases ? p.diseases : []);
  byId("hp-allergies").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", HP_ALLERGY_SEL.has(c.dataset.tag)));
  byId("hp-diseases").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", HP_DISEASE_SEL.has(c.dataset.tag)));
}

function renderHealthResult(el, p) {
  el.innerHTML = "";
  if (!p || !p.age || !p.weight || !p.height) {
    el.append(stateBox("empty", "ยังไม่มีข้อมูลสุขภาพ กรอกแบบฟอร์มด้านซ้ายแล้วกดบันทึก ระบบจะคำนวณ BMI และพลังงานที่เหมาะสมต่อวันให้"));
    return;
  }
  const h = p.height / 100;
  const bmi = Math.round((p.weight / (h * h)) * 10) / 10;
  const bmiLabel = bmi < 18.5 ? "น้ำหนักน้อยกว่าเกณฑ์" : bmi < 23 ? "อยู่ในเกณฑ์ปกติ" : bmi < 25 ? "น้ำหนักเกินเกณฑ์" : "ควรปรึกษาแพทย์เรื่องน้ำหนัก";
  const bmr = 10 * p.weight + 6.25 * p.height - 5 * p.age + (p.sex === "male" ? 5 : -161);
  const tdeeRaw = Math.round(bmr * (p.activity || 1.375));
  const tdee = p.goal === "lose" ? tdeeRaw - 500 : tdeeRaw;
  const goalLabel = { lose: "ลดน้ำหนัก (ปรับลดประมาณ 500 kcal/วัน)", sugar: "ควบคุมระดับน้ำตาลในเลือด (เลือกเมนูน้ำตาลต่ำ)", clean: "กินคลีนเพื่อสุขภาพ" }[p.goal || "clean"];
  const card = document.createElement("div");
  card.className = "result-card";
  card.innerHTML =
    "<h3>ผลคำนวณจากข้อมูลของคุณ</h3>" +
    statBox(bmi, "ค่า BMI (" + bmiLabel + ")") +
    statBox(tdee, "พลังงานแนะนำต่อวัน (kcal)") +
    statBox(goalLabel, "เป้าหมายโภชนาการของคุณ") +
    (p.allergies && p.allergies.length ? '<p class="rest-meta">สารก่อภูมิแพ้ที่ระบบจะช่วยเตือน: ' + esc(p.allergies.join(", ")) + "</p>" : "") +
    (p.diseases && p.diseases.length ? '<p class="rest-meta">โรคประจำตัวที่บันทึกไว้: ' + esc(p.diseases.join(", ")) + "</p>" : "") +
    (p.avoid && p.avoid.length ? '<p class="rest-meta">รายการที่ต้องการหลีกเลี่ยง: ' + esc(p.avoid.join(", ")) + "</p>" : "") +
    '<p class="note warn">ตัวเลขข้างต้นเป็นการประมาณจากสูตรมาตรฐานเท่านั้น ไม่ใช่การวินิจฉัย และไม่ควรใช้แทนคำแนะนำของแพทย์ หากมีโรคประจำตัวกรุณาปรึกษาแพทย์หรือนักโภชนาการก่อนปรับอาหาร และห้ามหยุดหรือเปลี่ยนยาที่แพทย์สั่งด้วยตนเอง</p>';
  el.append(card);
  const reco = document.createElement("div");
  reco.className = "search-sec";
  reco.innerHTML = "<h3>เมนูที่เหมาะกับเป้าหมายของคุณ (คัดจากข้อมูลในระบบ)</h3>";
  el.append(reco);
  ensureFoods().then(() => {
    let list = FOODS.filter((f) => !intersectAllergens(f).length);
    if ((p.goal || "clean") === "lose") list = list.filter((f) => f.cal <= 400);
    if (p.goal === "sugar") list = list.filter((f) => f.sugar <= 8);
    if (p.goal === "clean") list = list.filter((f) => f.healthy);
    if (p.avoid && p.avoid.length) list = list.filter((f) => !p.avoid.some((w) => f.ingredients.some((x) => x.includes(w))));
    list = list.slice(0, 6);
    renderFoodGrid(reco, list, "ยังไม่มีเมนูที่ตรงกับเป้าหมายและข้อจำกัดของคุณ");
  });
}

function renderProfile() {
  showPage("profile");
  if (!ME) {
    byId("profile-form").hidden = true;
    byId("pf-info").innerHTML = loginRequiredHTML();
    return;
  }
  byId("profile-form").hidden = false;
  byId("pf-display").value = ME.display_name || "";
  byId("pf-email").value = ME.email || "";
  byId("pf-phone").value = ME.phone || "";
  byId("pf-avatar").textContent = (ME.display_name || "?").trim().charAt(0) || "?";
  byId("pf-info").innerHTML =
    '<div class="result-card"><h3>ข้อมูลบัญชีของคุณ</h3>' +
    '<p class="rest-meta">ชื่อผู้ใช้: @' + esc(ME.username) + "</p>" +
    '<p class="rest-meta">สิทธิ์การใช้งาน: ' + (ROLE_LABEL[ME.role] || ME.role) + "</p>" +
    (ADMIN_ROLES.includes(ME.role) ? '<a class="recipe-btn" href="#/admin">เปิดแดชบอร์ดผู้ดูแลระบบ</a>' : "") +
    '<p class="note">ข้อมูลส่วนตัวของคุณบันทึกในฐานข้อมูลจริง และมีเพียงบัญชีของคุณเท่านั้นที่แก้ไขได้</p></div>';
}

let settingsSearch = "";

function renderSettings() {
  showPage("settings");
  renderSettingsCards();
}

function renderSettingsCards() {
  const el = byId("settings-body");
  const t = settingsSearch.trim().toLowerCase();
  const cards = [
    {
      keys: "จังหวัด พื้นที่ ค่าเริ่มต้น ค้นหา ร้าน",
      title: "จังหวัดที่ใช้เป็นค่าเริ่มต้นในการค้นหาร้านอาหาร",
      html:
        '<select id="set-province"><option value="">ไม่กำหนด (ค้นทุกจังหวัด)</option>' +
        PROVINCES.map((p) => '<option value="' + p + '"' + (provincePref === p ? " selected" : "") + ">" + p + "</option>").join("") +
        '</select><button type="button" class="save-btn" data-action="save-province">บันทึกจังหวัดที่ตั้งไว้</button>',
    },
    {
      keys: "แจ้งเตือน notification เวลา เสียง",
      title: "การแจ้งเตือนของระบบ",
      html:
        '<p class="note" id="set-perm-status"></p><div class="btn-row">' +
        '<button type="button" class="save-btn" data-action="req-perm">ขออนุญาตการแจ้งเตือน</button>' +
        '<button type="button" class="ghost-btn" data-action="test-notif">ทดสอบการแจ้งเตือน</button></div>' +
        '<p class="note">การแจ้งเตือนยาและมื้ออาหารทำงานเมื่อเปิดหน้าเว็บค้างไว้ จัดการรายการได้ที่ <a href="#/notifications">หน้าการแจ้งเตือน</a></p>',
    },
    {
      keys: "บัญชี ผู้ใช้ login ออกจากระบบ เข้าสู่ระบบ",
      title: "บัญชีผู้ใช้",
      html: ME
        ? '<p class="note">ขณะนี้เข้าสู่ระบบเป็น <b>' + esc(ME.display_name) + "</b> (" + (ROLE_LABEL[ME.role] || ME.role) + ')</p><button type="button" class="ghost-btn" data-action="logout">ออกจากระบบ</button>'
        : '<p class="note">ยังไม่ได้เข้าสู่ระบบ</p><a class="save-btn" href="#/login">ไปหน้าเข้าสู่ระบบ / สมัครสมาชิก</a>',
    },
    {
      keys: "ข้อมูล สาธิต demo ฮาลาล ความถูกต้อง",
      title: "ความถูกต้องของข้อมูลในระบบ",
      html:
        '<p class="note">เมนูอาหารและร้านอาหารที่ติดป้าย "ข้อมูลสาธิต" เป็นข้อมูลตัวอย่างสำหรับพัฒนาและเรียนรู้เท่านั้น ยังไม่ใช่ข้อมูลจริงที่ตรวจสอบแล้ว สถานะฮาลาลของร้านจริงต้องรอการตรวจสอบจากเจ้าหน้าที่ ดูได้ที่ <a href="#/halal">หน้าตรวจสอบฮาลาล</a></p>',
    },
    {
      keys: "เกี่ยวกับ แอป เวอร์ชัน version",
      title: "เกี่ยวกับแอปพลิเคชัน",
      html: '<p class="note">HALAL MEAL FOOD เวอร์ชัน 1.0 • Smart Halal Food & Healthcare Support Platform • ข้อมูลผู้ใช้เก็บในฐานข้อมูล Cloudflare D1 • คำเตือน: แอปนี้ไม่ได้ให้คำแนะนำทางการแพทย์และไม่วินิจฉัยโรค</p>',
    },
  ];
  const filtered = t ? cards.filter((c) => (c.title + " " + c.keys).toLowerCase().includes(t)) : cards;
  el.innerHTML = "";
  if (!filtered.length) {
    el.append(stateBox("empty", "ไม่พบการตั้งค่าที่ตรงกับการค้นหา"));
    return;
  }
  el.innerHTML = filtered.map((c) => '<div class="setting-card"><h3>' + esc(c.title) + "</h3>" + c.html + "</div>").join("");
  const permEl = byId("set-perm-status");
  if (permEl) {
    if (!("Notification" in window)) permEl.textContent = "อุปกรณ์นี้ไม่รองรับการแจ้งเตือน";
    else permEl.textContent = "สถานะการแจ้งเตือน: " + ({ default: "ยังไม่ได้ขออนุญาต", granted: "อนุญาตแล้ว", denied: "ถูกปฏิเสธ" }[Notification.permission] || "ไม่ทราบ");
  }
}
function adminAllowedTabs() {
  if (!ME) return [];
  if (ME.role === "admin") return ["overview", "restaurants", "halal", "reports", "users"];
  if (ME.role === "halal_officer") return ["overview", "halal"];
  if (ME.role === "food_admin") return ["overview", "restaurants", "reports"];
  return [];
}

function renderAdmin() {
  showPage("admin");
  const allowed = adminAllowedTabs();
  if (!allowed.length) {
    byId("admin-chips").hidden = true;
    byId("admin-body").innerHTML = ME ? '<div class="state-box empty"><h4>หน้านี้สำหรับผู้ดูแลระบบเท่านั้น</h4><p>บัญชีของคุณไม่มีสิทธิ์เข้าถึงแดชบอร์ด</p></div>' : loginRequiredHTML();
    return;
  }
  byId("admin-chips").hidden = false;
  byId("admin-chips").querySelectorAll(".chip").forEach((c) => {
    c.hidden = !allowed.includes(c.dataset.tab);
  });
  if (!allowed.includes(adminTab)) adminTab = allowed[0];
  byId("admin-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c.dataset.tab === adminTab));
  reloadAdmin();
}

function reloadAdmin() {
  const el = byId("admin-body");
  const fetchers = {
    overview: () => api("/api/admin/stats"),
    restaurants: () => api("/api/admin/restaurants"),
    halal: () => api("/api/admin/halal-queue"),
    reports: () => api("/api/admin/reports"),
    users: () => api("/api/admin/users"),
  };
  withLoader(el, fetchers[adminTab], (el2, data) => {
    el2.innerHTML = "";
    if (adminTab === "overview") renderAdminOverview(el2, data);
    if (adminTab === "restaurants") renderAdminRestaurants(el2, data);
    if (adminTab === "halal") renderAdminHalal(el2, data);
    if (adminTab === "reports") renderAdminReports(el2, data);
    if (adminTab === "users") renderAdminUsers(el2, data);
  });
}

function renderAdminOverview(el, s) {
  el.innerHTML =
    '<div class="stats-row">' +
    statBox(s.users, "ผู้ใช้งานทั้งหมด") +
    statBox(s.restaurants, "ร้านอาหารทั้งหมด") +
    statBox(s.pending_restaurants, "ร้านรออนุมัติ") +
    statBox(s.verified, "ฮาลาลผ่านตรวจสอบ") +
    statBox(s.unverified, "รอ/ไม่ผ่านฮาลาล") +
    statBox(s.open_reports, "รายงานปัญหาค้าง") +
    statBox(s.plans, "แผนมื้ออาหาร") +
    statBox(s.reviews, "รีวิว") +
    "</div>" +
    '<div class="result-card"><h3>ร้านอาหารแยกตามจังหวัด</h3>' +
    (s.by_province.length
      ? s.by_province
          .map((row) => "<p class='rest-meta'>" + esc(row.province) + " — " + row.c + ' ร้าน</p><div class="bar"><span style="width:' + Math.min(100, row.c * 12) + '%"></span></div>')
          .join("")
      : '<p class="note">ยังไม่มีข้อมูล</p>') +
    "</div>";
}

function renderAdminRestaurants(el, list) {
  if (ifEmpty(el, list, "ยังไม่มีร้านอาหารในระบบ")) return;
  el.innerHTML =
    '<div class="med-list">' +
    list
      .map((r) => {
        const canApprove = ME.role === "admin" || ME.role === "food_admin";
        return (
          '<article class="med-card' + (r.approved ? "" : " pending") + '"><div class="med-head"><h3>' + esc(r.name) + '</h3><span>' + (r.approved ? "อนุมัติแล้ว" : "รออนุมัติ") + "</span></div>" +
          '<p class="rest-meta">📍 ' + esc(r.province) + (r.district ? " • อ." + esc(r.district) : "") + " • " + halalBadge(r.halal_status) + "</p>" +
          '<p class="rest-meta">โทร. ' + esc(r.phone || "-") + " • " + esc(r.hours || "-") + (r.is_demo ? ' • <span class="demo-tag">ข้อมูลสาธิต</span>' : "") + "</p>" +
          (canApprove
            ? '<div class="btn-row"><button type="button" class="mini-btn" data-approve="' + r.id + '"' + (r.approved ? " disabled" : "") + '>อนุมัติให้แสดงผล</button><button type="button" class="mini-btn danger" data-reject="' + r.id + '"' + (r.approved ? "" : " disabled") + ">ยกเลิกการแสดงผล</button></div>"
            : '<p class="note">สิทธิ์ของคุณดูได้อย่างเดียว</p>') +
          "</article>"
        );
      })
      .join("") +
    "</div>";
}

function renderAdminHalal(el, list) {
  if (ifEmpty(el, list, "ไม่มีรายการรอตรวจสอบฮาลาล")) return;
  el.innerHTML =
    '<p class="note warn">การกดยืนยัน "ผ่านการตรวจสอบ" คือการบันทึกผลการตรวจสอบจากหน่วยงานจริงลงระบบ ต้องกรอกหน่วยงานผู้ออก หมายเลขใบรับรอง และวันหมดอายุให้ครบ</p>' +
    '<div class="med-list">' +
    list
      .map((c) => {
        return (
          '<article class="med-card halal-admin-card" data-cert="' + c.id + '"><div class="med-head"><h3>' + esc(c.name) + "</h3>" + halalBadge(c.status) + "</div>" +
          '<p class="rest-meta">จังหวัด' + esc(c.province || "-") + " • รหัสรายการ #" + c.id + "</p>" +
          '<div class="form-grid">' +
          '<label><span>สถานะที่บันทึก</span><select class="hf-status"><option value="verified">ผ่านการตรวจสอบแล้ว</option><option value="pending">อยู่ระหว่างตรวจสอบ</option><option value="expired">หมดอายุ</option><option value="unverified">ยังไม่ได้รับการตรวจสอบ</option></select></label>' +
          '<label><span>หน่วยงานผู้ออกใบรับรอง</span><input class="hf-issuer" type="text" placeholder="เช่น คณะกรรมการกลางอิสลามแห่งประเทศไทย"></label>' +
          '<label><span>หมายเลขใบรับรอง</span><input class="hf-cert" type="text" placeholder="เช่น BR-01-01-1234"></label>' +
          '<label><span>มีผลตั้งแต่</span><input class="hf-from" type="date"></label>' +
          '<label><span>วันหมดอายุ</span><input class="hf-until" type="date"></label>' +
          '<label class="full"><span>หลักฐานประกอบการตรวจสอบ</span><input class="hf-evidence" type="text" placeholder="เช่น สำเนาใบรับรอง เลขที่เอกสาร"></label>' +
          "</div>" +
          '<button type="button" class="save-btn" data-halal-save="' + c.id + '">บันทึกผลการตรวจสอบ</button>' +
          "</article>"
        );
      })
      .join("") +
    "</div>";
}

function renderAdminReports(el, list) {
  if (ifEmpty(el, list, "ยังไม่มีรายงานปัญหา")) return;
  el.innerHTML =
    '<div class="med-list">' +
    list
      .map((r) => {
        const statusLabel = { open: "ยังไม่จัดการ", resolved: "จัดการแล้ว", dismissed: "ยกเลิกเรื่อง" }[r.status] || r.status;
        return (
          '<article class="med-card"><div class="med-head"><h3>รายงาน #' + r.id + "</h3><span>" + esc(statusLabel) + "</span></div>" +
          '<p class="rest-meta">เรื่อง: ' + esc(r.target_type) + " #" + (r.target_id || "-") + " • ผู้แจ้ง: " + esc(r.reporter) + " • " + esc(r.created_at) + "</p>" +
          '<p class="rest-desc">' + esc(r.message) + "</p>" +
          '<div class="btn-row"><button type="button" class="mini-btn" data-report-status="' + r.id + '|resolved">ทำเครื่องหมายว่าจัดการแล้ว</button><button type="button" class="mini-btn danger" data-report-status="' + r.id + '|dismissed">ยกเลิกเรื่องนี้</button></div>' +
          "</article>"
        );
      })
      .join("") +
    "</div>";
}

function renderAdminUsers(el, list) {
  if (ifEmpty(el, list, "ไม่มีผู้ใช้งาน")) return;
  const wrap = document.createElement("div");
  wrap.className = "table-wrap";
  wrap.innerHTML =
    '<table class="data-table"><thead><tr><th>ผู้ใช้</th><th>ชื่อที่แสดง</th><th>สิทธิ์</th><th>เปลี่ยนสิทธิ์</th></tr></thead><tbody>' +
    list
      .map((u) => {
        const opts = ["user", "food_admin", "halal_officer", "admin"]
          .map((r) => '<option value="' + r + '"' + (u.role === r ? " selected" : "") + ">" + ROLE_LABEL[r] + "</option>")
          .join("");
        return "<tr><td>@" + esc(u.username) + "</td><td>" + esc(u.display_name) + "</td><td>" + (ROLE_LABEL[u.role] || u.role) + '</td><td><select data-role-user="' + u.id + '">' + opts + "</select></td></tr>";
      })
      .join("") +
    "</tbody></table>";
  el.append(wrap);
}

function renderLogin() {
  showPage("login");
  if (ME) {
    location.hash = "#/profile";
    return;
  }
  byId("login-form").hidden = false;
  byId("reg-form").hidden = false;
  byId("login-err").textContent = "";
  byId("reg-err").textContent = "";
  byId("lf-username").value = "";
  byId("lf-password").value = "";
  byId("rf-username").value = "";
  byId("rf-display").value = "";
  byId("rf-password").value = "";
}

async function afterLoginLoad() {
  try {
    const results = await Promise.all([
      api("/api/health-profile").catch(() => null),
      api("/api/favorites").catch(() => []),
      api("/api/medicine").catch(() => []),
      api("/api/meal-reminders").catch(() => []),
    ]);
    HPROFILE = results[0];
    FAV_IDS = new Set(results[1].map((f) => f.id));
    MEDS = results[2];
    MREM = results[3];
  } catch (e) {}
}

function renderScan() {
  showPage("scan");
  byId("scan-img-wrap").hidden = true;
  byId("scan-img").removeAttribute("src");
  byId("scan-text").value = "";
  byId("scan-msg").textContent = "";
  byId("scan-body").innerHTML = "";
}

function analyzeIngredients(text) {
  const lower = " " + text.toLowerCase() + " ";
  const foundAllergens = [];
  ALLERGENS.forEach((a) => {
    const hit = a.words.find((w) => lower.includes(w.toLowerCase()));
    if (hit) foundAllergens.push({ tag: a.tag, word: hit });
  });
  const haram = [];
  HARAM_FLAGS.forEach((f) => {
    const hit = f.words.find((w) => lower.includes(w.toLowerCase()));
    if (hit) haram.push({ label: f.label, word: hit });
  });
  const uncertain = [];
  UNCERTAIN_FLAGS.forEach((f) => {
    const hit = f.words.find((w) => lower.includes(w.toLowerCase()));
    if (hit) uncertain.push({ label: f.label, word: hit });
  });
  return { allergens: foundAllergens, haram: haram, uncertain: uncertain };
}

function renderScanResult(el, text) {
  const result = analyzeIngredients(text);
  const myAllergies = HPROFILE && HPROFILE.allergies ? HPROFILE.allergies : [];
  const severe = result.allergens.filter((a) => myAllergies.includes(a.tag));
  el.innerHTML = "";
  const card = document.createElement("div");
  card.className = "result-card";
  let html = "<h3>ผลการวิเคราะห์อัตโนมัติ</h3>";
  if (severe.length) {
    html += '<p class="note warn">⚠ พบสารก่อภูมิแพ้ที่คุณแพ้ตามโปรไฟล์สุขภาพของคุณ: ' + severe.map((a) => "<b>" + esc(a.tag) + "</b> (พบคำ \"" + esc(a.word) + '")').join(", ") + " — ควรหลีกเลี่ยงอาหารนี้</p>";
  }
  if (result.allergens.length) {
    html += '<p class="filter-label">สารก่อภูมิแพ้ที่ตรวจพบในรายการ</p><div class="badge-row">' + result.allergens.map((a) => '<span class="allergen-chip' + (severe.some((s) => s.tag === a.tag) ? " hit" : "") + '">' + esc(a.tag) + ' (พบ "' + esc(a.word) + '")</span>').join(" ") + "</div>";
  } else {
    html += '<p class="note">ไม่พบคำที่ตรงกับพจนานุกรมสารก่อภูมิแพ้ — หมายเหตุ: การไม่พบไม่ได้แปลว่าปลอดภัยเสมอ หากไม่ทราบข้อมูลส่วนประกอบชัดเจน ควรสอบถามผู้ผลิตก่อนรับประทาน</p>';
  }
  if (result.haram.length) {
    html += '<p class="filter-label">ส่วนประกอบที่ควรระวังเกี่ยวกับสถานะฮาลาล</p><ul class="flag-list haram">' + result.haram.map((f) => "<li>⚠ " + esc(f.label) + ' — พบคำ "' + esc(f.word) + '"</li>').join("") + "</ul>";
  }
  if (result.uncertain.length) {
    html += '<p class="filter-label">ส่วนประกอบที่ยังไม่ทราบข้อมูลชัดเจน</p><ul class="flag-list uncertain">' + result.uncertain.map((f) => "<li>? " + esc(f.label) + ' — พบคำ "' + esc(f.word) + '" ระบบยังยืนยันไม่ได้ว่าปลอดภัย</li>').join("") + "</ul>";
  }
  html += '<p class="note warn">ผลลัพธ์นี้เป็นการวิเคราะห์อัตโนมัติจากข้อความที่คุณพิมพ์เท่านั้น ยังไม่ได้รับการตรวจสอบอย่างเป็นทางการ และไม่ถือเป็นการรับรองฮาลาลหรือความปลอดภัยในทางใด ทั้งนี้ระบบยังไม่รองรับการอ่านตัวอักษรจากภาพอัตโนมัติ จึงต้องพิมพ์รายการส่วนประกอบจากฉลากเอง</p>';
  card.innerHTML = html;
  el.append(card);
}

let chatStarted = false;

function toggleAssistant(force) {
  const p = byId("assistant-panel");
  const open = force !== undefined ? force : p.hidden;
  p.hidden = !open;
  if (open && !chatStarted) {
    chatStarted = true;
    addBubble(
      "bot",
      "สวัสดีค่ะ ฉันคือผู้ช่วยอัจฉริยะของ HALAL MEAL FOOD ถามเรื่องเมนูอาหาร ร้านอาหาร งบประมาณ หรือข้อจำกัดด้านอาหารของคุณได้เลย ฉันจะตอบจากข้อมูลจริงในระบบ และจะบอกตรง ๆ หากข้อมูลยังไม่แน่นอน"
    );
  }
}

function addBubble(role, html) {
  const log = byId("chat-log");
  const div = document.createElement("div");
  div.className = "bubble " + role;
  div.innerHTML = html;
  log.append(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

async function assistantReply(text) {
  const typing = addBubble("bot", '<span class="typing">กำลังหาข้อมูล...</span>');
  let html;
  try {
    html = await buildAssistantAnswer(text);
  } catch (e) {
    html = "ขออภัย ดึงข้อมูลไม่สำเร็จ: " + esc(e.message) + " ลองใหม่อีกครั้งนะ";
  }
  typing.innerHTML = html + '<p class="bubble-note">ผู้ช่วยอัตโนมัติ • ตอบจากข้อมูลในระบบ ไม่ใช่คำแนะนำทางการแพทย์</p>';
  byId("chat-log").scrollTop = 1e9;
}

function foodMiniList(list, extra) {
  if (!list.length) return '<p class="bubble-note">ไม่พบเมนูที่ตรงเงื่อนไข ลองเปลี่ยนคำถามได้นะ</p>';
  return (
    list
      .map((f) => {
        const w = intersectAllergens(f);
        return "<li><b>" + esc(f.name) + "</b> — " + f.cal + " kcal • ฿" + f.cost + (w.length ? ' <span class="warn-text">⚠ มีสารที่คุณแพ้: ' + esc(w.join(", ")) + "</span>" : "") + "</li>";
      })
      .join("") + (extra || "")
  );
}

async function buildAssistantAnswer(text) {
  const t = text.trim();
  const lower = t.toLowerCase();
  const budgetMatch = lower.match(/(\d+)\s*บาท/);
  const budget = budgetMatch ? Number(budgetMatch[1]) : null;
  await ensureFoods();

  if (/วางแผน|7\s*วัน|สัปดาห์/.test(t)) {
    const safe = FOODS.filter((f) => !intersectAllergens(f).length);
    if (safe.length < 4) return "ข้อมูลเมนูในระบบยังไม่พอให้วางแผนได้ดีนัก ลองกลับมาใหม่เมื่อมีเมนูเพิ่มนะ";
    const breakfast = safe.filter((f) => f.category === "snack" || f.category === "drink");
    const main = safe.filter((f) => f.category === "main" || f.category === "rice-noodle");
    const pick = (arr, i) => arr.length ? arr[i % arr.length] : null;
    let rows = "";
    for (let i = 0; i < 7; i++) {
      const b = pick(breakfast, i);
      const l = pick(main, i);
      const d = pick(main, i + 2);
      const s = pick(breakfast, i + 1);
      rows += "<li><b>วันที่ " + (i + 1) + "</b>: เช้า " + (b ? esc(b.name) : "-") + " • กลางวัน " + (l ? esc(l.name) : "-") + " • เย็น " + (d ? esc(d.name) : "-") + " • ของว่าง " + (s ? esc(s.name) : "-") + "</li>";
    }
    const goal = HPROFILE && HPROFILE.goal ? HPROFILE.goal : null;
    return (
      "นี่คือแผนตัวอย่าง 7 วันที่คัดเฉพาะเมนูไม่มีสารก่อภูมิแพ้ที่คุณแพ้" + (goal ? " และพยายามให้เข้ากับเป้าหมาย " + ({ lose: "ลดน้ำหนัก", sugar: "คุมน้ำตาล", clean: "กินคลีน" }[goal] || goal) : "") + ":<ul>" +
      rows +
      "</ul>เป็นข้อเสนอแนะอัตโนมัตินะ กดไปบันทึกและปรับเองได้ที่ <a href='#/planner' onclick=\"byId('assistant-close').click()\">หน้าวางแผนมื้ออาหาร</a>"
    );
  }

  if (/ร้าน|ที่ไหนดี|กินที่ไหน/.test(t)) {
    if (/ใกล้/.test(t)) return nearAnswer();
    const prov = PROVINCES.find((p) => t.includes(p));
    const rests = await api(buildRestQuery(prov ? { province: prov } : {}));
    if (!rests.length) return "ยังไม่พบร้านอาหารใน" + (prov ? "จังหวัด" + prov : "ระบบ") + " ที่ผ่านการอนุมัติ ลองระบุจังหวัดอื่น หรือรอข้อมูลร้านจริงเข้ามานะ (ข้อมูลร้านตัวอย่างมีเพียงบางจังหวัด)";
    const top = rests.slice(0, 5);
    return (
      (prov ? "ร้านอาหารในจังหวัด" + esc(prov) + " ที่พบในระบบ: " : "ร้านอาหารที่พบในระบบ: ") +
      "<ul>" +
      top
        .map((r) => {
          const st = r.halal_status === "verified" ? "ผ่านตรวจสอบฮาลาลแล้ว" : r.halal_status === "pending" ? "อยู่ระหว่างตรวจสอบ" : r.halal_status === "expired" ? "ใบรับรองหมดอายุ" : "ยังไม่ได้รับการตรวจสอบ";
          return "<li><b>" + esc(r.name) + "</b> • " + esc(r.province) + " • " + st + (r.is_demo ? " (ข้อมูลสาธิต)" : "") + "</li>";
        })
        .join("") +
      "</ul>ดูแผนที่และรีวิวได้ที่ <a href='#/restaurants' onclick=\"byId('assistant-close').click()\">หน้าร้านอาหารฮาลาล</a>" +
      (prov ? "" : " (บอกจังหวัดที่ต้องการได้เลย เช่น \"ร้านในสงขลา\")")
    );
  }

  if (budget) {
    let list = FOODS.filter((f) => f.cost <= budget && !intersectAllergens(f).length);
    list = list.slice(0, 5);
    return "เมนูที่ราคาไม่เกิน " + budget + " บาท และไม่มีสารก่อภูมิแพ้ที่คุณแพ้:<ul>" + foodMiniList(list) + "</ul>ดูรายละเอียดและวัตถุดิบได้ที่ <a href='#/nutrition' onclick=\"byId('assistant-close').click()\">หน้าข้อมูลโภชนาการ</a>";
  }

  if (/แพ้|ภูมิแพ้|สารก่อ/.test(t)) {
    if (!HPROFILE || !HPROFILE.allergies || !HPROFILE.allergies.length) {
      return 'คุณยังไม่ได้บันทึกประวัติการแพ้ในระบบ บอกฉันไม่ได้แน่ใจว่าคุณแพ้อะไร เพราะฉันไม่อยากเดาเรื่องสุขภาพ ไปบันทึกก่อนได้ที่ <a href=\'#/health\' onclick="byId(\'assistant-close\').click()">หน้าโปรไฟล์สุขภาพ</a> แล้วฉันจะช่วยคัดกรองเมนูให้อัตโนมัติ';
    }
    const safe = FOODS.filter((f) => !intersectAllergens(f).length).slice(0, 5);
    return "สารที่คุณแพ้ตามโปรไฟล์: <b>" + esc(HPROFILE.allergies.join(", ")) + "</b><br>เมนูที่ไม่มีสารเหล่านี้:<ul>" + foodMiniList(safe) + "</ul>ทุกหน้าค้นหาจะแสดงป้ายเตือนให้คุณเสมอ";
  }

  if (/ฮาลาล|รับรอง|ตรวจสอบ/.test(t)) {
    return "ระบบเราแสดงสถานะฮาลาล 4 แบบ: ผ่านการตรวจสอบแล้ว / อยู่ระหว่างตรวจสอบ / หมดอายุ / ยังไม่ได้รับการตรวจสอบ โดยร้านจะไม่ถูกรับรองอัตโนมัติ ต้องมีเจ้าหน้าที่บันทึกผลพร้อมหมายเลขใบรับรองจริง ตรวจสอบย้อนกลับได้ที่ <a href='#/halal' onclick=\"byId('assistant-close').click()\">หน้าตรวจสอบฮาลาล</a>";
  }

  if (/ยา|กินยา|ทานยา/.test(t)) {
    return "ฉันช่วยเตือนเวลารับประทานยาตามที่คุณบันทึกเองได้ แต่ฉัน<b>ไม่ให้คำแนะนำเรื่องยาและไม่วินิจฉัยโรค</b> การใช้ยาต้องเป็นตามที่แพทย์หรือเภสัชกรสั่งเท่านั้น ตั้งแจ้งเตือนได้ที่ <a href='#/medicine' onclick=\"byId('assistant-close').click()\">หน้าแจ้งเตือนการรับประทานยา</a>";
  }

  if (/กินอะไร|เมนู|แนะนำ|อาหาร|งบ/.test(t)) {
    const goal = HPROFILE && HPROFILE.goal ? HPROFILE.goal : "clean";
    let list = FOODS.filter((f) => !intersectAllergens(f).length);
    if (goal === "lose") list = list.filter((f) => f.cal <= 400);
    if (goal === "sugar") list = list.filter((f) => f.sugar <= 8);
    if (goal === "clean") list = list.filter((f) => f.healthy);
    list = list.slice(0, 5);
    const reason = goal === "lose" ? "เลือกเมนูแคลอรี่ไม่เกิน 400 kcal ให้เข้าเป้าหมายลดน้ำหนักของคุณ" : goal === "sugar" ? "เลือกเมนูน้ำตาลไม่เกิน 8 กรัมเพื่อคุมระดับน้ำตาล" : "เลือกเมนูที่ระบบว่าเป็นอาหารเพื่อสุขภาพ";
    return "วันนี้ลองเมนูเหล่านี้ไหม ฉัน" + reason + " และคัดออกเมนูที่มีสารก่อภูมิแพ้ที่คุณแพ้:<ul>" + foodMiniList(list) + "</ul>";
  }

  return 'ฉันยังไม่แน่ใจความหมายของคำถามนี้ จึงไม่อยากเดา ลองถามแบบนี้ดูนะ:<ul><li>"วันนี้ฉันควรรับประทานอะไรดี"</li><li>"แนะนำเมนูในงบ 50 บาท"</li><li>"ร้านฮาลาลใน สงขลา" หรือ "ร้านใกล้ฉัน"</li><li>"ช่วยวางแผนมื้ออาหาร 7 วัน"</li></ul>';
}

function nearAnswer() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) {
      resolve("อุปกรณ์นี้ไม่รองรับการระบุตำแหน่ง ฉันจึงหาร้านใกล้คุณไม่ได้ ลองบอกจังหวัดแทนได้นะ เช่น \"ร้านในกรุงเทพฯ\"");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const rests = await api(buildRestQuery({ lat: pos.coords.latitude, lng: pos.coords.longitude }));
          const top = rests.filter((r) => typeof r.distance === "number").slice(0, 3);
          if (!top.length) {
            resolve("ไม่พบร้านในระบบที่ระบุพิกัดไว้ใกล้ตำแหน่งคุณ (ข้อมูลร้านตัวอย่างอยู่แถวเมืองใหญ่เป็นหลัก) ลองค้นแบบระบุจังหวัดดูนะ");
            return;
          }
          resolve(
            "ร้านใกล้ตำแหน่งของคุณที่พบในระบบ:<ul>" +
              top.map((r) => "<li><b>" + esc(r.name) + "</b> • " + esc(r.province) + " • ระยะประมาณ " + r.distance + " กม." + (r.halal_status !== "verified" ? " (สถานะ: ยังไม่ผ่านการตรวจสอบ)" : "") + "</li>").join("") +
              "</ul>ดูเส้นทางได้ที่ <a href='#/restaurants' onclick=\"byId('assistant-close').click()\">หน้าร้านอาหาร</a>"
          );
        } catch (e) {
          resolve("ดึงข้อมูลร้านไม่สำเร็จ: " + esc(e.message));
        }
      },
      () => resolve("ไม่สามารถเข้าถึงตำแหน่งของคุณได้ (อาจไม่ได้อนุญาต) ลองค้นแบบระบุจังหวัดแทนนะ เช่น \"ร้านในเชียงใหม่\""),
      { timeout: 8000 }
    );
  });
}

function populateStatics() {
  PAGES.home = byId("page-home");
  PAGES.categories = byId("page-categories");
  PAGES.category = byId("page-category");
  PAGES.restaurants = byId("page-restaurants");
  PAGES.restaurant = byId("page-restaurant");
  PAGES.healthy = byId("page-healthy");
  PAGES.search = byId("page-search");
  PAGES.planner = byId("page-planner");
  PAGES.medicine = byId("page-medicine");
  PAGES.mealreminders = byId("page-mealreminders");
  PAGES.halal = byId("page-halal");
  PAGES.scan = byId("page-scan");
  PAGES.nutrition = byId("page-nutrition");
  PAGES.health = byId("page-health");
  PAGES.favorites = byId("page-favorites");
  PAGES.notifications = byId("page-notifications");
  PAGES.profile = byId("page-profile");
  PAGES.settings = byId("page-settings");
  PAGES.admin = byId("page-admin");
  PAGES.login = byId("page-login");
  PAGES.notfound = byId("page-notfound");

  const provOpts = PROVINCES.map((p) => '<option value="' + p + '">' + p + "</option>").join("");
  byId("rest-province").insertAdjacentHTML("beforeend", provOpts);
  byId("of-province").insertAdjacentHTML("beforeend", provOpts);
  byId("sr-province").insertAdjacentHTML("beforeend", provOpts);
  byId("sf-category").insertAdjacentHTML("beforeend", CATEGORIES.map((c) => '<option value="' + c.id + '">' + c.name + "</option>").join(""));
  byId("sf-allergens").innerHTML = ALLERGENS.map((a) => '<button type="button" class="chip" data-allergen="' + esc(a.tag) + '">ไม่รวม ' + esc(a.tag) + "</button>").join("");
  byId("hp-allergies").innerHTML = ALLERGENS.map((a) => '<button type="button" class="chip" data-tag="' + esc(a.tag) + '">' + esc(a.tag) + "</button>").join("");
  byId("hp-diseases").innerHTML = DISEASES.map((d) => '<button type="button" class="chip" data-tag="' + esc(d) + '">' + esc(d) + "</button>").join("");
}

function bindAll() {
  byId("home-search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = byId("home-search-input").value.trim();
    location.hash = "#/search?q=" + encodeURIComponent(v);
  });

  byId("menu-toggle").addEventListener("click", openDrawer);
  byId("drawer-close").addEventListener("click", closeDrawer);
  byId("drawer-overlay").addEventListener("click", closeDrawer);
  byId("drawer").querySelectorAll("a").forEach((a) => a.addEventListener("click", closeDrawer));

  document.addEventListener("click", (e) => {
    const back = e.target.closest(".back-btn");
    if (back) {
      e.preventDefault();
      goBack();
      return;
    }
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      toggleFav(Number(favBtn.dataset.fav));
      return;
    }
    const rec = e.target.closest("[data-recipe]");
    if (rec) {
      openRecipe(Number(rec.dataset.recipe));
      return;
    }
  });

  byId("home-dish-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    homeDishFilter = chip.dataset.filter;
    byId("home-dish-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    loadHomeDishes();
  });

  byId("dish-search").oninput = debounce(() => {
    catState.search = byId("dish-search").value.trim();
    reloadCategoryDishes();
  }, 350);
  byId("dish-sort").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    catState.sort = chip.dataset.sort;
    byId("dish-sort").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    reloadCategoryDishes();
  });

  byId("rest-search").oninput = debounce(() => {
    rstState.search = byId("rest-search").value.trim();
    reloadRestaurants();
  }, 350);
  byId("rest-province").addEventListener("change", () => {
    rstState.province = byId("rest-province").value;
    rstState.district = "";
    rstState.subdistrict = "";
    populateAreaOptions();
    reloadRestaurants();
  });
  byId("rest-district").addEventListener("change", () => {
    rstState.district = byId("rest-district").value;
    rstState.subdistrict = "";
    populateAreaOptions();
    reloadRestaurants();
  });
  byId("rest-subdistrict").addEventListener("change", () => {
    rstState.subdistrict = byId("rest-subdistrict").value;
    reloadRestaurants();
  });
  byId("rest-type").addEventListener("change", () => {
    rstState.type = byId("rest-type").value;
    reloadRestaurants();
  });
  byId("rest-halal").addEventListener("change", () => {
    rstState.halal = byId("rest-halal").value;
    reloadRestaurants();
  });
  byId("rest-near-btn").addEventListener("click", () => {
    if (!navigator.geolocation) {
      showToast("อุปกรณ์นี้ไม่รองรับการระบุตำแหน่ง");
      return;
    }
    showToast("กำลังหาตำแหน่งของคุณ...");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        reloadRestaurants({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => showToast("ไม่สามารถเข้าถึงตำแหน่งได้ ลองอนุญาตตำแหน่งในเบราว์เซอร์ดูนะ"),
      { timeout: 8000 }
    );
  });
  byId("of-types").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    if (ownerTypes.has(chip.dataset.type)) ownerTypes.delete(chip.dataset.type);
    else ownerTypes.add(chip.dataset.type);
    chip.classList.toggle("active", ownerTypes.has(chip.dataset.type));
  });
  byId("owner-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!ME) {
      byId("owner-msg").textContent = "กรุณาเข้าสู่ระบบก่อนลงทะเบียนร้านอาหาร (บัญชีผู้ใช้จะผูกกับร้าน)";
      return;
    }
    try {
      await api("/api/restaurants", {
        method: "POST",
        body: {
          name: byId("of-name").value,
          province: byId("of-province").value,
          district: byId("of-district").value,
          subdistrict: byId("of-subdistrict").value,
          hours: byId("of-hours").value,
          phone: byId("of-phone").value,
          about: byId("of-about").value,
          types: [...ownerTypes],
        },
      });
      byId("owner-msg").textContent = "ส่งข้อมูลร้านเรียบร้อย ร้านจะแสดงหลังผู้ดูแลอนุมัติ และสถานะฮาลาลเริ่มต้นเป็นยังไม่ได้รับการตรวจสอบ";
      byId("owner-form").reset();
      ownerTypes.clear();
      byId("of-types").querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      showToast("ลงทะเบียนร้านสำเร็จ รอการตรวจสอบจากผู้ดูแล");
    } catch (err) {
      byId("owner-msg").textContent = err.message;
    }
  });

  byId("healthy-search").oninput = debounce(() => {
    healthyState.search = byId("healthy-search").value.trim();
    reloadHealthy();
  }, 350);
  byId("healthy-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    healthyState.filter = chip.dataset.filter;
    byId("healthy-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    reloadHealthy();
  });

  byId("search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    reloadSearch();
  });
  byId("search-q").oninput = debounce(reloadSearch, 400);
  byId("scope-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    srchState.scope = chip.dataset.scope;
    byId("scope-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    reloadSearch();
  });
  byId("sf-allergens").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const tag = chip.dataset.allergen;
    if (srchState.exclude.includes(tag)) srchState.exclude = srchState.exclude.filter((x) => x !== tag);
    else srchState.exclude.push(tag);
    chip.classList.toggle("active", srchState.exclude.includes(tag));
    reloadSearch();
  });
  byId("sf-flags").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    if (chip.dataset.flag === "healthy") srchState.healthy = !srchState.healthy;
    if (chip.dataset.flag === "veg") srchState.veg = !srchState.veg;
    chip.classList.toggle("active", chip.dataset.flag === "healthy" ? srchState.healthy : srchState.veg);
    reloadSearch();
  });
  ["sf-category", "sf-mincost", "sf-maxcost", "sf-maxcal", "sr-province", "sr-halal", "sr-type"].forEach((id) => {
    byId(id).addEventListener("change", reloadSearch);
  });

  byId("nut-search").oninput = debounce(() => {
    nutState.search = byId("nut-search").value;
    reloadNutrition();
  }, 250);
  byId("nut-sort").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    nutState.sort = chip.dataset.sort;
    byId("nut-sort").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    reloadNutrition();
  });

  byId("fav-search").oninput = debounce(() => {
    favState.search = byId("fav-search").value;
    if (ME) reloadFavorites();
  }, 250);

  byId("halal-search").oninput = debounce(() => {
    halalState.search = byId("halal-search").value.trim();
    reloadHalal();
  }, 350);

  byId("week-prev").addEventListener("click", () => {
    weekOffset -= 1;
    reloadPlanner();
  });
  byId("week-next").addEventListener("click", () => {
    weekOffset += 1;
    reloadPlanner();
  });
  byId("planner-body").addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) {
      const [date, meal] = add.dataset.add.split("|");
      openPicker({ date: date, meal: meal, replaceId: null });
      return;
    }
    const del = e.target.closest("[data-del]");
    if (del) {
      deletePlan(Number(del.dataset.del));
      return;
    }
    const rep = e.target.closest("[data-replace]");
    if (rep) {
      const entry = PLAN.find((p) => p.id === Number(rep.dataset.replace));
      if (entry) openPicker({ date: entry.plan_date, meal: entry.meal_type, replaceId: entry.id });
    }
  });

  byId("picker-overlay").addEventListener("click", (e) => {
    if (e.target === byId("picker-overlay")) closePicker();
  });
  byId("picker-cancel").addEventListener("click", closePicker);
  byId("picker-custom-btn").addEventListener("click", commitCustom);
  byId("picker-search").oninput = debounce(() => {
    pickerState.search = byId("picker-search").value;
    renderPickerList();
  }, 250);
  byId("picker-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    pickerState.cat = chip.dataset.cat;
    byId("picker-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    renderPickerList();
  });
  byId("picker-body").addEventListener("click", (e) => {
    const item = e.target.closest("[data-pick]");
    if (item) commitPick(Number(item.dataset.pick));
  });

  byId("med-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = byId("md-name").value.trim();
    const instruction = byId("md-instruction").value.trim();
    const relation = byId("md-relation").value;
    const remind_time = byId("md-time").value;
    const days = [...byId("md-days").querySelectorAll(".chip.active")].map((c) => Number(c.dataset.day));
    if (!name) {
      byId("med-msg").textContent = "กรุณากรอกชื่อยา";
      return;
    }
    if (!remind_time) {
      byId("med-msg").textContent = "กรุณาตั้งเวลาแจ้งเตือน";
      return;
    }
    if (!days.length) {
      byId("med-msg").textContent = "เลือกอย่างน้อย 1 วัน";
      return;
    }
    const body = { name: name, instruction: instruction, relation: relation, remind_time: remind_time, days: days };
    try {
      if (medEditing) await api("/api/medicine/" + medEditing, { method: "PUT", body: body });
      else await api("/api/medicine", { method: "POST", body: body });
      showToast(medEditing ? "แก้ไขการแจ้งเตือนเรียบร้อย" : "เพิ่มการแจ้งเตือนยาเรียบร้อย");
      resetMedForm();
      reloadMeds();
    } catch (err) {
      byId("med-msg").textContent = err.message;
    }
  });
  byId("med-cancel-edit").addEventListener("click", resetMedForm);
  byId("md-days").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (chip) chip.classList.toggle("active");
  });
  byId("med-body").addEventListener("click", async (e) => {
    const toggle = e.target.closest("[data-med-toggle]");
    if (toggle) {
      const m = MEDS.find((x) => x.id === Number(toggle.dataset.medToggle));
      if (!m) return;
      try {
        await api("/api/medicine/" + m.id, { method: "PUT", body: { active: !m.active } });
        showToast(!m.active ? "เปิดใช้งานการแจ้งเตือนแล้ว" : "หยุดการแจ้งเตือนชั่วคราวแล้ว");
        reloadMeds();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }
    const edit = e.target.closest("[data-med-edit]");
    if (edit) {
      const m = MEDS.find((x) => x.id === Number(edit.dataset.medEdit));
      if (m) fillMedForm(m);
      return;
    }
    const del = e.target.closest("[data-med-delete]");
    if (del) {
      if (!window.confirm("ลบการแจ้งเตือนยานี้?")) return;
      try {
        await api("/api/medicine/" + del.dataset.medDelete, { method: "DELETE" });
        showToast("ลบการแจ้งเตือนแล้ว");
        reloadMeds();
      } catch (err) {
        showToast(err.message);
      }
    }
  });

  byId("mr-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const meal = byId("mrf-meal").value.trim();
    const time = byId("mrf-time").value;
    if (!meal) {
      byId("mr-msg").textContent = "กรุณาตั้งชื่อมื้อ/โอกาส เช่น มื้อเช้าเสริม";
      return;
    }
    try {
      await api("/api/meal-reminders", { method: "POST", body: { meal_type: meal, remind_time: time } });
      byId("mrf-meal").value = "";
      showToast("เพิ่มเวลาแจ้งเตือนเรียบร้อย");
      reloadMRem();
    } catch (err) {
      byId("mr-msg").textContent = err.message;
    }
  });
  byId("mr-body").addEventListener("click", async (e) => {
    const toggle = e.target.closest("[data-mr-toggle]");
    if (toggle) {
      const r = MREM.find((x) => x.id === Number(toggle.dataset.mrToggle));
      if (!r) return;
      try {
        await api("/api/meal-reminders/" + r.id, { method: "PUT", body: { active: !r.active } });
        showToast(!r.active ? "เปิดใช้งานแล้ว" : "ปิดการแจ้งเตือนแล้ว");
        reloadMRem();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }
    const del = e.target.closest("[data-mr-delete]");
    if (del) {
      if (!window.confirm("ลบเวลาแจ้งเตือนนี้?")) return;
      try {
        await api("/api/meal-reminders/" + del.dataset.mrDelete, { method: "DELETE" });
        showToast("ลบแจ้งเตือนแล้ว");
        reloadMRem();
      } catch (err) {
        showToast(err.message);
      }
    }
  });
  byId("mr-body").addEventListener("change", async (e) => {
    const input = e.target.closest("[data-mr-time]");
    if (!input) return;
    try {
      await api("/api/meal-reminders/" + input.dataset.mrTime, { method: "PUT", body: { remind_time: input.value } });
      showToast("แก้ไขเวลาแจ้งเตือนเรียบร้อย");
      reloadMRem();
    } catch (err) {
      showToast(err.message);
    }
  });

  byId("perm-btn").addEventListener("click", async () => {
    if (!("Notification" in window)) {
      showToast("เบราว์เซอร์นี้ไม่รองรับการแจ้งเตือน");
      return;
    }
    const result = await Notification.requestPermission();
    updatePermStatus();
    showToast(result === "granted" ? "อนุญาตการแจ้งเตือนแล้ว ระบบจะแจ้งเตือนตามเวลาที่ตั้งไว้" : "ยังไม่ได้รับอนุญาตการแจ้งเตือน");
  });
  byId("test-notif-btn").addEventListener("click", () => {
    fireNotif("ทดสอบการแจ้งเตือน", "นี่คือการแจ้งเตือนทดสอบจาก HALAL MEAL FOOD");
  });

  byId("hp-allergies").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    if (HP_ALLERGY_SEL.has(chip.dataset.tag)) HP_ALLERGY_SEL.delete(chip.dataset.tag);
    else HP_ALLERGY_SEL.add(chip.dataset.tag);
    chip.classList.toggle("active", HP_ALLERGY_SEL.has(chip.dataset.tag));
  });
  byId("hp-diseases").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    if (HP_DISEASE_SEL.has(chip.dataset.tag)) HP_DISEASE_SEL.delete(chip.dataset.tag);
    else HP_DISEASE_SEL.add(chip.dataset.tag);
    chip.classList.toggle("active", HP_DISEASE_SEL.has(chip.dataset.tag));
  });
  byId("health-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const age = Number(byId("hp-age").value);
    const weight = Number(byId("hp-weight").value);
    const height = Number(byId("hp-height").value);
    if (!age || !weight || !height) {
      byId("health-msg").textContent = "กรุณากรอกอายุ น้ำหนัก และส่วนสูงให้ครบก่อนบันทึก";
      return;
    }
    const avoid = byId("hp-avoid").value.split(",").map((s) => s.trim()).filter(Boolean);
    try {
      await api("/api/health-profile", {
        method: "PUT",
        body: {
          sex: byId("hp-sex").value,
          age: age,
          weight: weight,
          height: height,
          activity: Number(byId("hp-activity").value),
          goal: byId("hp-goal").value,
          allergies: [...HP_ALLERGY_SEL],
          diseases: [...HP_DISEASE_SEL],
          avoid: avoid,
        },
      });
      byId("health-msg").textContent = "";
      showToast("บันทึกโปรไฟล์สุขภาพเรียบร้อย");
      reloadHealth();
    } catch (err) {
      byId("health-msg").textContent = err.message;
    }
  });

  byId("profile-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const displayName = byId("pf-display").value.trim();
    if (!displayName) {
      byId("pf-msg").textContent = "กรุณากรอกชื่อที่แสดง";
      return;
    }
    try {
      const res = await api("/api/profile", { method: "PUT", body: { display_name: displayName, email: byId("pf-email").value.trim(), phone: byId("pf-phone").value.trim() } });
      ME = res.user;
      setToken(TOKEN);
      byId("pf-avatar").textContent = (ME.display_name || "?").trim().charAt(0) || "?";
      byId("pf-msg").textContent = "";
      showToast("บันทึกโปรไฟล์เรียบร้อย");
      renderProfile();
    } catch (err) {
      byId("pf-msg").textContent = err.message;
    }
  });
  byId("pf-logout").addEventListener("click", doLogout);

  byId("settings-search").oninput = debounce(() => {
    settingsSearch = byId("settings-search").value;
    renderSettingsCards();
  }, 200);
  byId("settings-body").addEventListener("click", async (e) => {
    const act = e.target.closest("[data-action]");
    if (!act) return;
    const action = act.dataset.action;
    if (action === "save-province") {
      provincePref = byId("set-province").value;
      localStorage.setItem("hmf_province", provincePref);
      showToast("บันทึกจังหวัดเริ่มต้นเรียบร้อย");
    }
    if (action === "req-perm" && "Notification" in window) {
      const result = await Notification.requestPermission();
      renderSettingsCards();
      showToast(result === "granted" ? "อนุญาตการแจ้งเตือนแล้ว" : "ยังไม่ได้รับอนุญาต");
    }
    if (action === "test-notif") fireNotif("ทดสอบการแจ้งเตือน", "นี่คือการแจ้งเตือนทดสอบจาก HALAL MEAL FOOD");
    if (action === "logout") doLogout();
  });

  byId("admin-chips").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip || chip.hidden) return;
    adminTab = chip.dataset.tab;
    byId("admin-chips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
    reloadAdmin();
  });
  byId("admin-body").addEventListener("click", async (e) => {
    const approve = e.target.closest("[data-approve]");
    if (approve) {
      try {
        await api("/api/admin/restaurants/" + approve.dataset.approve + "/approve", { method: "PUT", body: { approved: true } });
        showToast("อนุมัติร้านเรียบร้อย");
        reloadAdmin();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }
    const reject = e.target.closest("[data-reject]");
    if (reject) {
      try {
        await api("/api/admin/restaurants/" + reject.dataset.reject + "/approve", { method: "PUT", body: { approved: false } });
        showToast("ยกเลิกการแสดงผลร้านแล้ว");
        reloadAdmin();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }
    const halalSave = e.target.closest("[data-halal-save]");
    if (halalSave) {
      const card = halalSave.closest(".halal-admin-card");
      const status = card.querySelector(".hf-status").value;
      const body = {
        status: status,
        issuer: card.querySelector(".hf-issuer").value.trim(),
        cert_no: card.querySelector(".hf-cert").value.trim(),
        valid_from: card.querySelector(".hf-from").value,
        valid_until: card.querySelector(".hf-until").value,
        evidence: card.querySelector(".hf-evidence").value.trim(),
      };
      if (status === "verified" && (!body.issuer || !body.cert_no || !body.valid_until)) {
        showToast("การรับรองต้องมีหน่วยงานผู้ออก หมายเลขใบรับรอง และวันหมดอายุครบ");
        return;
      }
      try {
        await api("/api/admin/halal/" + halalSave.dataset.halalSave, { method: "PUT", body: body });
        showToast("บันทึกผลการตรวจสอบเรียบร้อย");
        reloadAdmin();
      } catch (err) {
        showToast(err.message);
      }
      return;
    }
    const reportBtn = e.target.closest("[data-report-status]");
    if (reportBtn) {
      const [id, status] = reportBtn.dataset.reportStatus.split("|");
      try {
        await api("/api/admin/reports/" + id, { method: "PUT", body: { status: status } });
        showToast("บันทึกสถานะรายงานแล้ว");
        reloadAdmin();
      } catch (err) {
        showToast(err.message);
      }
    }
  });
  byId("admin-body").addEventListener("change", async (e) => {
    const roleSel = e.target.closest("[data-role-user]");
    if (!roleSel) return;
    try {
      await api("/api/admin/users/" + roleSel.dataset.roleUser + "/role", { method: "PUT", body: { role: roleSel.value } });
      showToast("เปลี่ยนสิทธิ์ผู้ใช้เรียบร้อย");
    } catch (err) {
      showToast(err.message);
    }
  });

  byId("login-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await api("/api/auth/login", { method: "POST", body: { username: byId("lf-username").value.trim(), password: byId("lf-password").value } });
      ME = res.user;
      setToken(res.token);
      await afterLoginLoad();
      showToast("ยินดีต้อนรับ " + ME.display_name);
      location.hash = loginNext && loginNext !== "#/login" ? loginNext : "#/";
    } catch (err) {
      byId("login-err").textContent = err.message;
    }
  });
  byId("reg-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const res = await api("/api/auth/register", { method: "POST", body: { username: byId("rf-username").value.trim(), display_name: byId("rf-display").value.trim(), password: byId("rf-password").value } });
      ME = res.user;
      setToken(res.token);
      await afterLoginLoad();
      showToast("สมัครสมาชิกสำเร็จ ยินดีต้อนรับ " + ME.display_name);
      location.hash = "#/";
    } catch (err) {
      byId("reg-err").textContent = err.message;
    }
  });

  byId("scan-file").addEventListener("change", () => {
    const file = byId("scan-file").files[0];
    if (!file) {
      byId("scan-img-wrap").hidden = true;
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      byId("scan-img").src = reader.result;
      byId("scan-img-wrap").hidden = false;
    };
    reader.readAsDataURL(file);
  });
  byId("scan-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = byId("scan-text").value.trim();
    if (!text) {
      byId("scan-msg").textContent = "กรุณาพิมพ์รายการส่วนประกอบจากฉลากก่อนวิเคราะห์ (ระบบยังอ่านตัวอักษรจากภาพอัตโนมัติไม่ได้)";
      return;
    }
    byId("scan-msg").textContent = "";
    renderScanResult(byId("scan-body"), text);
    showToast("วิเคราะห์เสร็จเรียบร้อย ผลลัพธ์เป็นการวิเคราะห์อัตโนมัติเท่านั้น");
  });

  byId("assistant-fab").addEventListener("click", () => toggleAssistant());
  byId("assistant-close").addEventListener("click", () => toggleAssistant(false));
  byId("chat-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const text = byId("chat-input").value.trim();
    if (!text) return;
    byId("chat-input").value = "";
    addBubble("user", esc(text));
    assistantReply(text);
  });
  byId("chat-suggest").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-ask]");
    if (!chip) return;
    addBubble("user", esc(chip.dataset.ask));
    assistantReply(chip.dataset.ask);
  });

  byId("modal-close").addEventListener("click", closeRecipe);
  byId("recipe-modal").addEventListener("click", (e) => {
    if (e.target === byId("recipe-modal")) closeRecipe();
  });
}

async function doLogout() {
  try {
    await api("/api/auth/logout", { method: "POST" });
  } catch (e) {}
  setToken("");
  ME = null;
  HPROFILE = null;
  FAV_IDS = new Set();
  MEDS = [];
  MREM = [];
  showToast("ออกจากระบบเรียบร้อย");
  location.hash = "#/";
  handleRoute();
}

async function toggleFav(id) {
  if (!ME) {
    showToast("กรุณาเข้าสู่ระบบเพื่อบันทึกเมนูโปรด");
    return;
  }
  try {
    if (FAV_IDS.has(id)) {
      await api("/api/favorites/" + id, { method: "DELETE" });
      FAV_IDS.delete(id);
      showToast("ลบออกจากรายการโปรดแล้ว");
    } else {
      await api("/api/favorites", { method: "POST", body: { food_id: id } });
      FAV_IDS.add(id);
      showToast("เพิ่มในรายการโปรดแล้ว");
    }
    document.querySelectorAll("[data-fav]").forEach((b) => {
      if (Number(b.dataset.fav) === id) b.classList.toggle("active", FAV_IDS.has(id));
    });
    if (!PAGES.favorites.hidden) reloadFavorites();
  } catch (e) {
    showToast(e.message);
  }
}

async function boot() {
  populateStatics();
  bindAll();
  notifLog = [];
  try {
    notifLog = JSON.parse(localStorage.getItem("hmf_notif_log") || "[]");
  } catch (e) {}
  if (TOKEN) {
    try {
      ME = (await api("/api/auth/me")).user;
      setToken(TOKEN);
      await afterLoginLoad();
    } catch (e) {
      setToken("");
    }
  }
  window.addEventListener("hashchange", handleRoute);
  await handleRoute();
  setInterval(tickReminders, 20000);
}

boot();
