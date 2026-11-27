// Household state: the seed books from data.js, plus the family's own edits.
// Edits live in localStorage under one key, so a refresh keeps them; the seed
// data itself is never overwritten and Reset restores it exactly.
import { BILLS, CATEGORIES, GOALS, HOUSEHOLD, NEEDS, OCTOBER, TRANSACTIONS, WANTS } from "./data.js";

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

// Spending per week of November, from the ledger's own dates. Week 4 runs to
// the end of the month; only 22-24 Nov have spending so far.
export function weeklySpending() {
  const weeks = [
    { label: "Week 1 · 1-7 Nov", from: "2026-11-01", to: "2026-11-07", color: "#1d5c47" },
    { label: "Week 2 · 8-14 Nov", from: "2026-11-08", to: "2026-11-14", color: "#2563eb" },
    { label: "Week 3 · 15-21 Nov", from: "2026-11-15", to: "2026-11-21", color: "#b45309" },
    { label: "Week 4 · 22-30 Nov", from: "2026-11-22", to: "2026-11-30", color: "#7c3aed" },
  ];
  return weeks.map((w) => ({
    ...w,
    value: state.transactions
      .filter((t) => t.date >= w.from && t.date <= w.to)
      .reduce((sum, t) => sum + t.amount, 0),
  }));
}

// The 50/30/20 split: needs and wants from the ledger, savings as income left.
export function needsWantsSavings() {
  const spent = spentByCategory();
  const needs = NEEDS.reduce((sum, name) => sum + (spent.get(name) ?? 0), 0);
  const wants = WANTS.reduce((sum, name) => sum + (spent.get(name) ?? 0), 0);
  const income = totalIncome();
  return [
    { name: "Needs", value: needs, rule: 50, color: "#1d5c47", aboveIsBad: true },
    { name: "Wants", value: wants, rule: 30, color: "#b45309", aboveIsBad: true },
    { name: "Savings", value: income - needs - wants, rule: 20, color: "#2563eb", aboveIsBad: false },
  ];
}

// November vs October, one row per category; totals and differences computed here.
export function octoberComparison() {
  const spent = spentByCategory();
  return CATEGORIES.map((c) => {
    const oct = OCTOBER.find((o) => o.category === c.name)?.spent ?? 0;
    const nov = spent.get(c.name) ?? 0;
    return { name: c.name, color: c.color, oct, nov, diff: nov - oct };
  });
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
