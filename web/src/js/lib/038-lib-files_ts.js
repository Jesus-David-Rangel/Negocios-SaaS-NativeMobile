  // src/lib/files.ts
  async function saveFile(filename, data2, mime, mode = "save") {
    let native = window.NegociosNative;
    if (native) {
      let url = await new Promise((ok, no) => { let f = new FileReader(); f.onload = () => ok(f.result), f.onerror = no, f.readAsDataURL(new Blob([data2], { type: mime })); });
      return new Promise((ok) => { window.__nativeFile = (done) => ok(done ? "saved" : "cancelled"), native.file(filename, mime, url.slice(url.indexOf(",") + 1), mode); });
    }
    let claude = window.claude;
    if (claude?.use)
      try {
        let downloads = await claude.use("downloads");
        return downloads ? (await downloads.save({ filename, data: data2 }), "saved") : "unavailable";
      } catch {
        return "cancelled";
      }
    let a2 = document.createElement("a");
    return a2.href = URL.createObjectURL(new Blob([data2], { type: mime })), a2.download = filename, a2.click(), window.setTimeout(() => URL.revokeObjectURL(a2.href), 2e3), "saved";
  }

