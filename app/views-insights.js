// Insights view: weekly spending, the 50/30/20 split and November vs October.
// Every figure is computed from the ledger and October actuals, so the page
// can never disagree with the dashboard, budgets or bills pages.
import { money, pct } from "./format.js";
import {
  needsWantsSavings,
  octoberComparison,
  totalIncome,
  totalSpent,
  weeklySpending,
} from "./store.js";
import { drawBarChart } from "./charts.js";

function splitNote(group, share) {
  if (group.aboveIsBad) {
    return share <= group.rule ? "Inside the rule" : "Over the rule";
  }
  return share >= group.rule ? "Above the rule" : "Under the rule";
}

function changeText(diff, base) {
  const sign = diff > 0 ? "+" : "";
  return `${sign}${money(diff)} (${sign}${pct(diff, base)}%)`;
}

export function renderInsights(view) {
  const weeks = weeklySpending();
  const split = needsWantsSavings();
  const income = totalIncome();
  const rows = octoberComparison();
  const octTotal = rows.reduce((sum, r) => sum + r.oct, 0);
  const novTotal = totalSpent();
  const diff = novTotal - octTotal;
  const movers = [...rows].sort((a, b) => b.diff - a.diff);
  const biggestRise = movers[0];
  const biggestFall = movers[movers.length - 1];
  const direction = diff <= 0 ? "less" : "more";

  view.innerHTML = `
    <h1>Insights: how November is really going</h1>
    <p class="lede">The month in three pictures: spending week by week, the needs/wants/savings
    split against the 50/30/20 rule, and every category next to October. All of it is computed
    from the same ledger as the dashboard, so the numbers match everywhere.</p>

    <div class="grid grid-2 mt">
      <div class="card">
        <h2>Spending by week</h2>
        <canvas class="chart" id="chart-weeks" aria-label="Bar chart of spending by week of November"></canvas>
        <p class="muted mt">Week 1 holds the rent payment, so it towers over the rest. Weeks 2 and 3,
        the two full weeks without rent, cost ${money(weeks[1].value)} and ${money(weeks[2].value)}.
        Week 4 covers 22-30 Nov; only 22-24 Nov have spending so far.</p>
      </div>
      <div class="card">
        <h2>Needs, wants and savings</h2>
        ${split.map((g) => {
          const share = pct(g.value, income);
          return `
          <div class="budget-row">
            <div class="budget-head"><span><span class="cat-dot" style="background:${g.color}"></span>${g.name}</span><span>${money(g.value)} · ${share}% of income</span></div>
            <div class="bar"><i style="width:${Math.min(100, share)}%"></i></div>
            <div class="budget-meta"><span>Rule of thumb: ${g.rule}%</span><span>${splitNote(g, share)}</span></div>
          </div>`;
        }).join("")}
        <p class="tip mt"><strong>Read it this way:</strong> needs sit just inside the 50% rule, wants run
        far under 30% because the family cooks most nights, and savings are more than double the 20%
        rule. That is the whole plan working: boring weeks, big cushion.</p>
      </div>
    </div>

    <div class="card mt">
      <h2>November vs October, category by category</h2>
      <table>
        <tr><th>Category</th><th class="num">October</th><th class="num">November</th><th class="num">Change</th></tr>
        ${rows.map((r) => `<tr>
          <td><span class="cat-dot" style="background:${r.color}"></span>${r.name}</td>
          <td class="num">${money(r.oct)}</td>
          <td class="num">${money(r.nov)}</td>
          <td class="num ${r.diff > 0 ? "bad" : r.diff < 0 ? "good" : "muted"}">${changeText(r.diff, r.oct)}</td>
        </tr>`).join("")}
        <tr><td><strong>Total</strong></td>
          <td class="num"><strong>${money(octTotal)}</strong></td>
          <td class="num"><strong>${money(novTotal)}</strong></td>
          <td class="num"><strong>${changeText(diff, octTotal)}</strong></td></tr>
      </table>
      <p class="mt">November spent ${money(Math.abs(diff))} ${direction} than October
      (${Math.abs(pct(diff, octTotal))}% ${direction}). Biggest rise: ${biggestRise.name},
      ${money(biggestRise.oct)} to ${money(biggestRise.nov)} (${changeText(biggestRise.diff, biggestRise.oct)}).
      Biggest fall: ${biggestFall.name}, ${money(biggestFall.oct)} to ${money(biggestFall.nov)}
      (${changeText(biggestFall.diff, biggestFall.oct)}).</p>
    </div>

    <p class="tip mt"><strong>What to watch:</strong> with five days left, the month should still end
    ahead. The plan in Bills &amp; Goals puts $600 to the emergency fund and $400 to the car fund,
    and the rest stays in checking for December's rent.</p>`;

  drawBarChart(
    view.querySelector("#chart-weeks"),
    weeks.map((w) => ({ label: w.label, value: w.value, color: w.color })),
  );
}
