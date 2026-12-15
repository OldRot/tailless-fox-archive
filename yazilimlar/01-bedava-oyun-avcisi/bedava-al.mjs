// Bedava oyunlari hesaba ekleme (Epic Get + Steam Add to account).
// kullanim: node bedava-al.mjs epic|steam
// Guvenlik: yalnizca ucretsiz oldugu sayfada gorunen butonlar tiklanir (Get / Add to account).
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const PORT = process.env.CDP_PORT || 9222;
const BASE = `http://127.0.0.1:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

class CDP {
  constructor(ws) { this.ws = ws; this.id = 0; this.pending = new Map(); }
  static async connect(url) {
    const ws = new WebSocket(url);
    await new Promise((res, rej) => { ws.addEventListener('open', res, { once: true }); ws.addEventListener('error', rej, { once: true }); });
    const cdp = new CDP(ws);
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && cdp.pending.has(msg.id)) {
        const { res, rej } = cdp.pending.get(msg.id);
        cdp.pending.delete(msg.id);
        if (msg.error) rej(new Error(JSON.stringify(msg.error))); else res(msg.result);
      }
    });
    return cdp;
  }
  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  close() { try { this.ws.close(); } catch {} }
}

async function evaluate(cdp, expr) {
  const r = await cdp.send('Runtime.evaluate', { expression: expr, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || 'JS hatasi');
  return r.result.value;
}

async function siteCDP(match, url) {
  const list = await (await fetch(`${BASE}/json/list`)).json();
  let page = list.find((t) => t.type === 'page' && t.url.includes(match));
  if (!page) {
    const ver = await (await fetch(`${BASE}/json/version`)).json();
    const browser = await CDP.connect(ver.webSocketDebuggerUrl);
    await browser.send('Target.createTarget', { url });
    browser.close();
    await sleep(1500);
    const list2 = await (await fetch(`${BASE}/json/list`)).json();
    page = list2.find((t) => t.type === 'page' && t.url.includes(match));
  }
  if (!page) throw new Error('sekme acilamadi: ' + match);
  const cdp = await CDP.connect(page.webSocketDebuggerUrl);
  await cdp.send('Page.enable');
  return cdp;
}

async function git(cdp, url, bekle = 4500) {
  await cdp.send('Page.navigate', { url }).catch(() => {});
  for (let i = 0; i < 35; i++) {
    const s = await evaluate(cdp, 'document.readyState').catch(() => '');
    if (s === 'complete') break;
    await sleep(600);
  }
  await sleep(bekle);
}

async function tiklaMetin(cdp, metinler) {
  const rect = await evaluate(cdp, `(() => {
    const hepsi = [...document.querySelectorAll('button, a, [role="button"]')];
    const el = hepsi.find(e => ${JSON.stringify(metinler)}.some(m => e.innerText.trim() === m || e.innerText.trim().startsWith(m + ' ')));
    if (!el) return null;
    const r = el.getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2, bulunan: el.innerText.trim().slice(0, 60) };
  })()`);
  if (!rect) return null;
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: rect.x, y: rect.y });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', x: rect.x, y: rect.y, button: 'left', clickCount: 1 });
  await sleep(150);
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: rect.x, y: rect.y, button: 'left', clickCount: 1 });
  return rect.bulunan;
}

async function epicAl() {
  const cdp = await siteCDP('store.epicgames.com', 'https://store.epicgames.com/en-US/');
  await git(cdp, 'https://store.epicgames.com/en-US/', 5000);
  const govde = await evaluate(cdp, `(document.body?.innerText || '').slice(0, 200)`).catch(() => '');
  console.log('EPIC browse govde:', govde.replace(/\s+/g, ' '));
  for (let i = 0; i < 14; i++) {
    await evaluate(cdp, 'window.scrollBy(0, 1400)').catch(() => {});
    await sleep(1300);
  }
  const oyunlar = await evaluate(cdp, `(() => {
    const seen = new Map();
    let toplam = 0;
    for (const a of document.querySelectorAll('a[href*="/p/"]')) {
      const href = a.href.split('?')[0];
      const txt = a.innerText || '';
      toplam++;
      if (!/free|100%\\s*off|\\$0\\.00/i.test(txt)) continue;
      if (href.includes('/bundles/')) continue;
      if (!seen.has(href)) seen.set(href, { href, baslik: txt.split('\\n').map(s => s.trim()).filter(Boolean)[0] || href });
    }
    return { toplam, adaylar: [...seen.values()].slice(0, 6) };
  })()`);
  console.log('EPIC toplam /p/ linki:', oyunlar.toplam);
  console.log('EPIC ucretsiz aday:', oyunlar.adaylar.length);
  for (const o of oyunlar.adaylar) {
    console.log('EPIC ->', o.baslik, o.href);
    try {
      await git(cdp, o.href, 4500);
      const sahip = await evaluate(cdp, `[...document.querySelectorAll('button')].some(b => b.innerText.trim() === 'In Library')`);
      if (sahip) { console.log('SAHIP (zaten kutuphanede):', o.baslik); continue; }
      const tik = await tiklaMetin(cdp, ['Get']);
      if (!tik) {
        const btns = await evaluate(cdp, `[...document.querySelectorAll('button')].slice(0, 15).map(b => b.innerText.trim()).filter(Boolean)`);
        console.log('Get butonu yok, butonlar:', JSON.stringify(btns));
        continue;
      }
      console.log('Get tiklandi:', tik);
      await sleep(3500);
      const captcha = await evaluate(cdp, `document.body.innerText.toLowerCase().includes('captcha') || document.body.innerText.toLowerCase().includes('verify you are human')`);
      if (captcha) { console.log('CAPTCHA cikti, bu oyun atlandi:', o.baslik); continue; }
      const order = await tiklaMetin(cdp, ['Place Order']);
      if (!order) { console.log('Place Order bulunamadi:', o.baslik); continue; }
      console.log('Place Order tiklandi:', order);
      await sleep(5000);
      const durum = await evaluate(cdp, `(() => {
        const t = document.body.innerText;
        return { siparis: /order placed|thank you for your order/i.test(t), kutuphane: [...document.querySelectorAll('button')].some(b => b.innerText.trim() === 'In Library'), govde: t.slice(0, 160).replace(/\\s+/g, ' ') };
      })()`);
      console.log('SONUC:', o.baslik, JSON.stringify(durum));
    } catch (e) {
      console.log('HATA:', o.baslik, e.message);
    }
  }
  cdp.close();
}

async function steamAl() {
  const cdp = await siteCDP('store.steampowered.com', 'https://store.steampowered.com/search/?maxPrice=0&specials=1');
  await git(cdp, 'https://store.steampowered.com/search/?maxPrice=0&specials=1', 4500);
  const satirlar = await evaluate(cdp, `(() => [...document.querySelectorAll('a.search_result_row')].slice(0, 14).map(a => ({ href: a.href.split('?')[0], baslik: a.querySelector('.title')?.innerText || a.href })) )()`);
  console.log('STEAM aday sayisi:', satirlar.length);
  for (const s of satirlar) {
    console.log('STEAM ->', s.baslik);
    try {
      await git(cdp, s.href, 4000);
      const bilgi = await evaluate(cdp, `(() => {
        const t = document.body.innerText;
        const btn = [...document.querySelectorAll('a, button, input[type=submit]')].find(e => ((e.innerText || e.value || '').trim() === 'Add to account'));
        return {
          yasKapisi: /Please enter your birth date/i.test(t),
          sahip: /On your account|already in your library/i.test(t),
          ekleVar: !!btn
        };
      })()`);
      if (bilgi.yasKapisi) { console.log('ATLANDI yas kapisi:', s.baslik); continue; }
      if (bilgi.sahip && !bilgi.ekleVar) { console.log('SAHIP:', s.baslik); continue; }
      if (!bilgi.ekleVar) { console.log('ATLANDI Add to account yok (ucretsiz degil/etkinlik):', s.baslik); continue; }
      const tik = await evaluate(cdp, `(() => {
        const btn = [...document.querySelectorAll('a, button, input[type=submit]')].find(e => ((e.innerText || e.value || '').trim() === 'Add to account'));
        if (!btn) return 'yok';
        btn.click();
        return 'tiklandi';
      })()`);
      console.log('tiklama:', tik);
      await sleep(3500);
      const son = await evaluate(cdp, `(() => {
        const t = document.body.innerText;
        return { sahip: /On your account|already in your library/i.test(t), govde: t.slice(0, 160).replace(/\\s+/g, ' ') };
      })()`);
      console.log('SONUC:', s.baslik, JSON.stringify(son));
    } catch (e) {
      console.log('HATA:', s.baslik, e.message);
    }
  }
  cdp.close();
}

const [cmd] = process.argv.slice(2);
try {
  if (cmd === 'steam') await steamAl();
  else await epicAl();
} catch (e) {
  console.error('HATA:', e.message);
  process.exit(1);
}
