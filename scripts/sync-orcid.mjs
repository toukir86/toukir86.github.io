import fs from 'node:fs/promises';
import vm from 'node:vm';

const orcid = '0000-0001-5111-7055';
const path = 'js/main.js';
const source = await fs.readFile(path, 'utf8');
const start = source.indexOf('const publicationData = [');
const end = source.indexOf("let currentFilter = 'all';", start);
if (start < 0 || end < 0) throw new Error('Publication data markers missing; no files changed.');
const publications = vm.runInNewContext(source.slice(start, end) + '\npublicationData', {}, { timeout: 1000 });
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const doiKey = value => String(value || '').replace(/^https?:\/\/(dx\.)?doi\.org\//i, '').trim().toLowerCase();
const titleKey = value => String(value || '').normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const safeUrl = value => { try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };

function inferAuthorship(authors) {
  const text = String(authors || '').replace(/<[^>]*>/g, '')
    .replace(/&(?:amp|#38);/gi, '&').normalize('NFKC');
  // Match the full name and common surname/initials forms, never "Noor" alone.
  const ownName = /\b(?:Syed\s+Toukir\s+Ahmed\s+Noor|Noor\s*,?\s*S\.?\s*T\.?\s*A\.?|S\.?\s*T\.?\s*A\.?\s+Noor)\b/i;
  const match = ownName.exec(text);
  if (!match) return 'unclassified';
  return text.slice(0, match.index).replace(/[\s,;&]/g, '') === ''
    ? 'first-author' : 'co-author';
}
let reclassified = 0;
for (const pub of publications) {
  if (pub.authorship && pub.authorship !== 'unclassified') continue;
  const category = inferAuthorship(pub.authors);
  if (category !== 'unclassified') {
    pub.authorship = category;
    reclassified++;
  }
}

const clientId = process.env.ORCID_CLIENT_ID;
const secret = process.env.ORCID_CLIENT_SECRET;
if (!clientId || !secret) throw new Error('Set ORCID_CLIENT_ID and ORCID_CLIENT_SECRET in GitHub Actions secrets.');
const tokenResponse = await fetch('https://orcid.org/oauth/token', {
  method: 'POST', headers: { Accept: 'application/json' },
  body: new URLSearchParams({ client_id: clientId, client_secret: secret, grant_type: 'client_credentials', scope: '/read-public' }),
  signal: AbortSignal.timeout(30000)
});
if (!tokenResponse.ok) {
  const details = await tokenResponse.json().catch(() => ({}));
  const code = String(details.error || 'unknown_error')
    .replace(/[^a-zA-Z0-9_]/g, '');

  throw new Error(
    `ORCID authentication failed (${tokenResponse.status}): ${code}`
  );
};
const { access_token: token } = await tokenResponse.json();
if (!token) throw new Error('ORCID returned no access token.');
async function read(endpoint) {
  const response = await fetch(`https://pub.orcid.org/v3.0/${orcid}/${endpoint}`, {
    headers: { Accept: 'application/json', Authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error(`ORCID request failed (${response.status}); no files changed.`);
  return response.json();
}
const result = await read('works');
if (!Array.isArray(result.group)) throw new Error('Unexpected ORCID response; no files changed.');
const dois = new Set(publications.map(p => doiKey(p.doi)).filter(Boolean));
const titles = new Set(publications.map(p => titleKey(p.title)));
const addedAt = new Date().toISOString();
let added = 0;
for (const group of result.group) {
  const summary = group['work-summary']?.[0];
  if (!summary) continue;
  const title = summary.title?.title?.value?.trim();
  if (!title) continue;
  const ids = summary['external-ids']?.['external-id'] || [];
  const doi = doiKey(ids.find(id => id['external-id-type']?.toLowerCase() === 'doi' && id['external-id-relationship'] === 'self')?.['external-id-value']);
  if ((doi && dois.has(doi)) || titles.has(titleKey(title))) continue;
  const work = await read(`work/${summary['put-code']}`);
  const venue = work['journal-title']?.value || '';
  if (/pre.?print|unpublished|working.paper|posted.content/i.test(work.type || summary.type || '') ||
      /pre.?print|unpublished|research square|ssrn|medrxiv|biorxiv|arxiv/i.test(venue) ||
      /\b(pre-?print|unpublished)\b/i.test(title) ||
      /^10\.(64898|1101|21203|13140)\/|^10\.2139\/ssrn|^10\.2196\/preprints/i.test(doi)) continue;
  if (!venue.trim() && !['book', 'book-chapter', 'conference-paper'].includes(work.type)) continue;
  const contributors = work.contributors?.contributor || [];
  const authors = contributors.map(c => c['credit-name']?.value).filter(Boolean).join(', ');
  const url = doi ? `https://doi.org/${doi}` : safeUrl(work.url?.value) || `https://orcid.org/${orcid}`;
  publications.push({
    addedAt,
    title: escape(title), authors: escape(authors || 'Author information available through ORCID'),
    authorship: inferAuthorship(authors), journal: escape(work['journal-title']?.value || ''),
    year: Number(work['publication-date']?.year?.value) || '', doi: escape(doi), url: escape(url)
  });
  if (doi) dois.add(doi);
  titles.add(titleKey(title));
  added++;
}
// Keep a dated snapshot so visitors never need to query Crossref.
async function refreshCitations() {
  const ids = [...new Set(publications.map(pub => doiKey(pub.doi)).filter(Boolean))];
  const counts = {};
  for (let offset = 0; offset < ids.length; offset += 15) {
    const batch = ids.slice(offset, offset + 15);
    const filter = batch.map(id => 'doi:' + encodeURIComponent(id)).join(',');
    const response = await fetch('https://api.crossref.org/works?rows=20&select=DOI,is-referenced-by-count&filter=' + filter, {
      signal: AbortSignal.timeout(30000)
    });
    if (!response.ok) throw new Error('Crossref HTTP ' + response.status);
    for (const item of (await response.json()).message.items) {
      const id = doiKey(item.DOI);
      const count = item['is-referenced-by-count'];
      if (batch.includes(id) && Number.isInteger(count) && count >= 0) counts[id] = count;
    }
  }
  if (!Object.keys(counts).length) throw new Error('No citation data');
  return { date: new Date().toISOString().slice(0, 10), counts };
}
let snapshot;
try {
  snapshot = await refreshCitations();
} catch (error) {
  console.warn('::warning::Keeping previous citation snapshot. ' + error.message);
}
// Keep prior confirmations if a record or API response is incomplete.
let verified;
try {
  const prior = JSON.parse(source.match(/^const correspondingDois = (.*);$/m)[1]);
  const matches = new Set(prior);
  const keys = [...dois];
  for(let i=0;i<keys.length;i+=20){
    const batch=keys.slice(i,i+20);
    const params=new URLSearchParams({filter:'doi:'+batch.join('|'),per_page:'25',select:'doi,authorships'});
    const res=await fetch('https://api.openalex.org/works?'+params,{signal:AbortSignal.timeout(25000)});
    if(!res.ok) throw Error('OpenAlex HTTP '+res.status);
    for(const work of (await res.json()).results){
      const key=doiKey(work.doi);
      if(batch.includes(key) && work.authorships.some(a=>a.is_corresponding &&
        (a.author?.orcid ? a.author.orcid.endsWith('0000-0001-5111-7055') :
        a.author?.display_name?.trim().toLowerCase()==='syed toukir ahmed noor'))) matches.add(key);
    }
  }
  if(matches.size!==prior.length) verified=[...matches];
} catch(error){console.warn('::warning::Keeping previously confirmed corresponding authorship. '+error.message)}
if (added || reclassified || snapshot || verified) {
  publications.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
  const replacement = 'const publicationData = ' + JSON.stringify(publications, null, 4) + ';\n\n';
  let updated = source.slice(0, start) + replacement + source.slice(end);
  if (snapshot) {
    updated = updated.replace(/^const citationSnapshot = .*;$/m, () => 'const citationSnapshot = ' + JSON.stringify(snapshot) + ';');
  }
  if(verified) updated=updated.replace(/^const correspondingDois = .*;$/m,()=> 'const correspondingDois = '+JSON.stringify(verified)+';');
  new vm.Script(updated);
  await fs.writeFile(path, updated, 'utf8');
}
console.log(`Added ${added} new ORCID works; reclassified ${reclassified} existing works; ${publications.length} total.`);
