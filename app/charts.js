// Canvas charts drawn by hand — no library, no network. Both charts take plain
// arrays of {label, value, color} and size themselves to their element.
function setupCanvas(canvas, height) {
  const dpr = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 640;
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, width, height);
  return { ctx, width, height };
}

export function drawBarChart(canvas, rows) {
  const height = 260;
  const { ctx, width } = setupCanvas(canvas, height);
  const top = rows.slice(0, 8);
  const max = Math.max(...top.map((r) => r.value), 1);
  const padLeft = 8;
  const padRight = 74;
  const barArea = width - padLeft - padRight;
  const rowH = (height - 16) / top.length;
  ctx.font = "13px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  ctx.textBaseline = "middle";
  top.forEach((row, i) => {
    const y = 8 + i * rowH;
    const barH = Math.min(22, rowH - 12);
    const barW = Math.max(4, (row.value / max) * barArea);
    ctx.fillStyle = row.color;
    ctx.beginPath();
    ctx.roundRect(padLeft, y + (rowH - barH) / 2, barW, barH, 5);
    ctx.fill();
    // Long bars swallow their label: print it inside the bar in white instead.
    if (barW > 150) {
      ctx.fillStyle = "#ffffff";
      ctx.textAlign = "left";
      ctx.fillText(row.label, padLeft + 10, y + rowH / 2);
    } else {
      ctx.fillStyle = "#22301f";
      ctx.textAlign = "left";
      ctx.fillText(row.label, padLeft + barW + 8, y + rowH / 2);
    }
    ctx.fillStyle = "#6b7280";
    ctx.textAlign = "right";
    ctx.fillText("$" + Math.round(row.value).toLocaleString("en-US"), width - 4, y + rowH / 2);
  });
}

export function drawDonut(canvas, rows, centerTop, centerBottom) {
  const height = 230;
  const { ctx, width } = setupCanvas(canvas, height);
  const total = rows.reduce((sum, r) => sum + r.value, 0) || 1;
  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.min(width, height) / 2 - 14;
  const inner = outer * 0.62;
  let angle = -Math.PI / 2;
  for (const row of rows) {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = row.color;
    ctx.fill();
    angle += sweep;
  }
  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = "#22301f";
  ctx.textAlign = "center";
  ctx.font = "800 22px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  ctx.fillText(centerTop, cx, cy - 8);
  ctx.font = "13px -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";
  ctx.fillStyle = "#6b7280";
  ctx.fillText(centerBottom, cx, cy + 14);
}
