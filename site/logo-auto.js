// Cherche le logo d'une compétition sur Wikipédia (français, puis anglais) : seulement le premier article de la
// recherche (hors pages d'homonymie), et seulement si son image ressemble à un logo. Renvoie { base64, title }, ou null si rien de sûr.
const LOGO_NAME = /logo|emblem|wordmark|embl[eè]me|\.svg$/i;
// Les logos protégés sont hébergés par le Wikipédia de la langue ; les photos libres viennent de Commons.
const isLogo = page => LOGO_NAME.test(page.pageimage) || (/\.png$/i.test(page.pageimage) && !page.thumbnail.source.includes('/wikipedia/commons/'));
const LOGO_HOST = /^https:\/\/(upload|thumb)\.wikimedia\.org\//; // à garder identique à la CSP de admin.html
const LOGO_MAX_BYTES = 2 * 1024 * 1024;

async function findLogo(name, { fetcher = fetch, languages = ['fr', 'en'] } = {}) {
  for (const lang of languages) {
    try {
      const query = new URLSearchParams({
        action: 'query', format: 'json', origin: '*', generator: 'search', gsrsearch: name, gsrlimit: '5',
        prop: 'pageimages|pageprops', ppprop: 'disambiguation', piprop: 'thumbnail|name', pithumbsize: '500', pilicense: 'any',
      });
      const answer = await fetcher(`https://${lang}.wikipedia.org/w/api.php?${query}`, { signal: AbortSignal.timeout(8000) });
      if (!answer.ok) continue;
      const page = Object.values((await answer.json()).query?.pages ?? {}).sort((a, b) => a.index - b.index).find(p => !p.pageprops);
      if (!page?.thumbnail || !isLogo(page) || !LOGO_HOST.test(page.thumbnail.source)) continue;
      const image = await fetcher(page.thumbnail.source, { signal: AbortSignal.timeout(8000) });
      if (!image.ok) continue;
      const bytes = new Uint8Array(await image.arrayBuffer());
      const isImage = (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) || (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff);
      if (!isImage || bytes.length > LOGO_MAX_BYTES) continue;
      let binary = '';
      for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
      return { base64: btoa(binary), title: page.title };
    } catch { /* réseau coupé ou réponse illisible : langue suivante, puis abandon */ }
  }
  return null;
}

if (typeof module !== 'undefined') module.exports = { findLogo };
