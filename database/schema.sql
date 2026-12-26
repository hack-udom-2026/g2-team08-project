CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  display_name TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  salt TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user',
  email TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id INTEGER NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS foods (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE,
  name TEXT NOT NULL,
  name_en TEXT DEFAULT '',
  category TEXT NOT NULL,
  img TEXT DEFAULT '',
  cal INTEGER DEFAULT 0,
  sugar INTEGER DEFAULT 0,
  fat INTEGER DEFAULT 0,
  protein INTEGER DEFAULT 0,
  cost INTEGER DEFAULT 0,
  ingredients TEXT DEFAULT '[]',
  allergens TEXT DEFAULT '[]',
  healthy INTEGER DEFAULT 0,
  veg INTEGER DEFAULT 0,
  is_demo INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS restaurants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  province TEXT NOT NULL,
  district TEXT DEFAULT '',
  subdistrict TEXT DEFAULT '',
  lat REAL,
  lng REAL,
  types TEXT DEFAULT '[]',
  hours TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  about TEXT DEFAULT '',
  owner_id INTEGER,
  approved INTEGER DEFAULT 0,
  is_demo INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS halal_certs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  target_type TEXT NOT NULL,
  target_id INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'unverified',
  issuer TEXT DEFAULT '',
  cert_no TEXT DEFAULT '',
  valid_from TEXT DEFAULT '',
  valid_until TEXT DEFAULT '',
  verified_at TEXT DEFAULT '',
  verified_by TEXT DEFAULT '',
  evidence TEXT DEFAULT ''
);

CREATE TABLE IF NOT EXISTS reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  restaurant_id INTEGER NOT NULL,
  user_id INTEGER NOT NULL,
  display_name TEXT DEFAULT '',
  rating INTEGER NOT NULL,
  comment TEXT DEFAULT '',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS restaurant_menu_items (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  restaurant_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  price REAL NOT NULL DEFAULT 0,
  note TEXT DEFAULT '',
  is_demo INTEGER DEFAULT 0
);

CREATE TABLE IF NOT EXISTS favorites (
  user_id INTEGER NOT NULL,
  food_id INTEGER NOT NULL,
  PRIMARY KEY (user_id, food_id)
);

CREATE TABLE IF NOT EXISTS meal_plans (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  plan_date TEXT NOT NULL,
  meal_type TEXT NOT NULL,
  food_id INTEGER,
  custom_name TEXT
);

CREATE TABLE IF NOT EXISTS medicine_reminders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  name TEXT NOT NULL,
  instruction TEXT DEFAULT '',
  relation TEXT DEFAULT 'none',
  remind_time TEXT NOT NULL,
  days TEXT DEFAULT '[0,1,2,3,4,5,6]',
  active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS meal_reminders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER NOT NULL,
  meal_type TEXT NOT NULL,
  remind_time TEXT NOT NULL,
  active INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS health_profiles (
  user_id INTEGER PRIMARY KEY,
  sex TEXT DEFAULT '',
  age INTEGER,
  weight REAL,
  height REAL,
  activity REAL DEFAULT 1.375,
  goal TEXT DEFAULT 'clean',
  allergies TEXT DEFAULT '[]',
  diseases TEXT DEFAULT '[]',
  avoid TEXT DEFAULT '[]',
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS reports (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id INTEGER,
  target_type TEXT DEFAULT '',
  target_id INTEGER,
  message TEXT DEFAULT '',
  status TEXT DEFAULT 'open',
  created_at TEXT DEFAULT (datetime('now'))
);
