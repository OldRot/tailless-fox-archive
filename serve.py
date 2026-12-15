#!/usr/bin/env python3
"""Güvenli lokal statik sunucu (yalnızca geliştirme/test).

python -m http.server yerine kullanın:
  - Gizli yolları (.git/, .env vb. nokta-dosya/dizinleri) 404 ile reddeder
  - Dizin listelemeyi kapatır
  - Üretim CSP'siyle aynı güvenlik başlıklarını gönderir
Kullanım: python serve.py [port]   (varsayılan 4173, yalnızca 127.0.0.1 dinler)
"""
import http.server
import os
import sys
import urllib.parse

ROOT = os.path.dirname(os.path.abspath(__file__))

# Not: connect-src'taki ws:/wss: oyunlarin (Bilardo/Rulet) kullanicinin girdigi
# relay sunucusuna WebSocket baglantisi icindir; render.yaml ile birebir ayni tutulur.
CSP = (
    "default-src 'self'; script-src 'self'; "
    "style-src 'self'; style-src-elem 'self'; style-src-attr 'unsafe-inline'; "
    "font-src 'self'; img-src 'self' data:; connect-src 'self' ws: wss:; "
    "object-src 'none'; worker-src 'self'; manifest-src 'self'; "
    "base-uri 'self'; form-action 'self'; frame-ancestors 'self'"
)

SECURITY_HEADERS = {
    "Content-Security-Policy": CSP,
    "X-Content-Type-Options": "nosniff",
    "X-Frame-Options": "SAMEORIGIN",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    "Cross-Origin-Resource-Policy": "same-origin",
    # Not: COEP/HSTS yalnızca HTTPS üretimde anlamlıdır; lokal HTTP'de gönderilmez.
}


class SecureHandler(http.server.SimpleHTTPRequestHandler):
    server_version = "Static"
    sys_version = ""
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def _is_hidden(self):
        path = urllib.parse.unquote(urllib.parse.urlparse(self.path).path)
        parts = [p for p in path.split("/") if p not in ("", ".")]
        return any(p == ".." or p.startswith(".") for p in parts)

    def send_head(self):
        if self._is_hidden():
            self.send_error(404, "Not Found")
            return None
        return super().send_head()

    def list_directory(self, path):
        # Dizin listelemeyi kapat: index.html yoksa 404 dön.
        self.send_error(404, "Not Found")
        return None

    def end_headers(self):
        for name, value in SECURITY_HEADERS.items():
            self.send_header(name, value)
        super().end_headers()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 4173
    server = http.server.ThreadingHTTPServer(("127.0.0.1", port), SecureHandler)
    print(f"Serving {ROOT} at http://127.0.0.1:{port} (Ctrl+C to stop)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
