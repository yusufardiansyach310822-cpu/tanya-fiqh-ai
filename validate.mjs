// Pemeriksa data konten. Pakai: node tools/validate.mjs [file1.js file2.js ...]
// Tanpa argumen: memeriksa semua file di public/data/*.js (termasuk keunikan id lintas file).
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'public', 'data');
const files = process.argv.length > 2 ? process.argv.slice(2) : fs.readdirSync(dir).filter(f => f.endsWith('.js')).map(f => path.join(dir, f));
const errs = [], seen = new Map(); let nQ = 0;
const err = (m) => errs.push(m);
const isStr = (x, min = 1) => typeof x === 'string' && x.trim().length >= min;
for (const f of files) {
  const ctx = { window: {} }; ctx.window.FIQH = [];
  try { vm.runInNewContext(fs.readFileSync(f, 'utf8'), ctx, { filename: f }); } catch (e) { err(`${f}: gagal dijalankan: ${e.message}`); continue; }
  const themes = ctx.window.FIQH;
  if (!Array.isArray(themes) || !themes.length) { err(`${f}: window.FIQH kosong`); continue; }
  for (const t of themes) {
    for (const k of ['id', 'nama', 'icon', 'desc']) if (!isStr(t[k])) err(`${f}: tema.${k} kosong`);
    if (!Array.isArray(t.subs) || !t.subs.length) { err(`${f}: tema ${t.id} tanpa subs`); continue; }
    for (const s of t.subs) {
      for (const k of ['id', 'nama', 'icon', 'desc']) if (!isStr(s[k])) err(`${f}: sub ${s.id}.${k} kosong`);
      if (!Array.isArray(s.q) || s.q.length < 1) { err(`${f}: sub ${s.id} tanpa pertanyaan`); continue; }
      console.log(`  ${t.id}/${s.id}: ${s.q.length} pertanyaan`);
      for (const e of s.q) {
        nQ++; const w = `${f} [${e.id}]`;
        if (!isStr(e.id) || !/^[a-z0-9-]+$/.test(e.id)) err(`${w}: id harus kebab-case`);
        else if (!e.id.startsWith(s.id + '-')) err(`${w}: id harus diawali "${s.id}-"`);
        if (seen.has(e.id)) err(`${w}: id ganda (juga di ${seen.get(e.id)})`); else seen.set(e.id, f);
        if (!isStr(e.title, 8)) err(`${w}: title kosong/pendek (tulis dalam bentuk pertanyaan)`);
        if (!Array.isArray(e.kw) || e.kw.length < 4 || e.kw.some(k => !isStr(k) || k !== k.toLowerCase())) err(`${w}: kw minimal 4 kata kunci huruf kecil`);
        if (!isStr(e.cari)) err(`${w}: cari kosong`);
        if (!isStr(e.short, 20)) err(`${w}: short kosong`);
        if (!Array.isArray(e.dalil) || e.dalil.length < 1) err(`${w}: dalil kosong`);
        else for (const d of e.dalil) {
          if (!['q', 'h'].includes(d.t)) err(`${w}: dalil.t harus 'q' atau 'h'`);
          if (!isStr(d.id, 10)) err(`${w}: dalil.id (terjemah) kosong`);
          if (!isStr(d.ref, 4)) err(`${w}: dalil.ref kosong`);
          if (d.ar !== undefined && !/[؀-ۿ]/.test(d.ar)) err(`${w}: dalil.ar bukan teks Arab`);
        }
        if (!Array.isArray(e.rinci) || e.rinci.length < 1 || e.rinci.some(r => !isStr(r))) err(`${w}: rinci kosong`);
        if (!isStr(e.khilaf, 10)) err(`${w}: khilaf kosong`);
        if (!Array.isArray(e.buku) || !e.buku.length) err(`${w}: buku kosong`);
        if (typeof e.cek !== 'boolean') err(`${w}: cek harus true/false`);
      }
    }
  }
}
console.log(`\nTotal pertanyaan: ${nQ}, file: ${files.length}`);
if (errs.length) { console.log(`\n${errs.length} MASALAH:`); errs.slice(0, 60).forEach(e => console.log(' - ' + e)); process.exit(1); }
console.log('VALID');
