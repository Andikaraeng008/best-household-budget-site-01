// Entry point: a tiny hash router. #/dashboard, #/transactions, #/budgets,
// #/bills and #/insights each render their view into #view and highlight
// their nav link. No framework, no network — the views import the store and draw themselves.
import { renderDashboard } from "./views-dashboard.js";
import { renderTransactions, resetTransactionFilters } from "./views-transactions.js";
import { renderBudgets } from "./views-budgets.js";
import { renderBills } from "./views-bills.js";
import { renderInsights } from "./views-insights.js";

const ROUTES = {
  dashboard: renderDashboard,
  transactions: renderTransactions,
  budgets: renderBudgets,
  bills: renderBills,
  insights: renderInsights,
};

const view = document.getElementById("view");

function currentRoute() {
  const hash = location.hash.replace(/^#\/?/, "").split("?")[0];
  return ROUTES[hash] ? hash : "dashboard";
}

function render() {
  const route = currentRoute();
  if (route === "transactions") resetTransactionFilters();
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === route);
  });
  ROUTES[route](view);
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", render);
render();
