// Dashboard view: the month at a glance — income vs spent, budget health,
// spending chart, biggest categories and what is still due.
import { HOUSEHOLD, MONTHLY_TIP } from "./data.js";
import { money, moneyShort, pct, shortDate } from "./format.js";
import {
  billsDueTotal,
  budgetRows,
  sortedTransactions,
  state,
  totalBudgetLimit,
  totalIncome,
  totalSpent,
  unpaidBills,
} from "./store.js";
import { drawBarChart, drawDonut } from "./charts.js";

export function renderDashboard(view) {
  const income = totalIncome();
  const spent = totalSpent();
  const left = income - spent;
  const savingsRate = pct(left, income);
  const budgetLimit = totalBudgetLimit();
  const budgetUsed = pct(spent, budgetLimit);
  const due = unpaidBills();
  const rows = budgetRows().sort((a, b) => b.spent - a.spent);
  const recent = sortedTransactions().slice(0, 6);
  const topCategories = rows.slice(0, 5);

  view.innerHTML = `
    <div class="section-head">
      <div>
        <h1>November is on track — ${money(left)} left to save</h1>
        <p class="lede">${HOUSEHOLD.name} · ${HOUSEHOLD.members}. Income ${money(income)} a month,
        ${money(spent)} spent so far (1–25 Nov), saving ${savingsRate}% of what came in.</p>
      </div>
    </div>

    <div class="grid grid-4 mt">
      <div class="card">
        <div class="stat-label">Income · Nov</div>
        <div class="stat-value">${money(income)}</div>
        <div class="stat-sub">Daniel ${money(4850)} + Maria ${money(2150)}</div>
      </div>
      <div class="card">
        <div class="stat-label">Spent so far</div>
        <div class="stat-value">${money(spent)}</div>
        <div class="stat-sub">${budgetUsed}% of the ${money(budgetLimit)} budget</div>
      </div>
      <div class="card">
        <div class="stat-label">Left to save</div>
        <div class="stat-value good">${money(left)}</div>
        <div class="stat-sub">Savings rate ${savingsRate}% — target 40%</div>
      </div>
      <div class="card">
        <div class="stat-label">Bills still due</div>
        <div class="stat-value ${due.length ? "warn" : "good"}">${money(billsDueTotal())}</div>
        <div class="stat-sub">${due.length} unpaid · next: ${due[0] ? due[0].name : "none"}</div>
      </div>
    </div>

    <div class="grid grid-2 mt">
      <div class="card">
        <h2>Spending by category <a class="more" href="#/budgets">All budgets →</a></h2>
        <canvas class="chart" id="chart-bars" aria-label="Bar chart of spending by category"></canvas>
        <div class="legend">${rows.slice(0, 8).map((r) => `<span><span class="cat-dot" style="background:${r.color}"></span>${r.name}</span>`).join("")}</div>
      </div>
      <div class="card">
        <h2>Where the money went</h2>
        <canvas class="chart" id="chart-donut" aria-label="Donut chart of the five biggest categories"></canvas>
        <table>
          ${topCategories.map((r) => `<tr><td><span class="cat-dot" style="background:${r.color}"></span>${r.name}</td><td class="num">${money(r.spent)}</td><td class="num muted">${pct(r.spent, spent)}%</td></tr>`).join("")}
        </table>
      </div>
    </div>

    <div class="grid grid-2 mt">
      <div class="card">
        <h2>Latest transactions <a class="more" href="#/transactions">All ${state.transactions.length} →</a></h2>
        <table>
          <tr><th>Date</th><th>What</th><th class="num">Amount</th></tr>
          ${recent.map((t) => `<tr><td>${shortDate(t.date)}</td><td>${t.description}</td><td class="num">${money(t.amount)}</td></tr>`).join("")}
        </table>
      </div>
      <div class="card">
        <h2>Budget watch</h2>
        ${rows.slice(0, 4).map((r) => `
          <div class="budget-row">
            <div class="budget-head"><span>${r.name}</span><span>${money(r.spent)} / ${money(r.limit)}</span></div>
            <div class="bar"><i class="${pct(r.spent, r.limit) > 100 ? "over" : pct(r.spent, r.limit) >= 85 ? "near" : ""}" style="width:${Math.min(100, pct(r.spent, r.limit))}%"></i></div>
            <div class="budget-meta"><span>${pct(r.spent, r.limit)}% used</span><span>${r.left >= 0 ? money(r.left) + " left" : money(-r.left) + " over"}</span></div>
          </div>`).join("")}
        <p class="tip mt"><strong>Tip of the month:</strong> ${MONTHLY_TIP}</p>
      </div>
    </div>`;

  drawBarChart(view.querySelector("#chart-bars"), rows.map((r) => ({ label: r.name, value: r.spent, color: r.color })));
  drawDonut(
    view.querySelector("#chart-donut"),
    topCategories.map((r) => ({ label: r.name, value: r.spent, color: r.color })),
    moneyShort(spent),
    "spent in November",
  );
}
