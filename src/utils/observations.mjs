export const statusLabels = {
  MIXED: 'Status varies by page',
  NO_RETURN: 'No return citation established',
  LIVE: 'Citation present',
  TAGGED: 'Tagged on Wikipedia',
  PRE_FIXED: 'Removed before audit',
  FIXED: 'Removed after audit',
  UNCERTAIN: 'Needs confirmation',
};

export function observation(ledger, snapshot) {
  const row = snapshot.cases[ledger.case_id];
  if (!row || row.fingerprint !== ledger.sha256_fingerprint)
    return { wikiStatus: 'UNCERTAIN', t3: null, checked: null, head: null };
  const { removal, head, state } = row;
  return {
    wikiStatus: state,
    checked: snapshot.checked_at,
    reviewNote: row.review_note,
    intervals: row.events ?? [],
    head,
    t3: removal ? {
      ...removal,
      diff_url: 'https://en.wikipedia.org/w/index.php?diff=' + removal.revid + '&oldid=' + removal.parentid,
    } : null,
  };
}
