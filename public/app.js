/* Kökskollen – app. Allt ritas i kod (SVG), rösten är förinspelade mp3-filer. */
(function () {
  "use strict";
  const D = window.KOKS;
  const $ = (id) => document.getElementById(id);
  const el = {
    start: $("start"), spela: $("spela"), slut: $("slut"), niva: $("niva"),
    hud: $("hud"), fraga: $("fraga"), scen: $("scen"), svar: $("svar"),
    forklaring: $("forklaring"), nasta: $("nasta"), prickar: $("hudprickar"),
    stjarnor: $("stjarnrad"), ljud: $("ljudknapp"), slutstjarnor: $("slutstjarnor"),
    slutrad: $("slutrad"), slutrubrik: $("slutrubrik"), nivaRad: $("nivarad"),
    nivaRubrik: $("nivarubrik")
  };

  const S = {
    niva: 0, idx: 0, stjarnor: 0, fel: 0, last: false, ljud: true,
    fragor: [], nastaNiva: 0, klar: []
  };

  /* ---------------- röst ---------------- */
  function säg(text) {
    if (!S.ljud || !text) return;
    if (typeof window.__rost === "function") {
      if (!window.__rost(text)) console.warn("saknar mp3:", text);
    } else {
      console.warn("saknar mp3:", text);
    }
  }
  function tyst() { if (typeof window.__rostStopp === "function") window.__rostStopp(); }

  /* ---------------- Kotten ---------------- */
  function kotten(uttryck) {
    const mun = {
      glad: '<path d="M46 66 q14 12 28 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      tanker: '<path d="M48 68 q13 5 24 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      hejar: '<path d="M45 64 q15 16 30 0" stroke="#3b2f22" stroke-width="4" fill="none" stroke-linecap="round"/>',
      firar: '<path d="M45 63 q15 18 30 0 z" fill="#c0563b" stroke="#3b2f22" stroke-width="2.5"/>',
      lyssnar: '<ellipse cx="60" cy="67" rx="6" ry="7" fill="#3b2f22"/>'
    }[uttryck] || "";
    const ögon = uttryck === "tanker"
      ? '<circle cx="49" cy="52" r="4.5" fill="#3b2f22"/><circle cx="71" cy="52" r="4.5" fill="#3b2f22"/><path d="M44 43 q5-4 10 0" stroke="#3b2f22" stroke-width="2.5" fill="none"/><path d="M66 43 q5-4 10 0" stroke="#3b2f22" stroke-width="2.5" fill="none"/>'
      : '<circle cx="49" cy="52" r="5.5" fill="#3b2f22"/><circle cx="71" cy="52" r="5.5" fill="#3b2f22"/><circle cx="50.5" cy="50" r="1.8" fill="#fff"/><circle cx="72.5" cy="50" r="1.8" fill="#fff"/>';
    const armar = (uttryck === "hejar" || uttryck === "firar")
      ? '<path d="M30 70 q-14 -8 -18 -22" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M90 70 q14 -8 18 -22" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>'
      : '<path d="M32 78 q-12 6 -14 16" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M88 78 q12 6 14 16" stroke="#6b4a2f" stroke-width="6" fill="none" stroke-linecap="round"/>';
    const stjarnor = uttryck === "firar"
      ? '<path d="M20 26 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#e8b53a"/><path d="M100 20 l3 7 7 1 -5 5 1 7 -6-3 -6 3 1-7 -5-5 7-1z" fill="#e8b53a"/>'
      : "";
    return `<svg viewBox="0 0 120 130" role="img" aria-label="Kotten">${stjarnor}
      ${armar}
      <ellipse cx="60" cy="86" rx="30" ry="34" fill="#8a5a34"/>
      <ellipse cx="60" cy="86" rx="30" ry="34" fill="none" stroke="#6b4a2f" stroke-width="3"/>
      <path d="M34 74 q12 6 24 2 M36 88 q12 6 24 2 M38 102 q10 5 22 2 M62 76 q12 4 24-2 M64 90 q12 4 24-2 M66 104 q10 3 20 0" stroke="#6b4a2f" stroke-width="3" fill="none" stroke-linecap="round"/>
      <ellipse cx="60" cy="56" rx="26" ry="22" fill="#f0d3ae"/>
      <path d="M34 50 q-8 -14 6 -20 q-2 10 6 14" fill="#8a5a34"/>
      <path d="M86 50 q8 -14 -6 -20 q2 10 -6 14" fill="#8a5a34"/>
      ${ögon}${mun}
      <circle cx="38" cy="62" r="4" fill="#e79a86" opacity=".55"/>
      <circle cx="82" cy="62" r="4" fill="#e79a86" opacity=".55"/>
    </svg>`;
  }

  /* ---------------- scener ---------------- */
  const PAPER = '<rect width="400" height="300" rx="18" fill="#fbf7ee"/>';
  const BÄNK = '<rect x="0" y="232" width="400" height="68" fill="#e6dcc7"/><rect x="0" y="232" width="400" height="6" fill="#cfc2a6"/>';
  const hand = (x, y, rot, f) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="-16" y="-4" width="32" height="44" rx="14" fill="${f || "#f2c9a8"}" stroke="#d9a983" stroke-width="2"/><rect x="-14" y="-22" width="9" height="24" rx="4.5" fill="${f || "#f2c9a8"}" stroke="#d9a983" stroke-width="2"/><rect x="-2" y="-26" width="9" height="28" rx="4.5" fill="${f || "#f2c9a8"}" stroke="#d9a983" stroke-width="2"/><rect x="10" y="-20" width="9" height="22" rx="4.5" fill="${f || "#f2c9a8"}" stroke="#d9a983" stroke-width="2"/></g>`;
  const bubbla = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#ffffff" stroke="#a9c6d0" stroke-width="2"/>`;

  const SCENER = {
    handfat: () => `${PAPER}${BÄNK}
      <rect x="118" y="188" width="164" height="52" rx="12" fill="#dbe7ea" stroke="#9db3b8" stroke-width="3"/>
      <rect x="130" y="198" width="140" height="30" rx="8" fill="#c8dde2"/>
      <rect x="192" y="136" width="16" height="56" rx="7" fill="#9db3b8"/>
      <path d="M200 138 q36 0 36 32" stroke="#9db3b8" stroke-width="15" fill="none" stroke-linecap="round"/>
      <path d="M236 172 q0 10 -4 14" stroke="#8fc3d6" stroke-width="7" stroke-linecap="round"/>
      ${hand(160, 168, -14)}${hand(238, 168, 14)}
      ${bubbla(150, 148, 9)}${bubbla(168, 136, 7)}${bubbla(252, 140, 8)}${bubbla(270, 152, 6)}
      <rect x="312" y="160" width="46" height="76" rx="10" fill="#8fbfa4" stroke="#4f7d63" stroke-width="3"/>
      <rect x="322" y="146" width="26" height="18" rx="5" fill="#4f7d63"/>
      <text x="335" y="206" font-size="17" text-anchor="middle" fill="#fff" font-weight="700">TVÅL</text>`,

    kycklinghand: () => `${PAPER}${BÄNK}
      <rect x="60" y="176" width="150" height="58" rx="10" fill="#e9d3b4" stroke="#c9ab84" stroke-width="3"/>
      <ellipse cx="130" cy="204" rx="42" ry="20" fill="#e7a9a0" stroke="#c98077" stroke-width="3"/>
      <path d="M112 198 q10 8 22 2" stroke="#c98077" stroke-width="3" fill="none"/>
      ${hand(228, 150, 22)}
      <path d="M268 214 h84 v22 a18 18 0 0 1 -18 18 h-48 a18 18 0 0 1 -18 -18z" fill="#fffdf7" stroke="#9db3b8" stroke-width="3"/>
      <circle cx="288" cy="212" r="12" fill="#8fbf6a"/><circle cx="312" cy="208" r="14" fill="#e07a5f"/><circle cx="336" cy="214" r="11" fill="#8fbf6a"/>
      <text x="310" y="266" font-size="15" text-anchor="middle" fill="#6d6455">sallad</text>`,

    tvaBrador: () => `${PAPER}${BÄNK}
      <rect x="34" y="180" width="160" height="52" rx="10" fill="#e9d3b4" stroke="#c9ab84" stroke-width="3"/>
      <ellipse cx="114" cy="206" rx="46" ry="18" fill="#e7a9a0" stroke="#c98077" stroke-width="3"/>
      <text x="114" y="256" font-size="15" text-anchor="middle" fill="#6d6455">kyckling</text>
      <rect x="208" y="180" width="160" height="52" rx="10" fill="#d7e6d9" stroke="#8fb59a" stroke-width="3"/>
      <circle cx="250" cy="204" r="12" fill="#e08b3f"/><circle cx="288" cy="200" r="14" fill="#e08b3f"/><circle cx="326" cy="206" r="11" fill="#e08b3f"/>
      <path d="M244 196 l6 -14 M284 192 l5 -16 M324 198 l4 -13" stroke="#5f8f5f" stroke-width="4" stroke-linecap="round"/>
      <text x="288" y="256" font-size="15" text-anchor="middle" fill="#6d6455">grönsaker</text>`,

    smuligBank: () => `${PAPER}${BÄNK}
      <rect x="40" y="150" width="320" height="84" rx="8" fill="#f0e6d2" stroke="#d3c5a8" stroke-width="3"/>
      <g fill="#c9ab84"><circle cx="70" cy="196" r="5"/><circle cx="92" cy="206" r="4"/><circle cx="120" cy="192" r="6"/><circle cx="150" cy="210" r="4"/><circle cx="182" cy="198" r="5"/><circle cx="214" cy="208" r="4"/><circle cx="246" cy="194" r="6"/><circle cx="276" cy="206" r="4"/><circle cx="304" cy="198" r="5"/><circle cx="330" cy="210" r="4"/></g>
      <path d="M250 160 q18 -26 36 -6 q10 12 -6 16 z" fill="#c7dbe0" opacity=".9"/>
      <rect x="80" y="96" width="58" height="52" rx="8" fill="#8fbfa4" stroke="#4f7d63" stroke-width="3"/>
      <text x="109" y="130" font-size="14" text-anchor="middle" fill="#fff" font-weight="700">RENT</text>`,

    tvattKlocka: () => `${PAPER}${BÄNK}
      <circle cx="200" cy="128" r="74" fill="#fffdf7" stroke="#4f7d63" stroke-width="8"/>
      <circle cx="200" cy="128" r="6" fill="#3b2f22"/>
      <path d="M200 128 L200 84" stroke="#3b2f22" stroke-width="6" stroke-linecap="round"/>
      <path d="M200 128 L232 146" stroke="#c0563b" stroke-width="6" stroke-linecap="round"/>
      <text x="200" y="214" font-size="30" text-anchor="middle" fill="#1f5a40" font-weight="800">20 sek</text>
      ${hand(112, 178, -8)}${bubbla(96, 156, 8)}${bubbla(124, 148, 6)}`,

    kylskap: () => `${PAPER}
      <rect x="96" y="34" width="150" height="250" rx="14" fill="#f3f7f5" stroke="#9db3b8" stroke-width="4"/>
      <rect x="96" y="34" width="150" height="82" rx="14" fill="#e6efec" stroke="#9db3b8" stroke-width="4"/>
      <rect x="230" y="70" width="7" height="34" rx="3" fill="#9db3b8"/>
      <rect x="230" y="130" width="7" height="34" rx="3" fill="#9db3b8"/>
      <rect x="118" y="132" width="106" height="10" rx="4" fill="#cfe0d8"/>
      <rect x="118" y="186" width="106" height="10" rx="4" fill="#cfe0d8"/>
      <rect x="126" y="146" width="26" height="34" rx="6" fill="#8fbfa4"/><rect x="160" y="150" width="22" height="30" rx="6" fill="#e8b53a"/><rect x="190" y="146" width="26" height="34" rx="6" fill="#e07a5f"/>
      <circle cx="286" cy="164" r="52" fill="#fffdf7" stroke="#4f7d63" stroke-width="5"/>
      <text x="286" y="176" font-size="34" text-anchor="middle" fill="#1f5a40" font-weight="800">4°</text>
      <text x="286" y="200" font-size="14" text-anchor="middle" fill="#6d6455">kylskåp</text>`,

    frys: () => `${PAPER}
      <rect x="96" y="34" width="150" height="250" rx="14" fill="#eef4f7" stroke="#9db3b8" stroke-width="4"/>
      <rect x="96" y="34" width="150" height="82" rx="14" fill="#e0edf3" stroke="#9db3b8" stroke-width="4"/>
      <g stroke="#8fc3d6" stroke-width="4" stroke-linecap="round">
        <path d="M150 160 v40 M134 170 l32 20 M166 170 l-32 20"/>
        <path d="M212 170 v34 M199 178 l26 18 M225 178 l-26 18"/>
      </g>
      <circle cx="286" cy="164" r="52" fill="#fffdf7" stroke="#2f7d8f" stroke-width="5"/>
      <text x="286" y="174" font-size="26" text-anchor="middle" fill="#1d5f70" font-weight="800">−18°</text>
      <text x="286" y="198" font-size="14" text-anchor="middle" fill="#6d6455">frys</text>`,

    kylhyllor: () => `${PAPER}
      <rect x="66" y="24" width="268" height="262" rx="16" fill="#f3f7f5" stroke="#9db3b8" stroke-width="4"/>
      <rect x="80" y="96" width="240" height="9" rx="4" fill="#cfe0d8"/>
      <rect x="80" y="160" width="240" height="9" rx="4" fill="#cfe0d8"/>
      <rect x="80" y="224" width="240" height="9" rx="4" fill="#cfe0d8"/>
      <rect x="96" y="56" width="30" height="38" rx="6" fill="#e8b53a"/><rect x="136" y="60" width="26" height="34" rx="6" fill="#8fbfa4"/><circle cx="190" cy="76" r="18" fill="#e07a5f"/>
      <rect x="100" y="122" width="26" height="36" rx="6" fill="#8fbfa4"/><rect x="136" y="126" width="30" height="32" rx="6" fill="#c7dbe0"/>
      <rect x="92" y="190" width="86" height="32" rx="8" fill="#e7a9a0" stroke="#c98077" stroke-width="3"/>
      <text x="135" y="212" font-size="13" text-anchor="middle" fill="#8a4a42" font-weight="700">kyckling</text>
      <path d="M238 196 v26" stroke="#c0563b" stroke-width="5" stroke-linecap="round"/><path d="M238 222 l-9 -12 M238 222 l9 -12" stroke="#c0563b" stroke-width="5" stroke-linecap="round"/>
      <text x="300" y="214" font-size="14" fill="#6d6455">längst ner</text>`,

    tina: () => `${PAPER}${BÄNK}
      <rect x="40" y="70" width="140" height="160" rx="12" fill="#f3f7f5" stroke="#9db3b8" stroke-width="4"/>
      <rect x="54" y="150" width="112" height="8" rx="4" fill="#cfe0d8"/>
      <ellipse cx="110" cy="132" rx="40" ry="16" fill="#e7a9a0" stroke="#c98077" stroke-width="3"/>
      <text x="110" y="98" font-size="15" text-anchor="middle" fill="#1f5a40" font-weight="700">i kylen</text>
      <path d="M200 150 h44" stroke="#2f7d5b" stroke-width="6" stroke-linecap="round"/><path d="M238 140 l12 10 -12 10" stroke="#2f7d5b" stroke-width="6" fill="none" stroke-linecap="round"/>
      <ellipse cx="322" cy="206" rx="44" ry="18" fill="#e7a9a0" stroke="#c98077" stroke-width="3"/>
      <circle cx="322" cy="86" r="26" fill="#e8b53a"/><g stroke="#e8b53a" stroke-width="5" stroke-linecap="round"><path d="M322 44 v-10 M322 128 v10 M280 86 h-10 M364 86 h10 M292 56 l-7 -7 M352 56 l7 -7"/></g>
      <text x="322" y="256" font-size="14" text-anchor="middle" fill="#6d6455">på bänken</text>`,

    mjolkSol: () => `${PAPER}${BÄNK}
      <circle cx="308" cy="76" r="34" fill="#e8b53a"/>
      <g stroke="#e8b53a" stroke-width="6" stroke-linecap="round"><path d="M308 26 v-12 M308 126 v12 M258 76 h-12 M358 76 h12 M272 40 l-9 -9 M344 40 l9 -9"/></g>
      <path d="M120 130 l24 -34 h52 l24 34 v102 h-100z" fill="#fffdf7" stroke="#9db3b8" stroke-width="4"/>
      <path d="M144 96 h52 l10 14 h-72z" fill="#c7dbe0"/>
      <text x="170" y="186" font-size="20" text-anchor="middle" fill="#2f7d5b" font-weight="800">MJÖLK</text>
      <rect x="230" y="200" width="120" height="12" rx="6" fill="#d3c5a8"/>
      <text x="290" y="248" font-size="15" text-anchor="middle" fill="#6d6455">hela dagen</text>`,

    stektermometer: () => `${PAPER}${BÄNK}
      <path d="M60 190 h180 a26 26 0 0 1 0 52 h-180z" fill="#5d6668"/>
      <rect x="72" y="182" width="156" height="14" rx="7" fill="#7b8486"/>
      <ellipse cx="150" cy="186" rx="52" ry="16" fill="#e7a9a0" stroke="#c98077" stroke-width="3"/>
      <path d="M270 60 v120" stroke="#9db3b8" stroke-width="12" stroke-linecap="round"/>
      <circle cx="270" cy="60" r="30" fill="#fffdf7" stroke="#4f7d63" stroke-width="5"/>
      <text x="270" y="68" font-size="19" text-anchor="middle" fill="#1f5a40" font-weight="800">70°</text>
      <path d="M270 180 l-10 18 h20z" fill="#9db3b8"/>
      <text x="270" y="248" font-size="14" text-anchor="middle" fill="#6d6455">inuti köttet</text>`,

    varmhall: () => `${PAPER}${BÄNK}
      <rect x="96" y="150" width="150" height="82" rx="12" fill="#d8e8df" stroke="#4f7d63" stroke-width="3"/>
      <rect x="96" y="150" width="150" height="16" rx="8" fill="#4f7d63"/>
      <rect x="118" y="96" width="106" height="58" rx="10" fill="#cfd8d5" stroke="#7b8486" stroke-width="4"/>
      <ellipse cx="171" cy="96" rx="53" ry="10" fill="#b9c4c1"/>
      <g stroke="#c9c2b4" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"><path d="M148 84 q-10 -12 0 -24 q10 -12 0 -24"/><path d="M194 84 q-10 -12 0 -24 q10 -12 0 -24"/></g>
      <circle cx="300" cy="150" r="50" fill="#fffdf7" stroke="#c0563b" stroke-width="5"/>
      <text x="300" y="160" font-size="27" text-anchor="middle" fill="#a8432c" font-weight="800">60°</text>
      <text x="300" y="184" font-size="13" text-anchor="middle" fill="#6d6455">minst</text>`,

    kallhall: () => `${PAPER}${BÄNK}
      <rect x="70" y="150" width="170" height="82" rx="12" fill="#e4eff4" stroke="#2f7d8f" stroke-width="3"/>
      <rect x="88" y="168" width="34" height="46" rx="6" fill="#8fbfa4"/><rect x="130" y="172" width="28" height="42" rx="6" fill="#e8b53a"/><ellipse cx="196" cy="196" rx="26" ry="20" fill="#e07a5f"/>
      <g stroke="#8fc3d6" stroke-width="4" stroke-linecap="round"><path d="M80 136 h44 M100 124 v24"/><path d="M160 132 h40 M178 120 v24"/></g>
      <circle cx="304" cy="164" r="50" fill="#fffdf7" stroke="#2f7d8f" stroke-width="5"/>
      <text x="304" y="174" font-size="27" text-anchor="middle" fill="#1d5f70" font-weight="800">8°</text>
      <text x="304" y="198" font-size="13" text-anchor="middle" fill="#6d6455">högst</text>`,

    termometerZon: () => `${PAPER}
      <rect x="150" y="26" width="44" height="230" rx="22" fill="#fffdf7" stroke="#9db3b8" stroke-width="4"/>
      <rect x="164" y="60" width="16" height="180" rx="8" fill="#e4eff4"/>
      <rect x="164" y="118" width="16" height="80" rx="8" fill="#c0563b"/>
      <circle cx="172" cy="256" r="26" fill="#c0563b" stroke="#a8432c" stroke-width="3"/>
      <path d="M212 118 h74" stroke="#c0563b" stroke-width="3"/><path d="M212 198 h74" stroke="#c0563b" stroke-width="3"/>
      <text x="292" y="124" font-size="17" fill="#a8432c" font-weight="700">60°</text>
      <text x="292" y="204" font-size="17" fill="#a8432c" font-weight="700">8°</text>
      <text x="292" y="166" font-size="15" fill="#6d6455">bakterierna</text>
      <text x="292" y="184" font-size="15" fill="#6d6455">trivs bäst</text>`,

    rester: () => `${PAPER}${BÄNK}
      <path d="M56 176 h140 l-10 56 h-120z" fill="#cfd8d5" stroke="#7b8486" stroke-width="4"/>
      <ellipse cx="126" cy="176" rx="70" ry="12" fill="#b9c4c1"/>
      <ellipse cx="126" cy="174" rx="56" ry="8" fill="#e0b07a"/>
      <g stroke="#c9c2b4" stroke-width="5" fill="none" stroke-linecap="round" opacity=".85"><path d="M104 156 q-9 -11 0 -22 q9 -11 0 -22"/><path d="M146 156 q-9 -11 0 -22 q9 -11 0 -22"/></g>
      <path d="M216 186 h52" stroke="#2f7d5b" stroke-width="6" stroke-linecap="round"/><path d="M260 174 l14 12 -14 12" stroke="#2f7d5b" stroke-width="6" fill="none" stroke-linecap="round"/>
      <rect x="290" y="80" width="92" height="172" rx="12" fill="#f3f7f5" stroke="#9db3b8" stroke-width="4"/>
      <rect x="304" y="150" width="64" height="8" rx="4" fill="#cfe0d8"/>
      <rect x="308" y="166" width="52" height="40" rx="8" fill="#cfd8d5" stroke="#7b8486" stroke-width="3"/>
      <text x="336" y="116" font-size="14" text-anchor="middle" fill="#1f5a40" font-weight="700">kylen</text>
      <text x="336" y="134" font-size="13" text-anchor="middle" fill="#6d6455">under 8°</text>`
  };

  function rita(scen) {
    el.scen.innerHTML = (SCENER[scen] || (() => PAPER))();
  }

  /* ---------------- spel ---------------- */
  function fragorINiva(n) { return D.UPPGIFTER.filter(u => u.niva === n); }

  function startaNiva(n) {
    S.niva = n; S.idx = 0; S.fel = 0; S.last = false;
    S.fragor = fragorINiva(n);
    el.niva.hidden = true; el.slut.hidden = true; el.start.hidden = true;
    el.hud.hidden = false; el.spela.hidden = false;
    if (window.skolappar && window.skolappar.event) window.skolappar.event("level", n + 1);
    tyst();
    säg(D.NIVAER[n].intro);
    visaUppgift();
  }

  function visaUppgift() {
    const u = S.fragor[S.idx];
    S.fel = 0; S.last = false;
    el.fraga.textContent = u.fraga;
    rita(u.scen);
    el.forklaring.hidden = true; el.forklaring.textContent = "";
    el.nasta.hidden = true;
    el.svar.innerHTML = "";
    u.alt.forEach((text, i) => {
      const b = document.createElement("button");
      b.className = "svarskort";
      b.type = "button";
      b.textContent = text;
      b.setAttribute("aria-label", text);
      b.addEventListener("click", () => svara(i, b));
      el.svar.appendChild(b);
    });
    ritaPrickar();
    säg(u.fraga);
    if (window.skolappar && window.skolappar.event) window.skolappar.event("round_start");
  }

  function ritaPrickar() {
    el.prickar.innerHTML = "";
    S.fragor.forEach((_, i) => {
      const i2 = document.createElement("i");
      if (i < S.idx) i2.className = "klar";
      if (i === S.idx) i2.className = "nu";
      el.prickar.appendChild(i2);
    });
    el.stjarnor.textContent = "★ " + S.stjarnor;
  }

  function svara(i, knapp) {
    const u = S.fragor[S.idx];
    if (S.last) return;
    if (i === u.ratt) {
      S.last = true;
      knapp.classList.add("ratt");
      if (S.fel === 0) S.stjarnor++;
      el.stjarnor.textContent = "★ " + S.stjarnor;
      el.forklaring.textContent = D.RATT + " " + u.forklaring;
      el.forklaring.hidden = false;
      el.nasta.hidden = false;
      säg(D.RATT + " " + u.forklaring);
      if (window.skolappar && window.skolappar.event) {
        const procent = Math.round(((S.idx + 1) / S.fragor.length) * 100);
        window.skolappar.event("round_done", procent);
      }
    } else {
      S.fel++;
      knapp.classList.add("fel");
      knapp.disabled = true;
      if (S.fel === 1) {
        säg(D.FEL1);
      } else {
        säg(D.FEL2);
        const ratt = el.svar.children[u.ratt];
        if (ratt) ratt.classList.add("puls");
      }
    }
  }

  function nasta() {
    S.idx++;
    if (S.idx < S.fragor.length) { visaUppgift(); return; }
    tyst();
    if (S.niva < D.NIVAER.length - 1) {
      el.spela.hidden = true; el.hud.hidden = true;
      el.nivaRubrik.textContent = "Snyggt!";
      el.nivaRad.textContent = D.NIVA_KLAR;
      $("kottenniva").innerHTML = kotten("hejar");
      el.niva.hidden = false;
      säg(D.NIVA_KLAR);
      S.nastaNiva = S.niva + 1;
    } else {
      el.spela.hidden = true; el.hud.hidden = true;
      el.slutstjarnor.textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
      el.slutrubrik.textContent = D.ALLA_KLARA;
      el.slutrad.textContent = D.SLUT_RAD;
      $("kottenslut").innerHTML = kotten("firar");
      el.slut.hidden = false;
      säg(D.ALLA_KLARA + " " + D.SLUT_RAD);
    }
  }

  function borja() {
    S.stjarnor = 0; S.niva = 0;
    el.stjarnor.textContent = "★ 0";
    tyst();
    startaNiva(0);
  }

  /* ---------------- ljud och knappar ---------------- */
  function ljudLage() {
    el.ljud.textContent = S.ljud ? "🔊" : "🔇";
    el.ljud.setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
  }
  el.ljud.addEventListener("click", () => {
    S.ljud = !S.ljud;
    ljudLage();
    if (!S.ljud) tyst();
    else säg(D.NIVAER[S.niva].intro);
    if (!S.ljud && window.skolappar && window.skolappar.event) window.skolappar.event("sound_off");
  });

  $("spelaknapp").addEventListener("click", borja);
  $("igenknapp").addEventListener("click", borja);
  $("fortsattknapp").addEventListener("click", () => startaNiva(S.nastaNiva));
  el.nasta.addEventListener("click", nasta);

  $("kottenstart").innerHTML = kotten("glad");
  ljudLage();

  /* dev/testkrok */
  window.__spel = {
    S, startaNiva, visaUppgift, nasta, svara: (i) => {
      const k = el.svar.children[i];
      if (k) svara(i, k);
    },
    valj: (i) => {
      const k = el.svar.children[i];
      if (k) svara(i, k);
    },
    kotten
  };
})();
