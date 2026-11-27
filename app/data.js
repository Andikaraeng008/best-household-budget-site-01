// Seed books for the Alvarez household, November 2026. Every figure below is the
// family's real month so far (1–25 Nov). The dashboard, budgets and charts all
// compute from these same rows, so the numbers on every page agree.
export const HOUSEHOLD = {
  name: "The Alvarez Family",
  month: "November 2026",
  members: "Daniel & Maria Alvarez, Sofia (9) and Leo (6), Austin TX",
  income: [
    { source: "Daniel — software support salary", amount: 4850 },
    { source: "Maria — part-time clinic shifts", amount: 2150 },
  ],
};

export const CATEGORIES = [
  { name: "Groceries", color: "#1d5c47", limit: 880 },
  { name: "Dining Out", color: "#b45309", limit: 260 },
  { name: "Transport", color: "#2563eb", limit: 360 },
  { name: "Utilities", color: "#7c3aed", limit: 310 },
  { name: "Housing", color: "#0f766e", limit: 1450 },
  { name: "Entertainment", color: "#db2777", limit: 180 },
  { name: "Health", color: "#0891b2", limit: 240 },
  { name: "Kids & School", color: "#65a30d", limit: 300 },
  { name: "Clothing", color: "#9333ea", limit: 200 },
  { name: "Home & Garden", color: "#a16207", limit: 180 },
  { name: "Subscriptions", color: "#475569", limit: 60 },
  { name: "Personal", color: "#be185d", limit: 120 },
];

// id, date (2026-11-*), description, category, amount (USD, expenses positive)
export const TRANSACTIONS = [
  { id: "t01", date: "2026-11-01", description: "November rent — Maple Court Apt 4B", category: "Housing", amount: 1450.00 },
  { id: "t02", date: "2026-11-01", description: "Shell — gas, Daniel's car", category: "Transport", amount: 52.00 },
  { id: "t03", date: "2026-11-02", description: "Whole Foods — weekly shop", category: "Groceries", amount: 148.20 },
  { id: "t04", date: "2026-11-02", description: "Netflix — monthly plan", category: "Subscriptions", amount: 15.99 },
  { id: "t05", date: "2026-11-03", description: "Luigi's Trattoria — family dinner", category: "Dining Out", amount: 58.40 },
  { id: "t06", date: "2026-11-04", description: "School lunch accounts — Sofia & Leo", category: "Kids & School", amount: 65.00 },
  { id: "t07", date: "2026-11-05", description: "Trader Joe's — weekly shop", category: "Groceries", amount: 86.40 },
  { id: "t08", date: "2026-11-05", description: "Home Depot — LED bulbs & tools", category: "Home & Garden", amount: 38.40 },
  { id: "t09", date: "2026-11-06", description: "CVS Pharmacy — Leo's allergy medicine", category: "Health", amount: 42.30 },
  { id: "t10", date: "2026-11-07", description: "Shell — gas, Maria's car", category: "Transport", amount: 48.50 },
  { id: "t11", date: "2026-11-07", description: "Alamo Drafthouse — movie night", category: "Entertainment", amount: 34.00 },
  { id: "t12", date: "2026-11-08", description: "Sushi Sakura — date night", category: "Dining Out", amount: 74.20 },
  { id: "t13", date: "2026-11-08", description: "Great Clips — Daniel haircut", category: "Personal", amount: 35.00 },
  { id: "t14", date: "2026-11-09", description: "Farmers market — vegetables & eggs", category: "Groceries", amount: 42.75 },
  { id: "t15", date: "2026-11-09", description: "Target — Leo's school shoes", category: "Clothing", amount: 68.00 },
  { id: "t16", date: "2026-11-10", description: "CapMetro — monthly bus passes x2", category: "Transport", amount: 60.00 },
  { id: "t17", date: "2026-11-10", description: "Spotify — family plan", category: "Subscriptions", amount: 10.99 },
  { id: "t18", date: "2026-11-11", description: "Piano lessons — Sofia, November", category: "Kids & School", amount: 90.00 },
  { id: "t19", date: "2026-11-12", description: "Costco — bulk groceries", category: "Groceries", amount: 212.60 },
  { id: "t20", date: "2026-11-12", description: "Austin Energy — electric bill", category: "Utilities", amount: 132.40 },
  { id: "t21", date: "2026-11-13", description: "ACL Live — concert tickets x2", category: "Entertainment", amount: 89.00 },
  { id: "t22", date: "2026-11-14", description: "Domino's — Friday pizza night", category: "Dining Out", amount: 32.50 },
  { id: "t23", date: "2026-11-14", description: "Barnes & Noble — Sofia's books", category: "Personal", amount: 22.40 },
  { id: "t24", date: "2026-11-15", description: "Spectrum — internet bill", category: "Utilities", amount: 79.00 },
  { id: "t25", date: "2026-11-15", description: "Shell — gas, Daniel's car", category: "Transport", amount: 55.25 },
  { id: "t26", date: "2026-11-15", description: "iCloud — 200 GB storage", category: "Subscriptions", amount: 9.99 },
  { id: "t27", date: "2026-11-16", description: "Whole Foods — weekly shop", category: "Groceries", amount: 96.10 },
  { id: "t28", date: "2026-11-16", description: "Old Navy — winter coats for the kids", category: "Clothing", amount: 124.00 },
  { id: "t29", date: "2026-11-17", description: "Bright Smiles Dental — Leo check-up", category: "Health", amount: 120.00 },
  { id: "t30", date: "2026-11-18", description: "Austin Water — water bill", category: "Utilities", amount: 64.20 },
  { id: "t31", date: "2026-11-18", description: "Staples — school supplies", category: "Kids & School", amount: 47.80 },
  { id: "t32", date: "2026-11-19", description: "Downtown parking — clinic visit", category: "Transport", amount: 24.00 },
  { id: "t33", date: "2026-11-19", description: "Garden center — herbs & pots", category: "Home & Garden", amount: 26.75 },
  { id: "t34", date: "2026-11-20", description: "Trader Joe's — weekly shop", category: "Groceries", amount: 74.55 },
  { id: "t35", date: "2026-11-20", description: "Austin Chronicle — digital subscription", category: "Subscriptions", amount: 12.00 },
  { id: "t36", date: "2026-11-21", description: "Thai Kitchen — takeout", category: "Dining Out", amount: 46.80 },
  { id: "t37", date: "2026-11-21", description: "Toy Chest — board game for Leo", category: "Entertainment", amount: 28.50 },
  { id: "t38", date: "2026-11-22", description: "Shell — gas, Maria's car", category: "Transport", amount: 49.80 },
  { id: "t39", date: "2026-11-22", description: "Planet Fitness — monthly membership", category: "Health", amount: 45.00 },
  { id: "t40", date: "2026-11-23", description: "Costco — bulk groceries", category: "Groceries", amount: 168.30 },
  { id: "t41", date: "2026-11-24", description: "H-E-B coffee & pastries — school run", category: "Dining Out", amount: 18.60 },
];

// Bills: due dates in November 2026; status follows from the books, not from today.
export const BILLS = [
  { id: "b01", name: "Rent — Maple Court Apt 4B", amount: 1450.00, due: "2026-11-01", paid: true, autopay: true },
  { id: "b02", name: "Austin Energy — electricity", amount: 132.40, due: "2026-11-12", paid: true, autopay: true },
  { id: "b03", name: "Spectrum — internet 500 Mbps", amount: 79.00, due: "2026-11-15", paid: true, autopay: true },
  { id: "b04", name: "Austin Water", amount: 64.20, due: "2026-11-18", paid: true, autopay: false },
  { id: "b05", name: "T-Mobile — 2 lines", amount: 112.00, due: "2026-11-20", paid: false, autopay: false },
  { id: "b06", name: "Planet Fitness — membership", amount: 45.00, due: "2026-11-22", paid: true, autopay: true },
  { id: "b07", name: "Geico — car insurance", amount: 148.00, due: "2026-11-24", paid: false, autopay: false },
  { id: "b08", name: "State Farm — renters insurance", amount: 96.00, due: "2026-11-27", paid: false, autopay: false },
];

export const GOALS = [
  { id: "g01", name: "Emergency fund — 6 months of essentials", saved: 7450, target: 10000, note: "$2,550 to go · at $600/mo, done by March 2027" },
  { id: "g02", name: "Family vacation — Big Bend road trip", saved: 1850, target: 3000, note: "$1,150 to go · leaving 12 June 2027" },
  { id: "g03", name: "New car down payment", saved: 4200, target: 8000, note: "$3,800 to go · trading in the 2016 Civic" },
  { id: "g04", name: "Kids' college fund — Sofia & Leo", saved: 2300, target: 5000, note: "$2,700 to go · $150/mo automatic" },
];

export const MONTHLY_TIP =
  "Groceries are 94% of their $880 budget with five days left. The two Costco runs ($212.60 + $168.30) " +
  "did most of it. One more big shop would tip the category over, so a $45 H-E-B top-up instead keeps November on plan.";

// October 2026 actuals, same categories, for the November vs October comparison.
// Income was $7,000 in October too; the site computes every total and difference.
export const OCTOBER = [
  { category: "Housing", spent: 1450.00 },
  { category: "Groceries", spent: 812.45 },
  { category: "Dining Out", spent: 244.10 },
  { category: "Transport", spent: 301.20 },
  { category: "Utilities", spent: 268.90 },
  { category: "Entertainment", spent: 164.00 },
  { category: "Health", spent: 198.75 },
  { category: "Kids & School", spent: 226.40 },
  { category: "Clothing", spent: 143.00 },
  { category: "Home & Garden", spent: 96.30 },
  { category: "Subscriptions", spent: 48.97 },
  { category: "Personal", spent: 71.20 },
];

// The 50/30/20 split: which categories count as needs and which as wants.
// Savings is whatever income is left after spending, computed live.
export const NEEDS = ["Housing", "Groceries", "Transport", "Utilities", "Health", "Kids & School", "Clothing"];
export const WANTS = ["Dining Out", "Entertainment", "Home & Garden", "Subscriptions", "Personal"];
