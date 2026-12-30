/* ==========================================================
   One small infographic per project (inline SVG, 320 x 200).
   Colours come from CSS: .s solid, .m mid tint, .l light tint.
   Exposes window.Art.draw(projectId).
   ========================================================== */
(() => {
  'use strict';
  const n = v => +v.toFixed(1);
  const R = (x, y, w, h, r, c, extra = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" class="${c}" ${extra}/>`;
  const C = (x, y, r, c) => `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" class="${c}"/>`;
  const P = (d, c) => `<path d="${d}" class="${c}"/>`;
  const T = (x, y, t, c = 't', a = 'middle') => `<text x="${n(x)}" y="${n(y)}" text-anchor="${a}" class="${c}">${t}</text>`;
  const G = (tf, inner) => `<g transform="${tf}">${inner}</g>`;
  const arrow = (x1, x2, y) => P(`M${x1} ${y}H${x2}M${x2 - 8} ${y - 7}l8 7-8 7`, 'k');
  const tick = (x, y, s = 1, c = 'kp') => P(`M${x - 6 * s} ${y}l${4 * s} ${4.5 * s} ${8 * s}-${9 * s}`, c);

  const art = {
    newby: {
      alt: 'Loose sheets, notes and emails on the left become one tidy workbook on the right.',
      svg: () => {
        const sheet = R(-24, -30, 48, 60, 5, 'l b') + P('M-14 -14h28M-14 -2h28M-14 10h18', 'k2');
        const mail = R(-29, -19, 58, 38, 5, 'l b') + P('M-27 -16l27 20 27-20', 'k2');
        let cells = '';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) cells += R(200 + c * 31, 78 + r * 21, 26, 15, 3, (r * 3 + c) % 4 === 1 ? 's' : 'm');
        return G('translate(52 58) rotate(-10)', sheet) + G('translate(108 82) rotate(8)', sheet) + G('translate(66 142) rotate(-5)', mail) +
          arrow(146, 176, 100) + R(188, 40, 112, 128, 10, 'l b') + R(200, 52, 88, 16, 4, 's') + cells;
      },
    },
    conscious: {
      alt: 'Average reward by version: V2 181, V3 minus 4,500, V5 206, V6 249, V7 248.',
      svg: () => {
        const base = 128, w = 38, x = i => 32 + i * 54;
        const bar = (i, v, l, best) => { const h = v * 0.36; return R(x(i), base - h, w, h, 5, best ? 's' : 'm') + T(x(i) + w / 2, base - h - 8, '+' + v, best ? 't' : 'ts') + T(x(i) + w / 2, base + 19, l, 'ts'); };
        return P(`M20 ${base}H300`, 'k3') + bar(0, 181, 'V2') +
          R(x(1), base + 1, w, 42, 5, 'bad') + T(x(1) + w / 2, base - 8, 'V3', 'ts') + T(x(1) + w / 2, base + 60, 'crashed', 'ts') +
          bar(2, 206, 'V5') + bar(3, 249, 'V6', true) + bar(4, 248, 'V7');
      },
    },
    coop: {
      alt: 'A cargo bike on a dotted route from a workshop to a front door.',
      svg: () => {
        const house = (x, y) => P(`M${x - 24} ${y}l24-22 24 22v32h-48z`, 'l b') + R(x - 7, y + 12, 14, 20, 2, 's');
        const bike = C(-24, 14, 13, 'kf') + C(26, 14, 13, 'kf') + P('M-24 14l14-24h26l10 24M-10 -10l12 24h-26M2 14l14-24M16 -10v-9h9M-15 -14h10', 'k') + R(-42, -20, 24, 18, 4, 's');
        return P('M56 142C110 190 120 92 164 118S236 150 262 88', 'kd') + house(52, 104) + G('translate(158 88)', bike) +
          P('M264 84c-17-20-24-29-24-40a24 24 0 1 1 48 0c0 11-7 20-24 40z', 's') + C(264, 43, 8, 'pf');
      },
    },
    adam: {
      alt: 'Two squares drawn to scale: 4,474 states before, 392 after. Eleven times fewer.',
      svg: () => R(34, 30, 128, 128, 10, 'm') + T(98, 102, '4,474', 'tb') + T(98, 180, 'before', 'ts') +
        arrow(180, 210, 94) + R(236, 74, 38, 38, 6, 's') + T(255, 60, '392', 'tb') + T(255, 180, 'after', 'ts'),
    },
    'secure-api': {
      alt: 'A readable message is locked on its way across, then readable again and signed on arrival.',
      svg: () => {
        const note = x => R(x, 70, 72, 52, 10, 'l b') + T(x + 36, 102, 'Hello');
        return note(22) + arrow(102, 122, 96) + R(130, 58, 60, 76, 12, 's') + P('M149 92v-8a11 11 0 0 1 22 0v8', 'kp') + R(144, 92, 32, 24, 5, 'pf') +
          arrow(198, 218, 96) + note(226) + C(292, 66, 13, 's') + tick(292, 66, 0.85) +
          T(58, 158, 'write', 'ts') + T(160, 158, 'x9#fa2', 'ts') + T(262, 158, 'signed', 'ts');
      },
    },
    nlp: {
      alt: 'Macro F1 score: always guessing false 0.39, best word counting model 0.58, fine tuned transformer 0.62.',
      svg: () => [['Always say “false”', 0.391], ['Counting words', 0.576], ['Transformer', 0.618]].map(([l, v], i) => {
        const y = 30 + i * 54, w = v * 370;
        return T(24, y + 4, l, 'ts', 'start') + R(24, y + 12, w, 20, 5, i === 2 ? 's' : 'm') + T(24 + w + 9, y + 27, v.toFixed(2), 't', 'start');
      }).join(''),
    },
    mnist: {
      alt: 'Wrong answers in every 100: 17 for the first model, 6 for the second, 1 for the third.',
      svg: () => [[17, '82.6%'], [6, '94.3%'], [1, '99.1%']].map(([bad, l], k) => {
        const x0 = 20 + k * 98; let s = '';
        for (let i = 0; i < 100; i++) s += R(x0 + (i % 10) * 8.5, 34 + ((i / 10) | 0) * 8.5, 6.5, 6.5, 1.5, i >= 100 - bad ? 's' : 'm');
        return s + T(x0 + 41, 148, l, k === 2 ? 't' : 'ts');
      }).join('') + T(160, 178, 'solid squares are mistakes', 'ts'),
    },
    codegen: {
      alt: 'Valid Python answers: 4 of 6 with a plain prompt, 6 of 6 with clear rules.',
      svg: () => [['Plain prompt', 4], ['Clear rules', 6]].map(([l, ok], r) => {
        const y = 32 + r * 78; let s = T(26, y + 6, l, 'ts', 'start');
        for (let i = 0; i < 6; i++) { const x = 26 + i * 46; s += R(x, y + 16, 38, 38, 8, i < ok ? (r ? 's' : 'm') : 'out'); s += i < ok ? tick(x + 19, y + 35, 1.1, r ? 'kp' : 'k') : P(`M${x + 13} ${y + 29}l12 12m0-12l-12 12`, 'k2'); }
        return s;
      }).join(''),
    },
    'human-world': {
      alt: 'Sixteen small training arenas, each with one agent looking for food.',
      svg: () => {
        const a = [[9, 24], [22, 10], [12, 12], [26, 24], [8, 10], [18, 26], [28, 12], [12, 22], [20, 16], [8, 26], [26, 10], [16, 12], [10, 16], [24, 26], [14, 8], [28, 22]];
        const f = [[27, 9], [9, 26], [27, 25], [10, 9], [26, 27], [27, 9], [9, 26], [28, 10], [8, 9], [26, 11], [9, 27], [27, 27], [27, 26], [9, 10], [26, 27], [10, 11]];
        let s = '';
        for (let i = 0; i < 16; i++) { const x = 76 + (i % 4) * 43, y = 16 + ((i / 4) | 0) * 43; s += R(x, y, 37, 37, 7, 'l b') + C(x + a[i][0], y + a[i][1], 5.5, 's') + C(x + f[i][0], y + f[i][1], 3, 'food'); }
        return s;
      },
    },
    'campus-map': {
      alt: 'A floor plan with a dotted route from the entrance to a room.',
      svg: () => R(40, 26, 240, 148, 10, 'l b') + P('M120 26v52M120 104v70M200 26v36M200 90v84M40 92h44M108 92h64M236 108h44', 'k2') + R(202, 110, 76, 62, 4, 'm') +
        P('M60 174V134Q60 118 76 118H176Q186 118 186 108V84Q186 76 194 76H216Q220 76 220 84V118', 'kd') + C(60, 172, 7, 's') +
        P('M240 150c-12-14-16-20-16-28a16 16 0 1 1 32 0c0 8-4 14-16 28z', 's') + C(240, 121, 5.5, 'pf'),
    },
    halal: {
      alt: 'A phone map with three pins: valid, expiring soon and expired, each with its own shape.',
      svg: () => R(106, 10, 108, 184, 18, 'l b') + P('M108 70c30 12 50-14 104 6M108 132c40-18 60 10 104-8M150 28v150', 'k3') +
        C(136, 58, 15, 'ok') + tick(136, 58, 1) + P('M184 88l17 29h-34z', 'food') + P('M184 98v9M184 111v1', 'kp') + R(124, 138, 28, 28, 5, 'bad') + P('M132 146l12 12m0-12l-12 12', 'kp') +
        T(92, 63, 'Valid', 'ts', 'end') + T(228, 110, 'Ends soon', 'ts', 'start') + T(92, 157, 'Expired', 'ts', 'end'),
    },
    lighthr: {
      alt: 'People sorted into three groups, with a balance above to show the fairness check.',
      svg: () => {
        const g = (cx, cy, c) => C(cx, cy, 36, 'l') + [[-14, -10], [6, -16], [18, 2], [-4, 4], [-18, 12], [8, 18]].map(([x, y]) => C(cx + x, cy + y, 6, c)).join('');
        return P('M160 24v34M104 40h112M104 40l-12 18h24zM216 40l-12 18h24z', 'k2') + g(68, 126, 's') + g(160, 126, 'm') + g(252, 126, 'inkf');
      },
    },
    engagement: {
      alt: 'One senior tutor oversees two supervisors, who each look after three students.',
      svg: () => P('M190 48V70M130 92V70H250V92M130 116v16M90 150V132H170V150M130 132v18M250 116v16M210 150V132H290V150M250 132v18', 'k3') +
        C(190, 34, 17, 's') + C(130, 104, 13, 'm') + C(250, 104, 13, 'm') + [90, 130, 170, 210, 250, 290].map(x => C(x, 160, 10, 'l b')).join('') +
        T(12, 39, 'Tutor', 'ts', 'start') + T(12, 109, 'Supervisors', 'ts', 'start') + T(12, 164, 'Students', 'ts', 'start'),
    },
    netdb: {
      alt: 'A laptop connected over the network to a database.',
      svg: () => R(38, 58, 96, 64, 8, 'l b') + R(50, 70, 50, 7, 3, 's') + R(50, 84, 72, 7, 3, 'm') + R(50, 98, 36, 7, 3, 'm') + P('M26 134H146', 'k') +
        P('M150 92H206', 'kd') + P('M214 62v68c0 9 17 16 38 16s38-7 38-16V62', 'l b') + P('M214 96c0 9 17 16 38 16s38-7 38-16', 'k2') + `<ellipse cx="252" cy="62" rx="38" ry="15" class="s"/>`,
    },
    rota: {
      alt: 'A week of shifts laid out as a tidy rota.',
      svg: () => {
        const w = [[0, 2], [3, 2], [5, 2], [1, 3], [5, 1], [0, 1], [2, 2], [6, 1]], rows = [0, 0, 0, 1, 1, 2, 2, 2];
        let s = [...'MTWTFSS'].map((d, i) => T(50 + i * 37, 40, d, 'ts')).join('');
        for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) s += R(34 + c * 37, 54 + r * 38, 32, 30, 6, 'l');
        return s + w.map(([c, len], i) => R(34 + c * 37, 54 + rows[i] * 38, len * 37 - 5, 30, 6, i % 3 === 1 ? 'm' : 's')).join('');
      },
    },
  };

  window.Art = {
    draw(id) {
      const a = art[id];
      return a ? `<svg viewBox="0 0 320 200" role="img" aria-label="${a.alt}">${a.svg()}</svg>` : '';
    },
  };
})();
