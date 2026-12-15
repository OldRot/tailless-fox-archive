// WhatsApp sekmesiz izleyici (Baileys linked-device baglantisi).
// Tarayici gerekmez; arka planda calisir, yeni mesajda ses + kayit bildirimi verir.
// calistirma: node izle.mjs   (ilk calistirmada QR PNG uretir, telefondan okutulur)
import { appendFileSync, writeFileSync } from 'node:fs';
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import makeWASocket, { useMultiFileAuthState, DisconnectReason } from '@whiskeysockets/baileys';
import qrcodeLib from 'qrcode';
import pino from 'pino';

const here = dirname(fileURLToPath(import.meta.url));
const AUTH = join(here, 'auth');
const LOG = join(here, '..', 'whatsapp-bildirim.log');
const SON = join(here, '..', 'son-bildirim.txt');
const QR_PNG = join(here, '..', '..', '..', '04-ekran-goruntuleri', '2026-12-15', 'whatsapp-baileys-qr.png');

function bildir(metin) {
  const satir = `[${new Date().toISOString()}] ${metin}`;
  appendFileSync(LOG, satir + '\n', 'utf8');
  writeFileSync(SON, satir, 'utf8');
  console.log('BILDIRIM:', satir);
  const ps1 = join(here, '..', 'bildir.ps1');
  const ps = spawn('powershell', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ps1, '-Title', 'WhatsApp', '-Body', metin], { detached: true, stdio: 'ignore' });
  ps.unref();
}

function mesajMetni(m) {
  const msg = m.message || {};
  return msg.conversation
    || msg.extendedTextMessage?.text
    || msg.imageMessage?.caption
    || msg.videoMessage?.caption
    || '[medya/mesaj]';
}

async function baslat() {
  const { state, saveCreds } = await useMultiFileAuthState(AUTH);
  const sock = makeWASocket({ auth: state, logger: pino({ level: 'silent' }), printQRInTerminal: false });

  sock.ev.on('creds.update', saveCreds);

  sock.ev.on('connection.update', async (u) => {
    const { connection, lastDisconnect, qr } = u;
    if (qr) {
      await qrcodeLib.toFile(QR_PNG, qr, { width: 512, margin: 2 });
      console.log(`QR hazir (telefondan okut): ${QR_PNG}`);
    }
    if (connection === 'open') {
      console.log('WhatsApp baglandi, izleniyor...');
      bildir('WhatsApp baglantisi acildi (izleyici aktif)');
    }
    if (connection === 'close') {
      const kod = lastDisconnect?.error?.output?.statusCode;
      if (kod === DisconnectReason.loggedOut) {
        console.log('Oturum kapatilmis (loggedOut). Yeniden QR icin auth klasorunu silip bastan baslat.');
      } else {
        console.log(`Baglanti koptu (kod=${kod}), 3 sn icinde yeniden baglaniliyor...`);
        setTimeout(baslat, 3000);
      }
    }
  });

  sock.ev.on('messages.upsert', (ev) => {
    if (ev.type !== 'notify') return;
    for (const m of ev.messages) {
      if (m.key.fromMe) continue;
      if (m.key.remoteJid === 'status@broadcast') continue;
      const kim = m.pushName || m.key.remoteJid;
      bildir(`${kim}: ${mesajMetni(m).slice(0, 120)}`);
    }
  });
}

baslat().catch((e) => { console.error('HATA:', e.message); process.exit(1); });
