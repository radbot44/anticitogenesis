import crypto from 'node:crypto';

// The ledger may name a byline, an imprint or a translation. Group only
// established name variants. Archives and shared hosts are never publishers.
const publicationNames = [
  ['Comic Book Resources', 'CBR', 'Comic Book Resources (CBR)'],
  ['Classic Rock History', 'ClassicRockHistory.com'],
  ['Screen Rant', 'Screen Rant (Tamara Jude)'],
  ['Louder', 'LouderSound'],
  ['Aerospace America', 'Aerospace America (American Institute of Aeronautics and Astronautics)'],
  ['ComicBook.com', 'ComicBook.com (Megan Peters)'],
  ['Figma Blog', 'Figma Blog (Marcin Wichary)'],
  ['La Opinión', 'La Opinión (Agencia Reforma)'],
  ['OtakuKart', 'OtakuKart (Om Prakash Kaushal)'],
  ['PlayStation Universe', 'PlayStation Universe (Michael Harradence)'],
  ['TIME NewsFeed', 'TIME NewsFeed (Everett Rosenfeld)'],
  ['The Hollywood Reporter', 'The Hollywood Reporter (Etan Vlessing; corroborated by Variety & ComicBook.com)'],
  ['The Independent', 'The Independent (Gill Pringle)'],
  ['The Indian Express', 'The Indian Express (Devanshi Srivastava)'],
  ['The Mercury News', 'The Mercury News (Paul Paquet)'],
  ['The Times-News', 'The Times-News (MagicValley.com, Steve Crump)'],
  ['Variety', 'Variety (Richard Natale & Tim Gray)'],
  ['Who Ate All The Pies', 'Who Ate All The Pies (Ollie Irish)'],
  ['iMore', 'iMore (Christine Chan)'],
  ['Fonthill Media', 'Paul Chrystal / Fonthill Media Limited'],
  ['McFarland & Company', 'Theresa Bane (McFarland & Company, ISBN 978-1-4766-7688-3)'],
  ['Shanlax International Journal of Arts, Science & Humanities', 'P. Chellappandi & S. Sivankalai, Shanlax International Journal of Arts, Science & Humanities, Vol. 1, Issue 2, pp. 25-32'],
  ['GEM – International Journal on Geomathematics', 'Willi Freeden, GEM - International Journal on Geomathematics 17(1):13 (Springer Berlin Heidelberg)']
];

const clean = name => name.normalize('NFKC').replace(/’/g,"'").trim().replace(/\s+/g,' ');
const aliases = new Map(publicationNames.flatMap(names =>
  names.map(name => [clean(name).toLowerCase(), names[0]])));

export function sourceFor(source) {
  const label = clean(source.publisher_or_work);
  const name = aliases.get(label.toLowerCase()) ?? label;
  const key = name.toLowerCase();
  let slug = key.normalize('NFKD').replace(/\p{Mark}|'/gu,'').replace(/&/g,' and ')
    .replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  if (!slug || slug.length > 80 || /[^\p{ASCII}]/u.test(key.normalize('NFKD').replace(/\p{Mark}|\p{Punctuation}/gu,''))) {
    const tag = crypto.createHash('sha256').update(key).digest('hex').slice(0,12);
    slug = (slug.slice(0,60) || 'source') + '-' + tag;
  }
  return {name,slug,href:'/sources/'+slug+'/'};
}

function counts(items) {
  const totals = new Map();
  for (const item of items) totals.set(item,(totals.get(item) ?? 0) + 1);
  return [...totals].sort(([a,n],[b,m])=>m-n || a.localeCompare(b,'en'));
}

const outside = story => story.ledger.timeline.t1_external_source;
const date = story => outside(story).verified_true_pub_date_iso;

// Every published investigation contributes exactly one outside publication.
// Keep unverified dates out of the range, even when an archive timestamp exists.
export function groupSources(stories) {
  const groups = new Map();
  for (const story of stories) {
    const source = sourceFor(outside(story));
    const group = groups.get(source.slug) ?? {...source,stories:[]};
    if (source.name.toLowerCase() !== group.name.toLowerCase())
      throw new Error('Publication slug collision. Check aliases for '+source.name+' and '+group.name);
    group.stories.push(story);
    groups.set(source.slug, group);
  }
  return [...groups.values()].map(group=>{
    const rows = group.stories;
    rows.sort((a,b)=>(date(b) || '').localeCompare(date(a) || '') || a.caseId.localeCompare(b.caseId));
    const dated = rows.map(date).filter(Boolean);
    const years = [...new Set(dated.map(day=>day.slice(0,4)))];
    return {
      ...group,
      latest:dated[0],
      span:years.length ? years.length===1 ? years[0] : years.at(-1)+'–'+years[0] : '',
      domains:[...new Set(rows.map(row=>row.domain).filter(Boolean))],
      subjects:counts(rows.map(row=>row.subject)),
      patterns:counts(rows.map(row=>row.pattern)),
      findings:counts(rows.map(row=>row.ledger.verdict)),
    };
  }).sort((a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base'}));
}
