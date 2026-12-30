  // src/ui/avatars.ts
  var INK = "#1c1a1a", SKIN = {
    fair: { base: "#f6cbaa", shade: "#dd9f7e", lip: "#cf5f66" },
    light: { base: "#ecb38b", shade: "#cc8862", lip: "#bd5158" },
    tan: { base: "#d0956b", shade: "#ac7049", lip: "#a9454c" },
    brown: { base: "#ad7049", shade: "#8a5232", lip: "#8f3a42" }
  }, FACE_F = "M100 40C124 40 139 57 139 83C139 101 134 114 124 124C116 133 108 138 100 138C92 138 84 133 76 124C66 114 61 101 61 83C61 57 76 40 100 40Z", FACE_M = "M100 40C126 40 140 56 140 83C140 100 138 113 131 123C123 134 112 140 100 140C88 140 77 134 69 123C62 113 60 100 60 83C60 56 74 40 100 40Z", V_NECK = (cloth, fold) => () => `<path d="M38 200C41 174 62 163 86 158L100 184L114 158C138 163 159 174 162 200Z" fill="${cloth}"/><path d="M86 158L100 184L114 158L118 160L101 191Q100 193 99 191L82 160Z" fill="${fold}"/>`, ROUND_NECK = (cloth, fold) => () => `<path d="M38 200C41 174 62 162 86 157C89 172 111 172 114 157C138 162 159 174 162 200Z" fill="${cloth}"/><path d="M86 157C89 172 111 172 114 157" fill="none" stroke="${fold}" stroke-width="5" stroke-linecap="round"/>`, SHIRT = (cloth, collar, button) => () => `<path d="M24 200C28 170 52 157 81 150L119 150C148 157 172 170 176 200Z" fill="${cloth}"/><path d="M81 149L100 170L87 182L73 154ZM119 149L100 170L113 182L127 154Z" fill="${collar}"/><path d="M100 171V200" stroke="${button}" stroke-width="1.6"/><circle cx="100" cy="184" r="2.2" fill="${button}"/><circle cx="100" cy="195" r="2.2" fill="${button}"/>`, APRON = (shirt, apron) => () => SHIRT(shirt, "#ffffff", "#cdd6c6")() + `<path d="M70 156L80 153L88 182H112L120 153L130 156L122 186V200H78V186Z" fill="${apron}"/><path d="M86 192H114" stroke="#b9f041" stroke-width="3" stroke-linecap="round"/>`, SWEATER = (cloth, fold, shirt) => () => `<path d="M24 200C28 170 52 157 82 150L118 150C148 157 172 170 176 200Z" fill="${cloth}"/><path d="M82 150L100 178L118 150Z" fill="${shirt}"/><path d="M80 151L100 182L120 151" fill="none" stroke="${fold}" stroke-width="6" stroke-linejoin="round"/><path d="M84 149L100 162L91 170ZM116 149L100 162L109 170Z" fill="#ffffff"/>`, hoops = '<circle cx="62" cy="109" r="6" fill="none" stroke="#e8b530" stroke-width="2.6"/><circle cx="138" cy="109" r="6" fill="none" stroke="#e8b530" stroke-width="2.6"/>', studs = '<circle cx="62" cy="104" r="3.6" fill="#fff" stroke="#b9952f" stroke-width="1.4"/><circle cx="138" cy="104" r="3.6" fill="#fff" stroke="#b9952f" stroke-width="1.4"/>', LOOKS = {
    // ── Mujeres ──
    marta: {
      sex: "f",
      skin: SKIN.tan,
      hair: "#2b1d1b",
      hairHi: "#4d3530",
      back: '<path d="M100 24C62 24 48 54 50 92C52 126 46 150 38 170C54 184 78 182 84 168L116 168C122 182 146 184 162 170C154 150 148 126 150 92C152 54 138 24 100 24Z"/>',
      front: '<path d="M59 92C53 52 73 30 101 30C132 30 148 52 141 94C138 78 134 68 127 60C110 72 86 78 68 74C63 79 60 85 59 92Z"/>',
      face: '<path d="M121 50C106 62 90 68 73 70" fill="none" stroke="#4d3530" stroke-width="2.4" stroke-linecap="round"/>',
      clothes: V_NECK("#1f2d27", "#2f433a"),
      extra: studs
    },
    rosa: {
      sex: "f",
      skin: SKIN.light,
      hair: "#5a3326",
      hairHi: "#7d4c37",
      back: '<path d="M100 22C74 22 62 34 58 46C42 52 40 70 48 82C36 94 40 112 50 118C40 132 48 150 62 150C64 164 82 170 90 160H110C118 170 136 164 138 150C152 150 160 132 150 118C160 112 164 94 152 82C160 70 158 52 142 46C138 34 126 22 100 22Z"/>',
      front: '<path d="M60 90C52 56 70 31 100 31C130 31 148 56 140 90C137 76 131 68 124 63C122 71 114 74 108 70C105 77 93 78 89 72C84 78 74 77 73 70C65 74 61 82 60 90Z"/>',
      clothes: ROUND_NECK("#e8604c", "#c94a38"),
      extra: hoops
    },
    camila: {
      sex: "f",
      skin: SKIN.fair,
      hair: "#8a4b2b",
      hairHi: "#b06a3f",
      back: '<path d="M100 24C64 24 48 52 49 88C50 112 46 130 52 142C64 150 80 146 82 134H118C120 146 136 150 148 142C154 130 150 112 151 88C152 52 136 24 100 24Z"/>',
      front: '<path d="M59 98C50 54 70 30 100 30C130 30 150 54 141 98C139 84 137 75 134 69C112 75 86 75 66 69C63 75 61 84 59 98Z"/>',
      face: '<path d="M70 52C82 40 106 36 124 44" fill="none" stroke="#b06a3f" stroke-width="3" stroke-linecap="round"/>',
      clothes: ROUND_NECK("#3a63c8", "#2d4f9f"),
      extra: studs
    },
    luz: {
      sex: "f",
      skin: SKIN.brown,
      hair: "#1d1517",
      hairHi: "#3d2d31",
      back: '<circle cx="100" cy="26" r="21"/><path d="M100 34C68 34 55 56 57 86L63 100H137L143 86C145 56 132 34 100 34Z"/>',
      front: '<path d="M60 90C54 54 73 34 100 34C127 34 146 54 140 90C136 72 128 61 116 57C102 66 82 68 70 64C64 70 61 79 60 90Z"/><path d="M63 76C59 86 62 94 60 101C57 93 56 84 59 77ZM137 76C141 86 138 94 140 101C143 93 144 84 141 77Z"/>',
      face: '<path d="M80 43C92 37 108 37 120 43" fill="none" stroke="#3d2d31" stroke-width="2.6" stroke-linecap="round"/><path d="M84 24C92 16 108 16 116 24" fill="none" stroke="#e8b530" stroke-width="4" stroke-linecap="round"/>',
      clothes: V_NECK("#3d6f0d", "#57901f"),
      extra: hoops
    },
    // ── Hombres ──
    julian: {
      sex: "m",
      skin: SKIN.light,
      hair: "#2a1f1c",
      hairHi: "#4a3832",
      front: '<path d="M59 86C52 50 68 28 100 27C124 22 148 40 144 66C144 74 142 80 141 86C138 76 136 66 130 59C112 64 90 62 78 52C72 60 64 68 63 76C61 79 60 82 59 86Z"/>',
      face: '<path d="M61 90C62 120 76 143 100 143C124 143 138 120 139 90C136 100 133 107 128 108C120 109 114 104 100 104C86 104 80 109 72 108C67 107 64 100 61 90Z" fill="#2a1f1c"/><path d="M84 114C92 110 108 110 116 114C112 127 88 127 84 114Z" fill="#ecb38b"/>',
      clothes: SWEATER("#24506e", "#1b3e57", "#ffffff")
    },
    andres: {
      sex: "m",
      skin: SKIN.tan,
      hair: "#33211c",
      hairHi: "#553a30",
      front: '<path d="M60 84C56 62 60 46 68 40C66 30 78 26 84 30C88 20 104 20 108 27C116 20 130 26 129 34C140 36 144 46 140 52C146 60 143 74 140 84C138 70 134 62 128 57C110 62 86 61 72 58C65 64 61 72 60 84Z"/>',
      face: '<path d="M80 36q5-6 11-2M99 31q6-5 11 0M117 36q6-3 9 3" fill="none" stroke="#553a30" stroke-width="2.6" stroke-linecap="round"/>',
      clothes: APRON("#e9efe2", "#1f2d27")
    },
    pedro: {
      sex: "m",
      skin: SKIN.brown,
      hair: "#57504e",
      hairHi: "#8b8381",
      front: '<path d="M60 88C55 56 66 38 82 35C94 30 112 30 122 36C136 42 145 58 140 88C138 74 135 66 130 60C126 55 122 52 118 51C104 55 90 54 82 50C74 54 66 62 63 72C61 76 60 82 60 88Z"/>',
      face: '<path d="M80 113C87 105 96 106 100 110C104 106 113 105 120 113C112 117 104 116 100 113C96 116 88 117 80 113Z" fill="#57504e"/><path d="M74 42C86 35 108 34 122 41" fill="none" stroke="#8b8381" stroke-width="2.4" stroke-linecap="round"/>',
      clothes: SHIRT("#7aa0d8", "#9dbbe6", "#f3f7ec")
    },
    santiago: {
      sex: "m",
      skin: SKIN.fair,
      hair: "#6b3f22",
      hairHi: "#94603a",
      front: '<path d="M60 86C56 58 62 44 72 39C74 22 100 14 122 24C134 24 146 36 141 48C146 58 144 72 140 86C138 72 135 63 129 57C110 58 92 54 82 46C76 54 66 60 63 72C61 76 60 80 60 86Z"/>',
      face: '<path d="M80 34C92 22 112 22 128 32" fill="none" stroke="#94603a" stroke-width="3" stroke-linecap="round"/>',
      clothes: SHIRT("#1f2d27", "#34493f", "#b9f041"),
      extra: '<g fill="none" stroke="#1c1a1a" stroke-width="2.4"><rect x="70" y="80" width="25" height="19" rx="8"/><rect x="105" y="80" width="25" height="19" rx="8"/><path d="M95 87q5-4 10 0M70 86l-8-2M130 86l8-2"/></g>'
    }
  }, IDS = Object.keys(LOOKS), LIME = "#b9f041", SUN = "#ffe01f", SKY = "#cfe0ff", MIST = "#e3ecd5", BG = { marta: LIME, julian: MIST, rosa: SUN, andres: SKY, camila: MIST, pedro: SUN, luz: SKY, santiago: LIME };
  function features(l2) {
    let f2 = l2.sex === "f", eye = (x3, side) => `<ellipse cx="${x3}" cy="90" rx="${f2 ? 4.3 : 3.9}" ry="${f2 ? 4.9 : 4.2}" fill="${INK}"/><circle cx="${x3 + 1.5}" cy="88.3" r="1.4" fill="#fff"/>` + (f2 ? `<path d="M${x3 - side * 6.5} 87.5Q${x3} 81.5 ${x3 + side * 6.5} 86L${x3 + side * 10} 83" fill="none" stroke="${INK}" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>` : ""), brows = f2 ? "M75 78Q84 72 94 76M106 76Q116 72 125 78" : "M73 79Q84 74 95 78M105 78Q116 74 127 79", mouth = f2 ? `<path d="M87 115Q93 111.5 100 114Q107 111.5 113 115Q109 126 100 126Q91 126 87 115Z" fill="${l2.skin.lip}"/><path d="M90.5 116.2Q100 119 109.5 116.2Q105 121.5 100 121.5Q95 121.5 90.5 116.2Z" fill="#fff"/>` : `<path d="M88 115Q100 118.5 112 115Q108 126 100 126Q92 126 88 115Z" fill="#fff" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"/>`;
    return `<path d="${brows}" fill="none" stroke="${l2.hair}" stroke-width="${f2 ? 2.8 : 4.6}" stroke-linecap="round"/>` + eye(84, -1) + eye(116, 1) + `<path d="${f2 ? "M101 95Q99 102 97 104.5Q100 107 103.5 105" : "M101 93Q99 101 95.5 105Q100 108.5 105 105.5"}" fill="none" stroke="${l2.skin.shade}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` + (f2 ? `<ellipse cx="74" cy="106" rx="8" ry="4.5" fill="${l2.skin.lip}" opacity=".22"/><ellipse cx="126" cy="106" rx="8" ry="4.5" fill="${l2.skin.lip}" opacity=".22"/>` : "") + mouth;
  }
  function draw(l2, bg) {
    let f2 = l2.sex === "f", neck = f2 ? "M88 122H112V152C112 164 88 164 88 152Z" : "M82 120H118V150C118 164 82 164 82 150Z";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><rect width="200" height="200" fill="${bg}"/>` + (l2.back ? `<g fill="${l2.hair}">${l2.back}</g>` : "") + `<path d="${neck}" fill="${l2.skin.base}"/><path d="${f2 ? "M88 128Q100 142 112 128V140Q100 150 88 140Z" : "M82 128Q100 146 118 128V141Q100 153 82 141Z"}" fill="${l2.skin.shade}" opacity=".55"/>` + l2.clothes(l2.skin) + `<g fill="${l2.skin.base}"><circle cx="62" cy="94" r="9"/><circle cx="138" cy="94" r="9"/></g><path d="${f2 ? FACE_F : FACE_M}" fill="${l2.skin.base}"/>` + // La barba va debajo de la boca; el peinado y los accesorios, encima de todo.
    (l2.face?.includes(`fill="${l2.hair}"`) ? l2.face : "") + features(l2) + `<g fill="${l2.hair}">${l2.front}</g>` + (l2.face && !l2.face.includes(`fill="${l2.hair}"`) ? l2.face : "") + (l2.extra ?? "") + "</svg>";
  }
  var cache = /* @__PURE__ */ new Map();
  function avatarUri(seed) {
    let uri2 = cache.get(seed);
    if (uri2) return uri2;
    let sum = [...seed].reduce((a2, c2) => a2 + c2.charCodeAt(0), 0), id3 = LOOKS[seed] ? seed : IDS[sum % IDS.length];
    return uri2 = `data:image/svg+xml;utf8,${encodeURIComponent(draw(LOOKS[id3], BG[id3]))}`, cache.set(seed, uri2), uri2;
  }

