  // src/lib/pdf-loader: jsPDF y fuentes se evalúan solo al generar un PDF.
  var import_react36 = __toESM(require_react());
  var E, autoTable, poppins_regular_default, poppins_medium_default, poppins_semibold_default;
  function nzLoadPdf() {
    if (E) return;
    window.__pdfDeps = { __toESM, __publicField, require_react, empty_exports, init_empty };
    let s = document.createElement("script");
    s.textContent = document.getElementById("nz-pdf").textContent, document.head.appendChild(s), s.remove();
    if (!window.__pdf) throw Error("No se pudo cargar el generador de PDF");
    ({ E, autoTable, poppins_regular_default, poppins_medium_default, poppins_semibold_default } = window.__pdf);
  }
