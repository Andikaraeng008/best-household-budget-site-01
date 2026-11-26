// Budgets view: one progress bar per category, computed live from the ledger.
// Over budget shows red, 85%+ shows amber, the rest green.
import { money, pct } from "./format.js";
import { budgetRows, totalBudgetLimit, totalSpent } from "./store.js";

export function renderBudgets(view) {
  const rows = budgetRows();
  const limit = totalBudgetLimit();
  const spent = totalSpent();
  const over = rows.filter((r) => r.spent > r.limit);
  const near = rows.filter((r) => r.spent <= r.limit && pct(r.spent, r.limit) >= 85);

  view.innerHTML = `
    <h1>Budgets — ${money(spent)} of ${money(limit)}</h1>
    <p class="lede">Twelve envelopes for November, set at the start of the month. Spent comes straight
    from the transaction ledger, so adding or deleting a purchase moves these bars.
    ${over.length ? `<strong class="bad">${over.length} categor${over.length === 1 ? "y is" : "ies are"} over budget.</strong>` : "Nothing is over budget yet."}
    ${near.length ? `${near.length} more ${near.length === 1 ? "is" : "are"} past 85%.` : ""}</p>

    <div class="grid grid-3 mt">
      <div class="card"><div class="stat-label">Total budget</div><div class="stat-value">${money(limit)}</div><div class="stat-sub">12 categories · Nov 2026</div></div>
      <div class="card"><div class="stat-label">Spent</div><div class="stat-value">${money(spent)}</div><div class="stat-sub">${pct(spent, limit)}% of the month's plan</div></div>
      <div class="card"><div class="stat-label">Still in the envelopes</div><div class="stat-value ${limit - spent >= 0 ? "good" : "bad"}">${money(limit - spent)}</div><div class="stat-sub">${over.length ? "Over in " + over.map((r) => r.name).join(", ") : "Every category inside its limit"}</div></div>
    </div>

    <div class="card mt">
      <h2>Each category</h2>
      ${rows.map((r) => {
        const used = pct(r.spent, r.limit);
        const cls = used > 100 ? "over" : used >= 85 ? "near" : "";
        const status = used > 100 ? `<span class="pill pill-red">Over by ${money(r.spent - r.limit)}</span>`
          : used >= 85 ? `<span class="pill pill-amber">Almost there</span>`
          : `<span class="pill pill-green">On track</span>`;
        return `
        <div class="budget-row">
          <div class="budget-head"><span><span class="cat-dot" style="background:${r.color}"></span>${r.name}</span><span>${money(r.spent)} / ${money(r.limit)} · ${used}%</span></div>
          <div class="bar"><i class="${cls}" style="width:${Math.min(100, used)}%"></i></div>
          <div class="budget-meta"><span>${status}</span><span>${r.left >= 0 ? money(r.left) + " left" : money(-r.left) + " over"}</span></div>
        </div>`;
      }).join("")}
    </div>

    <p class="tip mt"><strong>How the Alvarez family sets a budget:</strong> rent and bills first, then groceries
    at last month's actual spend, then fun money last — Dining Out and Entertainment share one $440 pot, so a big
    dinner means a quiet weekend. That rule is why nothing is over budget with five days left.</p>`;
}
