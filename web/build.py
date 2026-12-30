#!/usr/bin/env python3
"""Une web/src en web/dist/index.html. --check falla si dist está desactualizado."""
import pathlib, subprocess, sys
root = pathlib.Path(__file__).parent
read = lambda p: p.read_text(encoding="utf-8")
def minify(code, loader="js"):
    """Minifica con la versión de esbuild fijada en package-lock.json (npm ci)."""
    tool = root / "node_modules/.bin/esbuild"
    args = [str(tool), "--minify", "--charset=utf8", "--loader=" + loader, "--target=chrome87,safari15", "--log-level=warning"]
    done = subprocess.run(args, input=code, capture_output=True, text=True, encoding="utf-8", check=True)
    return done.stdout.replace("</script", "<\\/script")

join = lambda folder: "".join(read(p) for p in sorted((root / folder).rglob("*.js"), key=lambda p: p.name))
css = "\n".join("<style>%s</style>" % read(p) for p in sorted((root / "src/styles").glob("*.css")))
js = minify(join("src/js"))
pdf = minify("(function (deps) { var { __toESM, __publicField, require_react, empty_exports, init_empty } = deps;\n"
             + join("src/lazy")
             + "\nwindow.__pdf = { E, autoTable, poppins_regular_default, poppins_medium_default, poppins_semibold_default };\n})(window.__pdfDeps);")
html = read(root / "src/index.template.html").replace("<!--STYLES-->", css)
# El código PDF queda inerte (no se analiza al arrancar) hasta que se necesita.
html = html.replace("<script><!--APP--></script>", '<script type="text/plain" id="nz-pdf">' + pdf + "</script>\n<script>" + js + "</script>")
out = root / "dist/index.html"
if "--check" in sys.argv:
    sys.exit(0 if out.exists() and read(out) == html else "web/dist desactualizado: ejecuta python3 web/build.py")
out.parent.mkdir(exist_ok=True)
out.write_bytes(html.encode("utf-8"))
print(out)
