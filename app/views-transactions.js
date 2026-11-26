// Transactions view: the full ledger with search, category filter, add and
// delete. Every change updates the dashboard and budgets immediately.
import { CATEGORIES } from "./data.js";
import { escapeHtml, money, shortDate } from "./format.js";
import { addTransaction, deleteTransaction, sortedTransactions, state, totalSpent } from "./store.js";

let filterCategory = "All";
let searchText = "";

export function renderTransactions(view) {
  const all = sortedTransactions();
  const shown = all.filter(
    (t) =>
      (filterCategory === "All" || t.category === filterCategory) &&
      (searchText === "" || (t.description + " " + t.category).toLowerCase().includes(searchText)),
  );
  const shownTotal = shown.reduce((sum, t) => sum + t.amount, 0);

  view.innerHTML = `
    <h1>Transactions — ${all.length} in November</h1>
    <p class="lede">Every dollar the Alvarez household spent, 1–25 Nov 2026. Total ${money(totalSpent())}.
    Search it, filter by category, add a new one or delete a mistake — the dashboard and budgets follow.</p>

    <div class="toolbar">
      <input type="search" id="tx-search" placeholder="Search transactions — try “Costco” or “gas”" value="${escapeHtml(searchText)}" aria-label="Search transactions">
      <select id="tx-filter" aria-label="Filter by category">
        <option ${filterCategory === "All" ? "selected" : ""}>All</option>
        ${CATEGORIES.map((c) => `<option ${filterCategory === c.name ? "selected" : ""}>${c.name}</option>`).join("")}
      </select>
      <span class="muted">${shown.length} shown · ${money(shownTotal)}</span>
    </div>

    <div class="card">
      <table>
        <tr><th>Date</th><th>Description</th><th class="hide-phone">Category</th><th class="num">Amount</th><th></th></tr>
        ${shown.map((t) => `<tr>
          <td>${shortDate(t.date)}</td>
          <td>${escapeHtml(t.description)}</td>
          <td class="hide-phone"><span class="cat-dot" style="background:${CATEGORIES.find((c) => c.name === t.category)?.color ?? "#475569"}"></span>${t.category}</td>
          <td class="num">${money(t.amount)}</td>
          <td class="num"><button class="btn btn-danger btn-small" data-delete="${t.id}">Delete</button></td>
        </tr>`).join("") || `<tr><td colspan="5" class="empty">No transactions match — clear the search or pick another category.</td></tr>`}
      </table>
    </div>

    <details class="add-box card" id="add-box">
      <summary>Add a transaction</summary>
      <form class="add-form" id="add-form">
        <label>Date <input type="date" name="date" value="2026-11-25" min="2026-11-01" max="2026-11-30" required></label>
        <label>Amount (USD) <input type="number" name="amount" min="0.01" step="0.01" placeholder="42.50" required></label>
        <label class="full">Description <input type="text" name="description" maxlength="80" placeholder="e.g. H-E-B — weekly shop" required></label>
        <label>Category
          <select name="category">${CATEGORIES.map((c) => `<option>${c.name}</option>`).join("")}</select>
        </label>
        <div class="form-actions">
          <button class="btn btn-primary" type="submit">Add transaction</button>
          <span class="form-error" id="add-error" role="alert"></span>
        </div>
      </form>
    </details>`;

  const search = view.querySelector("#tx-search");
  search.addEventListener("input", () => {
    searchText = search.value.trim().toLowerCase();
    renderTransactions(view);
    const again = view.querySelector("#tx-search");
    again.focus();
    again.setSelectionRange(again.value.length, again.value.length);
  });
  view.querySelector("#tx-filter").addEventListener("change", (event) => {
    filterCategory = event.target.value;
    renderTransactions(view);
  });
  view.querySelectorAll("[data-delete]").forEach((button) =>
    button.addEventListener("click", () => {
      deleteTransaction(button.dataset.delete);
      renderTransactions(view);
    }),
  );
  view.querySelector("#add-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = new FormData(event.target);
    const amount = Number(form.get("amount"));
    const error = view.querySelector("#add-error");
    if (!Number.isFinite(amount) || amount <= 0) {
      error.textContent = "Enter an amount above $0.";
      return;
    }
    addTransaction({
      date: String(form.get("date")),
      description: String(form.get("description")).trim(),
      category: String(form.get("category")),
      amount: Math.round(amount * 100) / 100,
    });
    searchText = "";
    filterCategory = "All";
    renderTransactions(view);
    const box = view.querySelector("#add-box");
    box.open = false;
  });
}

export function resetTransactionFilters() {
  filterCategory = "All";
  searchText = "";
}
