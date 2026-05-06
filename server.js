const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, 'data', 'db.json');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Load or initialize database
function loadDB() {
  if (!fs.existsSync(DATA_FILE)) {
    const initial = require('./data/initial.json');
    fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function saveDB(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ── KUNDEN ──────────────────────────────────────────────
app.get('/api/kunden', (req, res) => {
  const db = loadDB();
  res.json(db.kunden);
});

app.post('/api/kunden', (req, res) => {
  const db = loadDB();
  const newKunde = { ...req.body, id: Date.now() };
  db.kunden.push(newKunde);
  saveDB(db);
  res.json(newKunde);
});

app.put('/api/kunden/:id', (req, res) => {
  const db = loadDB();
  const idx = db.kunden.findIndex(k => k.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Nicht gefunden' });
  db.kunden[idx] = { ...db.kunden[idx], ...req.body };
  saveDB(db);
  res.json(db.kunden[idx]);
});

app.delete('/api/kunden/:id', (req, res) => {
  const db = loadDB();
  db.kunden = db.kunden.filter(k => k.id != req.params.id);
  saveDB(db);
  res.json({ ok: true });
});

// ── REISEN ──────────────────────────────────────────────
app.get('/api/reisen', (req, res) => {
  const db = loadDB();
  res.json(db.reisen);
});

app.post('/api/reisen', (req, res) => {
  const db = loadDB();
  const newReise = { ...req.body, id: Date.now() };
  db.reisen.push(newReise);
  saveDB(db);
  res.json(newReise);
});

app.put('/api/reisen/:id', (req, res) => {
  const db = loadDB();
  const idx = db.reisen.findIndex(r => r.id == req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Nicht gefunden' });
  db.reisen[idx] = { ...db.reisen[idx], ...req.body };
  saveDB(db);
  res.json(db.reisen[idx]);
});

app.delete('/api/reisen/:id', (req, res) => {
  const db = loadDB();
  db.reisen = db.reisen.filter(r => r.id != req.params.id);
  saveDB(db);
  res.json({ ok: true });
});

// ── LINDE ──────────────────────────────────────────────
app.get('/api/linde', (req, res) => {
  const db = loadDB();
  res.json(db.linde);
});

app.put('/api/linde/:idx', (req, res) => {
  const db = loadDB();
  const i = parseInt(req.params.idx);
  if (i < 0 || i >= db.linde.length) return res.status(404).json({ error: 'Nicht gefunden' });
  db.linde[i] = { ...db.linde[i], ...req.body };
  saveDB(db);
  res.json(db.linde[i]);
});

// ── KONDITIONEN ─────────────────────────────────────────
app.get('/api/konditionen', (req, res) => {
  const db = loadDB();
  res.json(db.konditionen);
});

// Fallback to index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`OUT CRM läuft auf http://localhost:${PORT}`);
});
