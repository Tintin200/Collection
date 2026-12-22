// Enregistre dans le dépôt GitHub du site, en un seul commit. config : { repo, branch, token }.
const planner = typeof require === 'function' ? require('./ajout.js') : { planMatch, planCaptures, planEdit };

const GITHUB_ERRORS = {
  401: 'Clé refusée : elle est fausse ou expirée.',
  403: 'Accès refusé : la clé doit avoir le droit « Contents : Read and write » sur ce dépôt.',
  404: 'Dépôt ou branche introuvable, ou clé sans accès à ce dépôt.',
  422: 'Le dépôt a changé entre-temps. Réessayez.',
};

async function github(config, path, { method = 'GET', body, raw, optional } = {}) {
  const response = await fetch(`https://api.github.com/repos/${config.repo}${path}`, {
    method,
    cache: 'no-store',
    headers: { Authorization: `Bearer ${config.token}`, Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json' },
    body: body && JSON.stringify(body),
  });
  if (optional && response.status === 404) return null;
  if (!response.ok) throw new Error(GITHUB_ERRORS[response.status] || `Erreur GitHub ${response.status}.`);
  return raw ? response.text() : response.json();
}

// kind : 'match', 'edit' ou 'captures'
async function publish(config, kind, fields) {
  const head = (await github(config, `/git/ref/heads/${config.branch}`)).object.sha;
  const parent = await github(config, `/git/commits/${head}`);
  // data.js est relu dans le dépôt : la page en ligne peut avoir un temps de retard.
  const source = await github(config, `/contents/site/data.js?ref=${head}`, { raw: true });
  const logos = fields.logo ? await github(config, `/contents/site/logos.js?ref=${head}`, { raw: true }) : '';
  const plan = { match: planner.planMatch, edit: planner.planEdit, captures: planner.planCaptures }[kind](source, fields, logos);

  const file = (path, rest) => ({ path, mode: '100644', type: 'blob', ...rest });
  const tree = plan.source ? [file('site/data.js', { content: plan.source })] : [];
  if (plan.logo) {
    const blob = await github(config, '/git/blobs', { method: 'POST', body: { content: plan.logo.base64, encoding: 'base64' } });
    tree.push(file('site/logos.js', { content: plan.logo.source }), file(`site/logos/${plan.logo.file}`, { sha: blob.sha }));
  }
  const folder = `captures/${plan.id}`;
  const existing = await github(config, `/contents/${folder}?ref=${head}`, { optional: true }) || [];
  if (plan.oldId && plan.oldId !== plan.id) {
    const moved = await github(config, `/contents/captures/${plan.oldId}?ref=${head}`, { optional: true }) || [];
    if (moved.length && existing.length) throw new Error(`Le dossier captures/${plan.id} existe déjà : rien n’a été modifié.`);
    for (const old of moved) tree.push(file(`${folder}/${old.name}`, { sha: old.sha }), file(`captures/${plan.oldId}/${old.name}`, { sha: null }));
  }
  for (const { slot, base64, ext } of plan.images) {
    const blob = await github(config, '/git/blobs', { method: 'POST', body: { content: base64, encoding: 'base64' } });
    tree.push(file(`${folder}/${slot}.${ext}`, { sha: blob.sha }));
    // Retire l'ancienne capture du même emplacement si son format diffère (sha nul = suppression).
    for (const old of existing) {
      if (old.name.startsWith(`${slot}.`) && old.name !== `${slot}.${ext}`) tree.push(file(`${folder}/${old.name}`, { sha: null }));
    }
  }

  const { sha } = await github(config, '/git/trees', { method: 'POST', body: { base_tree: parent.tree.sha, tree } });
  const commit = await github(config, '/git/commits', { method: 'POST', body: { message: plan.message, tree: sha, parents: [head] } });
  // Sans « force » : GitHub refuse si la branche a avancé, rien n'est écrasé.
  await github(config, `/git/refs/heads/${config.branch}`, { method: 'PATCH', body: { sha: commit.sha } });
  return { id: plan.id };
}

if (typeof module !== 'undefined') module.exports = { publish };
