// Fiyat Nobetcisi: URL'lerdeki deseni periyodik cekip degisimi bildirir (fetch tabanli, v1)
// Kullanim: node fiyat-izle.mjs [--tek-sefer] [--config izleme.json]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const tek = process.argv.includes('--tek-sefer');
const cfgIdx = process.argv.indexOf('--config');
const cfgPath = cfgIdx >= 0 ? process.argv[cfgIdx + 1] : join(here, 'izleme.json');
const statePath = join(here, 'fiyat-durum.json');
const logPath = join(here, 'fiyat-log.txt');

const liste = JSON.parse(readFileSync(cfgPath, 'utf8'));
let durum = {};
if (existsSync(statePath)) { try { durum = JSON.parse(readFileSync(statePath, 'utf8')); } catch {} }

function log(msg) {
  const satir = `[${new Date().toLocaleTimeString('tr-TR')}] ${msg}`;
  console.log(satir);
  try { const { appendFileSync } = require('node:fs'); } catch {}
  // appendFileSync ESM'de dogrudan import edildi
  import('node:fs').then((fs) => fs.appendFileSync(logPath, satir + '\n', 'utf8'));
}

async function kontrol(ad, url, desen) {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(20000) });
  const metin = await r.text();
  const m = metin.match(new RegExp(desen));
  const yeni = m ? (m[1] ?? m[0]) : null;
  const eski = durum[ad] ?? null;
  if (eski !== yeni) {
    log(`${ad}: ${eski === null ? '(ilk kayit)' : eski} -> ${yeni}`);
    durum[ad] = yeni;
    writeFileSync(statePath, JSON.stringify(durum, null, 1), 'utf8');
  }
  return yeni;
}

async function dongu() {
  for (const o of liste) {
    try { await kontrol(o.ad, o.url, o.desen); }
    catch (e) { log(`${o.ad}: HATA ${e.message}`); }
  }
}

if (tek) {
  await dongu();
  console.log('tek sefer tamam, durum:', statePath);
} else {
  console.log(`Fiyat nobetcisi basladi (${liste.length} urun). Ctrl+C ile durur.`);
  for (;;) { await dongu(); await new Promise((r) => setTimeout(r, 5 * 60 * 1000)); }
}
