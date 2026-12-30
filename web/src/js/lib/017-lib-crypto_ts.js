  // src/lib/crypto.ts
  var enc = new TextEncoder(), hex2 = (b2) => Array.from(new Uint8Array(b2), (x3) => x3.toString(16).padStart(2, "0")).join(""), newSalt = () => hex2(crypto.getRandomValues(new Uint8Array(12)).buffer);
  async function hashPin(pin, salt) {
    let key = await crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", !1, ["deriveBits"]), bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(salt), iterations: 6e4, hash: "SHA-256" }, key, 256);
    return hex2(bits);
  }

