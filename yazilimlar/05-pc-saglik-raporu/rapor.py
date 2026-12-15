# PC Saglik Raporu: Argus MCP uzerinden gunluk Markdown raporu uretir (salt okuma)
# Kullanim: python rapor.py [--argus PATH] [--cikti rapor.md]
import subprocess, json, sys, threading, time, argparse, datetime

def argus_cagri(exe, tool, args):
    p = subprocess.Popen([exe, "--mcp"], stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                         stderr=subprocess.DEVNULL, text=True, bufsize=1)
    lines = []
    def reader():
        try:
            for ln in p.stdout: lines.append(ln.rstrip())
        except Exception: pass
    threading.Thread(target=reader, daemon=True).start()
    def send(o):
        p.stdin.write(json.dumps(o) + "\n"); p.stdin.flush()
    def bekle(want, sec=90):
        son = time.time() + sec
        while time.time() < son:
            for i, ln in enumerate(lines):
                try: o = json.loads(ln)
                except Exception: continue
                if o.get("id") == want:
                    lines.pop(i); return o
            time.sleep(0.15)
        return None
    try:
        send({"jsonrpc": "2.0", "id": 1, "method": "initialize",
              "params": {"protocolVersion": "2024-11-05", "capabilities": {},
                         "clientInfo": {"name": "pc-saglik-raporu", "version": "1.0"}}})
        if not bekle(1):
            return None
        send({"jsonrpc": "2.0", "method": "notifications/initialized", "params": {}})
        send({"jsonrpc": "2.0", "id": 2, "method": "tools/call",
              "params": {"name": tool, "arguments": args}})
        r = bekle(2)
        if not r or "error" in r: return None
        texts = [c.get("text", "") for c in r.get("result", {}).get("content", []) if c.get("type") == "text"]
        birlesik = "\n".join(texts)
        try: return json.loads(birlesik)
        except Exception: return {"_metin": birlesik}
    finally:
        try: p.terminate(); p.wait(timeout=5)
        except Exception: p.kill()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--argus", default=r"C:\Program Files\Argus\argus.exe")
    ap.add_argument("--cikti", default="saglik-raporu.md")
    a = ap.parse_args()

    ov = argus_cagri(a.argus, "get_overview", {})
    if not ov:
        print("HATA: Argus yanit vermedi (Argus.exe --mcp calisiyor ve AI access acik mi?)"); return 1
    cpu_top = argus_cagri(a.argus, "list_processes", {"sortBy": "cpu", "limit": 5})
    mem_top = argus_cagri(a.argus, "list_processes", {"sortBy": "memory", "limit": 5})

    cpu = ov.get("cpu", {}); mem = ov.get("memory", {})
    out = []
    out.append(f"# PC Saglik Raporu — {ov.get('now','?')}")
    out.append("")
    out.append(f"- CPU: {cpu.get('name','?')} — %{cpu.get('usagePercent','?')} (en dolu cekirdek %{cpu.get('busiestLogicalProcessorPercent','?')})")
    out.append(f"- Bellek: %{mem.get('usedPercent','?')} ({mem.get('usedMiB','?')} MiB / {mem.get('totalMiB','?')} MiB)")
    out.append(f"- Surecler: {ov.get('processes',{}).get('count','?')} | Uptime: {ov.get('uptimeHours','?')} sa")
    for d in ov.get("disks", []):
        out.append(f"- Disk {d.get('index')}: {d.get('model','?')} %{d.get('activePercent','?')} aktif, {d.get('celsius','?')}C")
    for g in ov.get("gpus", []):
        out.append(f"- GPU {g.get('name','?')}: %{g.get('usagePercent','?')} {g.get('celsius','?')}C {g.get('watts','?')}W")
    for b in ov.get("batteries", []):
        out.append(f"- Batarya: %{b.get('percent','?')} ({b.get('state','?')})")
    out.append("")
    for baslik, veri in (("En cok CPU yiyen 5 surec", cpu_top), ("En cok bellek kullanan 5 surec", mem_top)):
        out.append(f"## {baslik}")
        procs = (veri or {}).get("processes") if isinstance(veri, dict) else None
        if procs:
            for pr in procs:
                out.append(f"- {pr.get('name','?')} (pid {pr.get('pid','?')}) CPU %{pr.get('cpuPercent','?')} bellek {pr.get('memoryMiB','?')} MiB")
        elif isinstance(veri, dict) and veri.get("_metin"):
            out.append("```"); out.append(veri["_metin"][:1500]); out.append("```")
        else:
            out.append("_(veri alinamadi)_")
        out.append("")
    out.append(f"_Uretildi: {datetime.datetime.now():%Y-%m-%d %H:%M} (Argus MCP, salt okuma)_")
    open(a.cikti, "w", encoding="utf-8").write("\n".join(out))
    print("RAPOR_YAZILDI:", a.cikti)
    return 0

if __name__ == "__main__":
    sys.exit(main())
