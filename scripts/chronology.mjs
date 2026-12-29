// Publication dates are inclusive UTC calendar intervals. Never infer an exact
// day or a duration from a month, year, or an invalid calendar date.
const DAY = 86400000;
export function interval(iso) {
  if (typeof iso !== "string" || !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(iso)) return null;
  const full = iso.length === 4 ? iso + '-01-01' : iso.length === 7 ? iso + '-01' : iso;
  const start = Date.parse(full + 'T00:00:00Z');
  if (!Number.isFinite(start) || !new Date(start).toISOString().startsWith(iso)) return null;
  const [year, month] = iso.split('-').map(Number);
  const end = iso.length === 10 ? start : Date.UTC(year + (month ? 0 : 1), month || 0, 0);
  // January 0 is December 31 of the previous year.
  return { start, end, exact: iso.length === 10 };
}

export function chronology(t0, t1, t2) {
  const [a, b, c] = [t0, t1, t2].map(interval);
  if (!a || (!b && t1 !== null) || (!c && t2 !== null)) return { valid: false, ordered: false, lag: null, delay: null };
  return {
    valid: true, ordered: !!(b && c && a.end < b.start && b.end <= c.start),
    lag: a.exact && b?.exact ? Number(((b.start - a.start) / DAY / 365.2425).toFixed(2)) : null,
    delay: b?.exact && c?.exact ? (c.start - b.start) / DAY : null,
  };
}

export function caseDates(t) {
  const day = revision => typeof revision?.timestamp === 'string' ? revision.timestamp.slice(0, 10) : null;
  return chronology(day(t.t0_origin), t.t1_external_source?.verified_true_pub_date_iso,
    day(t.t2_launder_attachment));
}
