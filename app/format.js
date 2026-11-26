// Money and date formatting helpers — one job: present figures the same way everywhere.
const USD = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function money(amount) {
  return USD.format(amount);
}

export function moneyShort(amount) {
  if (Math.abs(amount) >= 1000) return "$" + (amount / 1000).toFixed(1).replace(/\.0$/, "") + "k";
  return USD.format(amount);
}

export function pct(part, whole) {
  if (!whole) return 0;
  return Math.round((part / whole) * 100);
}

// "2026-11-23" -> "Mon 23 Nov" (built from the date itself, no locale surprises)
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function shortDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return `${DAYS[dt.getUTCDay()]} ${d} ${MONTHS[m - 1]}`;
}

export function dueLabel(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}`;
}

export function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}
