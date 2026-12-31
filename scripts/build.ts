/** Genera web/dist: index.html, app.css, app.js y las fuentes como archivos. */
import { transformSync } from "esbuild";
import { Glob } from "bun";
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";

const root = join(import.meta.dir, "..", "web");
const out = join(root, "dist");
const read = (p: string): string => readFileSync(join(root, p), "utf8");
/** El prefijo numérico del nombre define el orden de unión. */
const sources = (dir: string, ext: string): string[] =>
  [...new Glob(`**/*.${ext}`).scanSync(join(root, dir))]
    .sort((a, b) => (basename(a) < basename(b) ? -1 : 1))
    .map((f) => read(join(dir, f)));
const minify = (code: string): string =>
  transformSync(code, { minify: true, charset: "utf8", loader: "js", target: ["chrome87"] }).code;

rmSync(out, { recursive: true, force: true });
mkdirSync(join(out, "fonts"), { recursive: true });

let fonts = 0;
const css = sources("src/styles", "css").join("\n").replace(
  /url\((["']?)data:(?:application\/)?(?:x-)?font[\/-](woff2|woff|ttf|truetype);(?:charset=[\w-]+;)?base64,([A-Za-z0-9+/=]+)\1\)/g,
  (_m, _q, type: string, data: string) => {
    const name = `fonts/f${fonts++}.${type === "truetype" ? "ttf" : type}`;
    writeFileSync(join(out, name), Buffer.from(data, "base64"));
    return `url(${name})`;
  },
);
const pdf = minify(
  "(function (deps) { var { __toESM, __publicField, require_react, empty_exports, init_empty } = deps;\n" +
    sources("src/lazy", "js").join("") +
    "\nwindow.__pdf = { E, autoTable, poppins_regular_default, poppins_medium_default, poppins_semibold_default };\n})(window.__pdfDeps);",
).replaceAll("</script", "<\\/script");

writeFileSync(join(out, "app.css"), css);
writeFileSync(join(out, "app.js"), minify(sources("src/js", "js").join("")));
writeFileSync(
  join(out, "index.html"),
  read("src/index.template.html")
    .replace("<!--STYLES-->", () => '<link rel="stylesheet" href="app.css">')
    .replace("<script><!--APP--></script>", () => `<script type="text/plain" id="nz-pdf">${pdf}</script>\n<script src="app.js"></script>`),
);
console.log(`web/dist listo (${fonts} fuentes)`);
