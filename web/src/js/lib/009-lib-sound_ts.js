  // src/lib/sound.ts
  var ctx = null, nzIdle = 0;
  function tone(freq, start2, dur, gain, type = "sine", to) {
    if (!ctx) return;
    let t2 = ctx.currentTime + start2, o2 = ctx.createOscillator(), g2 = ctx.createGain();
    o2.type = type, o2.frequency.setValueAtTime(freq, t2), to && o2.frequency.exponentialRampToValueAtTime(to, t2 + dur), g2.gain.setValueAtTime(1e-4, t2), g2.gain.exponentialRampToValueAtTime(gain, t2 + 8e-3), g2.gain.exponentialRampToValueAtTime(1e-4, t2 + dur), o2.connect(g2).connect(ctx.destination), o2.start(t2), o2.stop(t2 + dur + 0.02);
  }
  function fx(kind) {
    let prefs = getData()?.prefs;
    if (prefs?.haptics !== !1)
      try {
        navigator.vibrate?.(kind === "error" ? [30, 40, 30] : kind === "success" ? 18 : 6);
      } catch {
      }
    if (!(prefs && !prefs.sound))
      try {
        clearTimeout(nzIdle), nzIdle = setTimeout(() => ctx?.suspend?.(), 3e3), ctx ?? (ctx = new (window.AudioContext || window.webkitAudioContext)()), ctx.state === "suspended" && ctx.resume(), kind === "tap" && tone(1400, 0, 0.035, 0.018, "triangle"), kind === "open" && tone(520, 0, 0.09, 0.025, "sine", 700), kind === "success" && (tone(660, 0, 0.14, 0.05), tone(990, 0.09, 0.22, 0.045)), kind === "error" && tone(220, 0, 0.16, 0.05, "triangle", 170), kind === "remove" && tone(480, 0, 0.16, 0.035, "sine", 240);
      } catch {
      }
  }

