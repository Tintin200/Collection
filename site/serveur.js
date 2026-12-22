// node serveur.js — tableau de bord admin, accessible uniquement depuis cet ordinateur.
const fs = require('fs');
const path = require('path');
const http = require('http');
const { planMatch, planCaptures, planEdit } = require('./ajout.js');

const ROOT = path.join(__dirname, '..');
const PORT = 4310;
const MAX_BODY = 60 * 1024 * 1024;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp' };

const dataFile = root => path.join(root, 'site/data.js');
const readData = root => fs.readFileSync(dataFile(root), 'utf8');

function writeImages(root, id, images) {
  const folder = path.join(root, 'captures', id);
  fs.mkdirSync(folder, { recursive: true });
  for (const { slot, base64, ext } of images) {
    for (const old of ['jpg', 'png', 'webp']) fs.rmSync(path.join(folder, `${slot}.${old}`), { force: true });
    fs.writeFileSync(path.join(folder, `${slot}.${ext}`), Buffer.from(base64, 'base64'));
  }
}

function addCaptures(root, body) {
  const { id, images } = planCaptures(readData(root), body);
  writeImages(root, id, images);
  return { id };
}

function writeData(root, source) {
  const file = dataFile(root);
  fs.copyFileSync(file, `${file}.bak`);
  fs.writeFileSync(`${file}.tmp`, source);
  fs.renameSync(`${file}.tmp`, file);
}

function addMatch(root, body) {
  const logosFile = path.join(root, 'site/logos.js');
  const { source, id, images, logo } = planMatch(readData(root), body, body.logo ? fs.readFileSync(logosFile, 'utf8') : '');
  if (logo) {
    fs.mkdirSync(path.join(root, 'site/logos'), { recursive: true });
    fs.writeFileSync(path.join(root, 'site/logos', logo.file), Buffer.from(logo.base64, 'base64'));
    fs.writeFileSync(logosFile, logo.source);
  }
  writeData(root, source);
  writeImages(root, id, images);
  return { id };
}

function editMatch(root, body) {
  const { source, id, oldId } = planEdit(readData(root), body);
  const from = path.join(root, 'captures', oldId), to = path.join(root, 'captures', id);
  const move = id !== oldId && fs.existsSync(from);
  if (move && fs.existsSync(to)) throw Object.assign(new Error(`Le dossier captures/${id} existe déjà : rien n’a été modifié.`), { status: 409 });
  writeData(root, source);
  if (move) fs.renameSync(from, to);
  return { id };
}

function serve(req, res) {
  const send = (status, body, type = 'application/json') => {
    res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
    res.end(body);
  };
  const hosts = [`localhost:${PORT}`, `127.0.0.1:${PORT}`];
  if (!hosts.includes(req.headers.host)) return send(403, '{}');

  if (req.method === 'POST') {
    // Seule la page servie ici peut écrire : un autre site ouvert dans le navigateur est refusé.
    if (req.headers.origin !== `http://${req.headers.host}` || req.headers['content-type'] !== 'application/json') return send(403, '{}');
    const action = { '/api/match': addMatch, '/api/edit': editMatch, '/api/captures': addCaptures }[req.url];
    if (!action) return send(404, '{}');
    const chunks = [];
    let length = 0;
    req.on('data', chunk => {
      length += chunk.length;
      if (length > MAX_BODY) req.destroy();
      else chunks.push(chunk);
    });
    req.on('end', () => {
      try {
        send(200, JSON.stringify(action(ROOT, JSON.parse(Buffer.concat(chunks)))));
      } catch (error) {
        send(error.status || 500, JSON.stringify({ error: error.message }));
      }
    });
    return;
  }

  let url;
  try { url = decodeURIComponent(req.url.split('?')[0]); } catch { return send(400, '{}'); }
  if (url === '/') { res.writeHead(302, { Location: '/site/admin.html' }); return res.end(); }
  const file = path.join(ROOT, path.normalize(url));
  const allowed = ['site', 'captures'].some(dir => file.startsWith(path.join(ROOT, dir) + path.sep));
  if (!allowed || !TYPES[path.extname(file)]) return send(404, '{}');
  fs.readFile(file, (error, content) => error ? send(404, '{}') : send(200, content, TYPES[path.extname(file)]));
}

if (require.main === module) {
  http.createServer(serve).listen(PORT, '127.0.0.1', () => console.log(`Tableau de bord : http://localhost:${PORT}  (Ctrl+C pour arrêter)`));
}
module.exports = { addMatch, editMatch, addCaptures };
