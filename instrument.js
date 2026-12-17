const views = {
  "legacy-modernization": [
    "Release control",
    "Canary error rate",
    "#b2ea78",
    "Deployments",
    "Compare service errors with the rollback threshold.",
  ],
};
function instrument(p, k, selected = -1) {
  const [title, label, a] = views[p.slug],
    st = {},
    rs = p.rows,
    results = rs.map((r) => p.f(r, k, st)),
    ink = "#e7eef6",
    muted = "#9aafbf",
    tone = (i) =>
      ({ auto: a, block: "#ff918c", review: "#ffd887" })[results[i].r];
  const text = (x, y, t, c = ink, z = 13, anchor = "start") =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${z}" fill="${c}">${t}</text>`,
    line = (x, y, u, v, c = muted, w = 1, d = "") =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${d}" stroke-linecap="round"/>`,
    box = (x, y, w, h, c = a, r = 4) =>
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`,
    dot = (x, y, r, c = a) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,
    each = (f) =>
      rs
        .map((r, i) => {
          let y = 30 + 34 * i;
          return `<g data-point="${i}" opacity="${selected < 0 || i === selected ? 1 : 0.54}">${f(r, i, y)}</g>`;
        })
        .join(""),
    arc = (x, y, v, r = 25) =>
      `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${a}" stroke-width="6" transform="rotate(-90 ${x} ${y})" pathLength="100" stroke-dasharray="${v} 100"/>`;
  let art = "";

  art =
    each(
      (r, i, y) =>
        text(8, y + 4, r.id) +
        (!r.e
          ? text(
              85,
              y + 4,
              r.heal ? "Recovery check" : "Preflight check",
              tone(i),
            )
          : line(85, y, 301, y, "#354454", 6) +
            line(85, y, 85 + (216 * r.e) / Math.max(k, 3), y, tone(i), 6) +
            text(320, y + 5, r.e + "%")),
    ) +
    line(
      85 + (216 * k) / Math.max(k, 3),
      8,
      85 + (216 * k) / Math.max(k, 3),
      180,
      a,
      2,
      "3 5",
    );
  return `<svg viewBox="0 0 380 194" role="img" aria-label="${label}">${art}</svg>`;
}
