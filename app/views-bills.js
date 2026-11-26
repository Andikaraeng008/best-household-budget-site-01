// Bills & goals view: what is still due this month (tap to mark paid) and the
// four savings goals with their progress and a working add-to-goal control.
import { dueLabel, money, pct } from "./format.js";
import { addToGoal, billsDueTotal, markBillPaid, state, unpaidBills } from "./store.js";

export function renderBills(view) {
  const due = unpaidBills();
  const paid = state.bills.filter((b) => b.paid);
  const goals = state.goals;
  const goalsSaved = goals.reduce((sum, g) => sum + g.saved, 0);
  const goalsTarget = goals.reduce((sum, g) => sum + g.target, 0);

  view.innerHTML = `
    <h1>Bills &amp; savings goals</h1>
    <p class="lede">November's fixed bills and the four things the family is saving for.
    Mark a bill paid when the money leaves the account; add to a goal whenever there is spare cash.</p>

    <div class="grid grid-3 mt">
      <div class="card"><div class="stat-label">Still to pay in Nov</div><div class="stat-value ${due.length ? "warn" : "good"}">${money(billsDueTotal())}</div><div class="stat-sub">${due.length} bill${due.length === 1 ? "" : "s"} left</div></div>
      <div class="card"><div class="stat-label">Already paid</div><div class="stat-value good">${money(paid.reduce((s, b) => s + b.amount, 0))}</div><div class="stat-sub">${paid.length} of ${state.bills.length} bills settled</div></div>
      <div class="card"><div class="stat-label">Saved towards goals</div><div class="stat-value">${money(goalsSaved)}</div><div class="stat-sub">${pct(goalsSaved, goalsTarget)}% of ${money(goalsTarget)} combined</div></div>
    </div>

    <div class="grid grid-2 mt">
      <div class="card">
        <h2>November bills</h2>
        ${state.bills.map((b) => `
          <div class="bill-row">
            <div><div class="bill-name">${b.name}</div><div class="bill-due">Due ${dueLabel(b.due)} · ${b.autopay ? "Autopay on" : "Pay by hand"}</div></div>
            <div style="text-align:right">
              <div><strong>${money(b.amount)}</strong></div>
              ${b.paid
                ? `<span class="pill pill-green">Paid</span> <button class="btn btn-ghost btn-small" data-unpay="${b.id}">Undo</button>`
                : `<span class="pill ${new Date(b.due) < new Date("2026-11-26") ? "pill-red" : "pill-amber"}">${new Date(b.due) < new Date("2026-11-26") ? "Overdue" : "Due soon"}</span> <button class="btn btn-primary btn-small" data-pay="${b.id}">Mark paid</button>`}
            </div>
          </div>`).join("")}
      </div>
      <div class="card">
        <h2>Savings goals</h2>
        ${goals.map((g) => `
          <div class="goal-row">
            <div class="goal-head"><span>${g.name}</span><span>${money(g.saved)} / ${money(g.target)}</span></div>
            <div class="goal-sub">${g.note}</div>
            <div class="bar"><i style="width:${Math.min(100, pct(g.saved, g.target))}%"></i></div>
            <div class="budget-meta"><span>${pct(g.saved, g.target)}% saved</span><span>${money(g.target - g.saved)} to go</span></div>
            <div class="goal-actions">
              <label class="muted" for="goal-${g.id}">Add $</label>
              <input type="number" id="goal-${g.id}" min="1" step="1" placeholder="50" inputmode="decimal">
              <button class="btn btn-ghost btn-small" data-goal="${g.id}">Add to goal</button>
            </div>
          </div>`).join("")}
        <p class="tip mt"><strong>November's leftover:</strong> income minus spending leaves about $3,000.
        The plan is $600 to the emergency fund, $400 to the car fund and the rest stays in checking for December's rent.</p>
      </div>
    </div>`;

  view.querySelectorAll("[data-pay]").forEach((button) =>
    button.addEventListener("click", () => {
      markBillPaid(button.dataset.pay, true);
      renderBills(view);
    }),
  );
  view.querySelectorAll("[data-unpay]").forEach((button) =>
    button.addEventListener("click", () => {
      markBillPaid(button.dataset.unpay, false);
      renderBills(view);
    }),
  );
  view.querySelectorAll("[data-goal]").forEach((button) =>
    button.addEventListener("click", () => {
      const input = view.querySelector(`#goal-${button.dataset.goal}`);
      const amount = Number(input?.value);
      if (Number.isFinite(amount) && amount > 0) {
        addToGoal(button.dataset.goal, Math.round(amount * 100) / 100);
        renderBills(view);
      } else {
        input?.focus();
      }
    }),
  );
}
