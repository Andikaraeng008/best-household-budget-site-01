// Household state: the seed books from data.js, plus the family's own edits.
// Edits live in localStorage under one key, so a refresh keeps them; the seed
// data itself is never overwritten and Reset restores it exactly.
import { BILLS, CATEGORIES, GOALS, HOUSEHOLD, TRANSACTIONS } from "./data.js";

const STORAGE_KEY = "hearth-ledger-nov-2026-v1";

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch {
    return null; // private mode or blocked storage: the site still works on seed data
  }
}

function save(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // storage full or blocked — the page keeps working for this visit
  }
}

function freshState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

export const state = loadSaved() ?? freshState();

export function persist() {
  save(state);
}

export function resetBooks() {
  const fresh = freshState();
  state.transactions = fresh.transactions;
  state.bills = fresh.bills;
  state.goals = fresh.goals;
  save(state);
}

// --- Derived figures: every view reads these, so all pages agree. ---
export function totalIncome() {
  return HOUSEHOLD.income.reduce((sum, row) => sum + row.amount, 0);
}

export function totalSpent() {
  return state.transactions.reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory() {
  const spent = new Map(CATEGORIES.map((c) => [c.name, 0]));
  for (const t of state.transactions) spent.set(t.category, (spent.get(t.category) ?? 0) + t.amount);
  return spent;
}

export function categoryColor(name) {
  return CATEGORIES.find((c) => c.name === name)?.color ?? "#475569";
}

export function budgetRows() {
  const spent = spentByCategory();
  return CATEGORIES.map((c) => ({
    ...c,
    spent: spent.get(c.name) ?? 0,
    left: c.limit - (spent.get(c.name) ?? 0),
  }));
}

export function totalBudgetLimit() {
  return CATEGORIES.reduce((sum, c) => sum + c.limit, 0);
}

export function unpaidBills() {
  return state.bills.filter((b) => !b.paid);
}

export function billsDueTotal() {
  return unpaidBills().reduce((sum, b) => sum + b.amount, 0);
}

// --- Edits ---
export function addTransaction({ date, description, category, amount }) {
  const id = "u" + Date.now().toString(36);
  state.transactions.push({ id, date, description, category, amount });
  state.transactions.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
  save(state);
  return id;
}

export function deleteTransaction(id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  save(state);
}

export function markBillPaid(id, paid) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) {
    bill.paid = paid;
    save(state);
  }
}

export function addToGoal(id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal && amount > 0) {
    goal.saved = Math.round((goal.saved + amount) * 100) / 100;
    save(state);
  }
}

export function sortedTransactions() {
  return [...state.transactions].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}
