"""Pruebas y métricas en un Android real (emulador). Uso: android_test.py base.apk nueva.apk"""
import json, re, statistics, subprocess, sys, time, urllib.request, datetime, os
from websocket import create_connection

PKG = "co.jesusrangel.negocios"
os.makedirs("shots", exist_ok=True)

def adb(*a, raw=False):
    out = subprocess.run(["adb", *a], capture_output=True, check=False).stdout
    return out if raw else out.decode(errors="replace")

def shot(name):
    open(f"shots/{name}.png", "wb").write(adb("exec-out", "screencap", "-p", raw=True))

def start():
    started = time.monotonic()
    output = adb("shell", "am", "start", "-W", "-n", f"{PKG}/.MainActivity")
    m = re.search(r"(?:TotalTime|WaitTime): (\d+)", output)
    if m:
        return int(m.group(1))
    if "Status: ok" in output or "Warning: Activity not started" in output:
        return round((time.monotonic() - started) * 1000)
    raise RuntimeError(f"Unable to measure app launch: {output.strip()}")

def pss():
    return int(re.search(r"TOTAL(?: PSS)?:?\s+(\d+)", adb("shell", "dumpsys", "meminfo", PKG)).group(1)) / 1024

class Page:
    def __init__(self):
        sock = re.search(r"webview_devtools_remote_\d+", adb("shell", "cat", "/proc/net/unix")).group(0)
        adb("forward", "tcp:9222", "localabstract:" + sock)
        url = json.load(urllib.request.urlopen("http://localhost:9222/json"))[0]["webSocketDebuggerUrl"]
        self.ws, self.n, self.errors = create_connection(url, suppress_origin=True, timeout=90), 0, []
        self.send("Runtime.enable"); self.send("Page.enable")

    def send(self, method, **params):
        self.n += 1
        self.ws.send(json.dumps({"id": self.n, "method": method, "params": params}))
        while True:
            m = json.loads(self.ws.recv())
            if m.get("method") == "Runtime.exceptionThrown":
                self.errors.append(m["params"]["exceptionDetails"].get("exception", {}).get("description", "error")[:200])
            if m.get("id") == self.n:
                return m.get("result", {})

    def js(self, code):
        r = self.send("Runtime.evaluate", expression=f"(async()=>{{{code}}})()", awaitPromise=True, returnByValue=True)
        assert "exceptionDetails" not in r, (code, r["exceptionDetails"])
        return r["result"].get("value")

    def click(self, text=None, css=None, wait=1.0):
        target = f"document.querySelector({json.dumps(css)})" if css else (
            "[...document.querySelectorAll('button,[role=radio],[role=tab]')].reverse()"
            f".find(b=>b.textContent.trim().startsWith({json.dumps(text)}))")
        ms = self.js(f"const e={target}; if(!e) throw Error('falta {text or css}'); const t=performance.now(); e.click();"
                     "await new Promise(r=>requestAnimationFrame(()=>setTimeout(r))); return performance.now()-t")
        time.sleep(wait)
        return ms

    def type(self, label, value):
        self.js(f"const i=document.querySelector('[aria-label={json.dumps(label)}]');"
                f"Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(i,{json.dumps(value)});"
                "i.dispatchEvent(new Event('input',{bubbles:true}))")
        time.sleep(0.5)

    def data(self):
        return json.loads(self.js("return localStorage.getItem('mostrador:v1')"))

def seed():
    day, now = datetime.date.today(), int(time.time() * 1000)
    tx = [{"id": f"t{i}", "type": "in", "cat": "ventas", "amount": 1000, "method": "efectivo", "date": str(day - datetime.timedelta(i // 25)),
           "time": "10:00", "note": "n", "userId": "u", "createdAt": now - i * 60000} for i in range(1500)]
    sales = [{"id": f"s{i}", "n": i, "date": str(day), "time": "10:00", "createdAt": now - i, "userId": "u", "items": [], "total": 1000,
              "discount": 0, "method": "fiado" if i % 2 else "efectivo", "clientId": f"c{i % 60}"} for i in range(1, 801)]
    return {"v": 1, "storeId": "t", "storeName": "Tienda de prueba", "tx": tx, "sales": sales,
            "users": [{"id": "u", "name": "Ana", "role": "owner", "pin": "x", "salt": "y", "avatar": "marta", "tutorialDone": True}],
            "clients": [{"id": f"c{i}", "name": f"Cliente {i}"} for i in range(60)],
            "products": [{"id": f"p{i}", "name": f"Producto {i}", "price": 1000, "stock": 99} for i in range(60)]}

def run(apk, tag):
    r = {}
    adb("uninstall", PKG)
    assert "Success" in adb("install", "-r", apk), "no instala"
    start(); time.sleep(8)
    cold = []
    for _ in range(5):
        adb("shell", "am", "force-stop", PKG); time.sleep(2); cold.append(start()); time.sleep(4)
    r["Arranque en frío (ms)"] = statistics.median(cold)
    warm = []
    for _ in range(3):
        adb("shell", "input", "keyevent", "HOME"); time.sleep(2); warm.append(start()); time.sleep(2)
    r["Arranque en caliente (ms)"] = statistics.median(warm)
    p = Page()
    p.js(f"localStorage.setItem('mostrador:v1',{json.dumps(json.dumps(seed()))})")
    p.send("Page.addScriptToEvaluateOnNewDocument", source="window.claude={hot:{data:{userId:'u',tab:'home'}}}")
    p.send("Page.reload"); time.sleep(8); shot(f"{tag}-inicio")
    nav = lambda n: p.click(css=f'[data-tour="nav-{n}"]', wait=1.5)
    r["Abrir Ventas (ms)"] = nav("sales"); shot(f"{tag}-ventas")
    p.click(css=".ncard button"); p.click("Cobrar"); p.type("Monto recibido", "5000"); shot(f"{tag}-cobrar")
    p.click("Confirmar venta", wait=2); shot(f"{tag}-comprobante")
    p.click("Compartir PDF", wait=4)
    assert re.search("Chooser|Resolver", adb("shell", "dumpsys", "activity", "activities")), "no abre compartir"
    adb("shell", "input", "keyevent", "BACK"); time.sleep(2)
    adb("shell", "input", "keyevent", "BACK"); time.sleep(2)  # cierra el comprobante
    r["Abrir historial (ms)"] = p.click("Historial")
    adb("shell", "dumpsys", "gfxinfo", PKG, "reset")
    for _ in range(8):
        adb("shell", "input", "swipe", "500", "1700", "500", "500", "250"); time.sleep(0.6)
    g = adb("shell", "dumpsys", "gfxinfo", PKG)
    r["Cuadros lentos al desplazar (%)"] = float(re.search(r"Janky frames: \d+ \(([\d.]+)%", g).group(1))
    r["Abrir Fiados (ms)"] = nav("fiados"); shot(f"{tag}-fiados")
    p.click("Cliente 1"); p.type("Valor", "500"); p.click("Registrar abono", wait=2)
    r["Abrir Finanzas (ms)"] = nav("movs"); shot(f"{tag}-finanzas")
    nav("store"); shot(f"{tag}-mas"); nav("home")
    for _ in range(12):  # uso prolongado: 60 cambios de pantalla
        for n in ("sales", "movs", "fiados", "store", "home"):
            p.click(css=f'[data-tour="nav-{n}"]', wait=0.25)
    time.sleep(3)
    r["Memoria total (MB)"] = pss()
    adb("shell", "am", "force-stop", PKG); time.sleep(2); start(); time.sleep(8)
    q = Page(); d = q.data()
    assert len(d["sales"]) == 801 and len(d["tx"]) == 1502, ("persistencia", len(d["sales"]), len(d["tx"]))
    r["errores"] = p.errors + q.errors
    r["Tamaño APK depuración (KB)"] = os.path.getsize(apk) // 1024
    return r

try:
    base, new = run(sys.argv[1], "antes"), run(sys.argv[2], "despues")
except BaseException:
    import traceback
    shot("fallo"); open("shots/error.txt", "w").write(traceback.format_exc())
    open("shots/logcat.txt", "w").write(adb("logcat", "-d", "-t", "300"))
    raise
rows = ["| Métrica | Antes | Después |", "|---|---|---|"]
rows += [f"| {k} | {base[k]:.0f} | {new[k]:.0f} |" for k in new if k != "errores"]
rows += [f"\nErrores: antes {base['errores'][:3]}, después {new['errores'][:3]}"]
open("shots/metricas.md", "w").write("\n".join(rows)); print("\n".join(rows))
assert not new["errores"]
