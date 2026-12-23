(function () {
  'use strict';
  var R = window.ROCK, T = R.t, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var byId = {}; R.genres.forEach(function (g) { byId[g.id] = g; });
  function url(id) { return R.base + R.dir + '/' + id + '.html'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function chip(id) { return '<a href="' + url(id) + '">' + esc(byId[id].name) + '</a>'; }
  function chips(ids) { return ids.length ? '<div class="chips">' + ids.map(chip).join('') + '</div>' : '<p class="none">' + T.none + '</p>'; }

  /* ---------- Sintetizador: a base de cada gênero, escrita em tools/sounds.py ---------- */
  var SOUNDS = window.ROCK_SOUNDS || {};
  var CHORD = { '': [0, 4, 7], m: [0, 3, 7], d: [0, 4, 7, 10], j: [0, 4, 7, 11], n: [0, 3, 7, 10], s: [0, 5, 7], g: [0, 2, 7], p: [0, 7, 12] };
  var SHAPE = { p: [0, 7, 12], b: [0, 7], v: [0, 9], w: [0, 10], o: [0, 12], M: [0, 4, 7], z: [0, 6], y: [0, 1, 7] };
  // Oitava de cada instrumento em relação à tônica do gênero.
  var OCT = { gt: 0, cl: 0, wa: 12, ac: 0, tw: 0, ld: 12, bj: 12, si: 0, bs: -12, up: -12, sl: -12, sb: -12, db: -12, pn: 12, hp: 12, ep: 12, og: 12, fa: 12, sq: 0, sy: 0, pd: 12, me: 12, ch: 12, vo: 12, br: 12, fh: 0, sx: 12, fl: 24, wt: 24, vl: 12, ce: -12, ax: 12, hm: 12, ps: 12, th: 12, fb: 12, ns: 0 };
  // Timbres sintetizados: h harmônicos ou onda, n vozes (cents), a ataque, r soltura, dc decaimento, lp filtro, vb vibrato, v volume.
  var TONE = {
    pn: { h: [1, .55, .35, .22, .14, .09, .06, .04], n: [-4, 4], a: .002, dc: 1.3, lp: [5200, 1300, .5], v: .3 },
    hp: { h: [.5, .7, .7, .65, .6, .55, .5, .45, .4, .35, .3], n: [0], a: .001, dc: .55, lp: [8000, 3500, .4], v: .22 },
    ep: { h: [1, .06, .16, .02, 0, 0, .07], n: [-3, 3], a: .004, dc: 1.9, lp: [3800, 1100, .5], v: .34 },
    og: { h: [1, .8, .7, .55, 0, .4, 0, .35], n: [0], a: .008, r: .04, vb: [6.4, 9], v: .13 },
    fa: { h: [.6, .5, .8, .4, .6, .3, .5, .3, .3], n: [0], a: .004, r: .02, vb: [7, 14], v: .16 },
    sq: { h: 'square', n: [0], a: .004, r: .03, lp: [3200, 1300, .12], v: .15 },
    sy: { h: 'sawtooth', n: [-8, 8], a: .006, r: .06, lp: [4200, 1700, .2], v: .13 },
    pd: { h: 'sawtooth', n: [-11, -4, 5, 12], a: .16, r: .3, lp: [2300, 2300, .1], v: .065 },
    me: { h: [1, .5, .4, .2, .15, .1], n: [-9, 0, 8], a: .09, r: .12, vb: [5.2, 16], v: .12 },
    ch: { h: 'sawtooth', n: [-14, -5, 6, 13], a: .12, r: .25, fm: [620, 1080], vb: [5.3, 14], v: .3 },
    vo: { h: 'sawtooth', n: [-24, -9, 8, 22], a: .015, r: .06, fm: [760, 1250], v: .42 },
    br: { h: 'sawtooth', n: [-7, 0, 7], a: .02, r: .05, lp: [900, 3400, .06], v: .13 },
    fh: { h: [1, .6, .35, .2, .1], n: [-3, 3], a: .06, r: .1, lp: [900, 1500, .1], v: .26 },
    sx: { h: 'sawtooth', n: [-3, 4], a: .025, r: .05, fm: [560, 1500], vb: [5.2, 20], v: .5 },
    wt: { h: [1, .12, .14, .03], n: [0], a: .03, r: .04, vb: [5.6, 16], v: .17 },
    vl: { h: 'sawtooth', n: [-3, 3], a: .035, r: .05, lp: [4200, 3600, .1], vb: [5.8, 13], v: .15 },
    ce: { h: 'sawtooth', n: [-3, 3], a: .05, r: .08, lp: [1400, 1200, .1], vb: [5, 9], v: .3 },
    ax: { h: [1, .7, .8, .5, .5, .4, .3, .2], n: [-9, 9], a: .025, r: .03, v: .08 },
    hm: { h: [.8, 1, .7, .6, .45, .35, .2], n: [0], a: .03, r: .04, vb: [5.5, 22], v: .15 },
    ps: { h: [1, .5, .24, .12, .05], n: [0], a: .05, r: .12, dc: 3.2, vb: [5, 14], gl: -2, v: .24 },
    th: { h: [1, .1], n: [0], a: .2, r: .3, vb: [4.5, 60], gl: -7, v: .12 },
    fb: { h: [.4, 1, .3, .7, .2], n: [-6, 7], a: .5, r: .3, vb: [3, 12], v: .08 },
    sb: { h: 'sawtooth', n: [-5, 5], a: .003, r: .02, lp: [1500, 260, .16], q: 6, v: .4 },
    bs: { h: 'sawtooth', n: [0], a: .006, r: .02, lp: [900, 620, .2], v: .46 }
  };
  var PLUCKED = { gt: 1, cl: 1, wa: 1, ac: 1, tw: 1, ld: 1, bj: 1, si: 1, up: 1, sl: 1, db: 1 };
  // Mixagem: correção em dB medida com ROCK.renderTest, um instrumento por vez.
  var LEVEL = { up: -8.4, cl: -9.5, hm: 8.4, ld: -3.1, og: 4.6, pn: -3.1, bs: -1.1, ch: -1.5, ac: 1.7, ps: 1, vl: 1.2, sx: 0.5, ce: -3, pd: 1, gt: -4.6, fa: 7.1, vo: 0.2, hp: 7.8, fh: -2.3, tw: -4.9, si: -7.5, fb: 1.4, ep: -3.8, th: -1.3, sy: 0.2, sq: -1.9, me: -0.6, sl: -2.8, wa: -9.6, sb: -4.3, ns: -0.9, db: -2, bj: 3, ax: 8, wt: 0.5, br: 3 };
  // Jogos de bateria: afinação e duração do bumbo, estalo, filtro e duração da caixa, corpo da caixa.
  var KITS = {
    std:   { k: [150, 50, .2, .16], s: [3200, .17, .5], room: .5 },
    soft:  { k: [120, 48, .18, .03], s: [4600, .11, .25], room: .35, lv: .62 },
    dry:   { k: [145, 58, .13, .2], s: [2900, .11, .6], room: .12 },
    lofi:  { k: [130, 60, .14, .1], s: [2200, .15, .45], room: .7, lp: 4800 },
    big:   { k: [140, 44, .3, .16], s: [2300, .34, .6], room: 1.3 },
    metal: { k: [190, 56, .1, .75], s: [3600, .13, .55], room: .25 },
    el:    { k: [130, 43, .34, .06], s: [1900, .19, .2], room: .25 },
    ind:   { k: [220, 45, .24, .5], s: [1500, .26, .7], room: .8 }
  };
  function noiseBuf(ctx, secs) {
    var b = ctx.createBuffer(1, Math.floor(ctx.sampleRate * secs), ctx.sampleRate), d = b.getChannelData(0);
    for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  function env(g, t, peak, dur) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  }
  // Corda dedilhada (Karplus-Strong): um ruído curto circula num atraso filtrado e decai como uma corda real.
  // Tipos: open solta, mute abafada com a palma, short banjo, soft contrabaixo.
  var PLUCK = { open: [.35, .9985, 3.2], mute: [.75, .972, .32], 'short': [.1, .987, .6], soft: [.86, .994, 1.2] };
  var plucks = {};
  function pluck(ctx, f, type) {
    var sr = ctx.sampleRate, key = sr + '|' + f.toFixed(1) + '|' + type, P = PLUCK[type];
    if (plucks[key]) return plucks[key];
    if (Object.keys(plucks).length > 120) plucks = {};
    var N = Math.max(2, Math.round(sr / f)), len = Math.floor(sr * P[2]), b = ctx.createBuffer(1, len, sr), d = b.getChannelData(0);
    var pick = Math.max(1, Math.floor(N * 0.17)), last = 0, i;
    for (i = 0; i < N && i < len; i++) { last = last * P[0] + (Math.random() * 2 - 1); d[i] = last * 0.5; }
    for (i = N - 1; i >= pick; i--) d[i] -= d[i - pick]; // posição da palheta na corda
    for (i = N + 1; i < len; i++) d[i] = P[1] * 0.5 * (d[i - N] + d[i - N - 1]);
    return (plucks[key] = { buffer: b, rate: f * (N + 0.5) / sr });
  }
  function curve(drive) {
    var c = new Float32Array(2048), k = drive * drive * 1.1 + 0.5, n = Math.tanh(k);
    for (var i = 0; i < 2048; i++) { var x = i / 1024 - 1; c[i] = Math.tanh(k * (x + 0.04 * x * x)) / n; }
    return c;
  }
  function biquad(ctx, type, f, q, gain) {
    var n = ctx.createBiquadFilter(); n.type = type; n.frequency.value = f;
    if (q) n.Q.value = q;
    if (gain) n.gain.value = gain;
    return n;
  }
  function gainNode(ctx, v) { var g = ctx.createGain(); g.gain.value = v; return g; }
  function chainAll(list) { for (var i = 0; i + 1 < list.length; i++) list[i].connect(list[i + 1]); return list[list.length - 1]; }
  // Um amplificador com caixa: corta graves antes da distorção, satura e depois molda como um falante de guitarra.
  // As guitarras de mesmo ajuste e mesmo lado dividem a caixa, para gastar menos processamento.
  function cabinet(ctx, ch, drive, pan) {
    var key = drive + '|' + pan, input = ch.cab[key], panner, heavy = ch.heavy; if (input) return input;
    input = ch.cab[key] = ctx.createGain(); panner = ctx.createStereoPanner(); panner.pan.value = pan;
    chainAll([input, biquad(ctx, 'highpass', ch.hp || 75, 0.7), biquad(ctx, 'peaking', 110, 1, 2 + heavy * 0.35),
      biquad(ctx, 'peaking', 480, 1, -1 - drive * 0.45), biquad(ctx, 'peaking', 2500, 0.9, 1 + drive * 0.35),
      biquad(ctx, 'lowpass', 3400 + drive * 200, 0.6), biquad(ctx, 'lowpass', 6500, 0.7), panner, ch.fx]);
    return input;
  }
  function amp(ctx, ch, drive, pan, vol) {
    var input = ctx.createGain(), shaper = ctx.createWaveShaper();
    shaper.curve = curve(drive); shaper.oversample = '2x';
    var out = gainNode(ctx, (0.34 + (10 - drive) * 0.035) * (drive <= 2 ? 1.7 : 1) * vol);
    chainAll([input, biquad(ctx, 'highpass', drive > 5 ? 130 : 70, 0.7), gainNode(ctx, 0.7 + drive * 0.25), shaper, out, cabinet(ctx, ch, drive, pan)]);
    return input;
  }

  /* Leitura da notação de tools/sounds.py */
  function expand(s, sep) {
    var rx = /\[([^\[\]]*)\](\d+)/;
    while (rx.test(s)) s = s.replace(rx, function (m, a, n) { var o = []; for (var i = 0; i < +n; i++) o.push(a); return o.join(sep); });
    return s;
  }
  function compile(sc) {
    if (sc.c) return sc.c;
    var g = sc.g || 4, B = sc.b || g * 4, prog = sc.pr.split(' ').map(function (x) {
      return x.split(',').map(function (y) { var m = /^(-?\d+)([a-z]?)$/.exec(y); return { r: +m[1], q: m[2] }; });
    });
    var base = prog.length, bars = base, lanes = [], tracks = [];
    (sc.d ? sc.d.split(';') : []).forEach(function (l) {
      l = l.trim(); if (!l) return;
      var p = expand(l.slice(2), '').replace(/[|\s]/g, ''); lanes.push({ i: l[0], p: p });
      bars = Math.max(bars, Math.ceil(p.length / B));
    });
    sc.t.forEach(function (s) {
      var m = /^([a-z]{2})(\*[\d.]+)?(=[01]+)?(~?) (.*)$/.exec(s), pos = 0;
      var tr = { i: m[1], v: m[2] ? +m[2].slice(1) : 1, m: m[3] ? m[3].slice(1) : '1', fix: !!m[4], ev: [] };
      expand(m[5], ' ').split(/\s+/).forEach(function (tk) {
        var r = /^-(?:\/(\d+))?$/.exec(tk), n;
        if (r) { pos += +(r[1] || 1); return; }
        n = /^(-?\d+|[a-f]|C)([a-zA-Z<]*)(?:\/(\d+))?$/.exec(tk);
        if (!n) throw new Error('nota inválida: ' + tk);
        var d = +(n[3] || 1); tr.ev.push({ s: pos, n: n[1], f: n[2], d: d }); pos += d;
      });
      tr.len = pos; tracks.push(tr); bars = Math.max(bars, tr.m.length);
    });
    while (bars % base) bars++;
    var out = []; for (var b = 0; b < bars; b++) out.push([]);
    tracks.forEach(function (tr, ti) {
      for (var o = 0; o < bars * B; o += tr.len) tr.ev.forEach(function (e) {
        var s = o + e.s, bar = Math.floor(s / B); if (bar >= bars || tr.m[bar % tr.m.length] === '0') return;
        var cs = prog[bar % base], c = cs[Math.floor((s % B) / B * cs.length)], q = CHORD[c.q], third = c.q === 'p' ? 7 : q[1], root = tr.fix ? 0 : c.r, iv;
        if (e.n === 'C') {
          var strings = PLUCKED[tr.i];
          iv = c.q === 'p' ? [0, 7, 12] : strings ? (tr.i === 'wa' ? q.slice(1).concat(12) : [0, 7, 12, 12 + third].concat(q.length > 3 ? 12 + q[3] : 19)) : q;
        } else {
          var k = 'abcdef'.indexOf(e.n), base0 = k >= 0 ? [0, third, 7, 12, 12 + third, 19][k] : +e.n, sh = [0];
          e.f.split('').forEach(function (x) { if (SHAPE[x]) sh = SHAPE[x]; });
          iv = sh.map(function (x) { return x + base0; });
        }
        out[bar].push({ t: ti, s: s % B, d: e.d, f: e.f, k: iv.map(function (x) { return x + root; }) });
      });
    });
    return (sc.c = { B: B, g: g, bars: bars, lanes: lanes, tracks: tracks, ev: out, step: 60 / sc.bpm / g });
  }

  function makeChain(ctx, dest, sc, genome, hits) {
    var rv = sc.rv || 0, K = KITS[sc.kit] || KITS.std, len = Math.min(1.9, 0.35 + rv * 2.4);
    var master = gainNode(ctx, 0.5 * (sc.vol || 1)), comp = ctx.createDynamicsCompressor(), limit = ctx.createDynamicsCompressor(), room = gainNode(ctx, 0.1 + rv * 0.5), conv = ctx.createConvolver();
    limit.threshold.value = -3; limit.knee.value = 2; limit.ratio.value = 20; limit.attack.value = 0.002; limit.release.value = 0.08;
    comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.006; comp.release.value = 0.16;
    // Sala: ruído que decai, usado como resposta de impulso. O tamanho muda com o gênero.
    var n = Math.floor(ctx.sampleRate * len), ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    conv.buffer = ir;
    chainAll([comp, master, limit, dest]); chainAll([room, conv, biquad(ctx, 'lowpass', 5000, 0.5), comp]);
    var ch = { master: master, noise: noiseBuf(ctx, 1.2), kit: K, heavy: genome[2], hp: sc.hp, hits: hits, lfo: [], vib: {}, cab: {}, tid: 0, mouth: {}, waves: {}, fx: ctx.createGain(), drums: gainNode(ctx, K.lv || 1), bass: ctx.createGain() };
    ch.fx.connect(comp); ch.fx.connect(room); ch.bass.connect(comp);
    var dr = ch.drums; if (K.lp) { dr = biquad(ctx, 'lowpass', K.lp, 0.6); ch.drums.connect(dr); }
    dr.connect(comp); var ds = gainNode(ctx, K.room); dr.connect(ds); ds.connect(room);
    if (sc.ec) {
      var dl = ctx.createDelay(2), fbk = gainNode(ctx, sc.ec[1]), wet = gainNode(ctx, sc.ec[2]);
      dl.delayTime.value = Math.min(1.9, sc.ec[0] * 60 / sc.bpm / (sc.g || 4));
      ch.fx.connect(dl); dl.connect(fbk); fbk.connect(dl); dl.connect(wet); wet.connect(comp); wet.connect(room);
    }
    if (sc.mod) { // chorus: cópia atrasada que flutua na afinação
      var cd = ctx.createDelay(0.1), lfo = ctx.createOscillator(), dep = gainNode(ctx, 0.0011 * sc.mod), cw = gainNode(ctx, 0.75);
      cd.delayTime.value = 0.014; lfo.frequency.value = sc.mod > 2 ? 1.7 : 0.8;
      lfo.connect(dep); dep.connect(cd.delayTime); ch.fx.connect(cd); cd.connect(cw); cw.connect(comp); lfo.start(); ch.lfo.push(lfo);
    }
    var side = 1;
    ch.tr = compile(sc).tracks.map(function (tr) {
      var i = tr.i, dv = sc.dr || 1, vol = tr.v * Math.pow(10, (LEVEL[i] || 0) / 20);
      if (i === 'gt') return [amp(ctx, ch, dv, -0.62, vol), amp(ctx, ch, dv, 0.62, vol)];
      if (i === 'cl' || i === 'wa' || i === 'tw') {
        side = -side; var a = amp(ctx, ch, Math.min(dv, 2), side * 0.38, vol * (i === 'wa' ? 2.4 : 1.25)), bp = biquad(ctx, 'bandpass', 900, 1.6);
        if (i === 'wa') bp.connect(a);
        return [i === 'wa' ? bp : a];
      }
      if (i === 'ld' || i === 'si') { side = -side; return [amp(ctx, ch, i === 'si' ? 3 : Math.max(5, dv - 1), side * 0.22, vol)]; }
      if (i === 'db') return [amp(ctx, ch, 7, 0, vol * 0.8), chainAll2(ctx, 'lowpass', 260, vol * 1.5, ch.bass)];
      if (i === 'up' || i === 'sl') return [chainAll2(ctx, 'lowpass', i === 'up' ? 1500 : 3800, vol * 1.9, ch.bass)];
      if (i === 'ac' || i === 'bj') { side = -side; return [chainAll2(ctx, 'highpass', i === 'ac' ? 95 : 260, vol * (i === 'ac' ? .75 : .8), ch.fx, side * .3)]; }
      return [gainNodeTo(ctx, vol, i === 'bs' || i === 'sb' ? ch.bass : ch.fx)];
    });
    return ch;
  }
  function gainNodeTo(ctx, v, to) { var g = gainNode(ctx, v); g.connect(to); return g; }
  function chainAll2(ctx, type, f, v, to, pan) {
    var a = biquad(ctx, type, f, 0.7), g = gainNode(ctx, v), p = ctx.createStereoPanner(); p.pan.value = pan || 0;
    chainAll([a, g, p, to]); return a;
  }

  /* Bateria e percussão */
  function noise(ctx, ch, t, type, f, peak, dur, q) {
    var s = ctx.createBufferSource(), fl = biquad(ctx, type, f, q), g = ctx.createGain();
    s.buffer = ch.noise; env(g, t, peak, dur);
    s.connect(fl); fl.connect(g); g.connect(ch.drums);
    s.start(t, Math.random() * 0.2, dur + 0.02);
  }
  function drum(ctx, ch, t, f0, f1, v, dur, type) {
    var o = ctx.createOscillator(), g = ctx.createGain(); if (type) o.type = type;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + Math.min(0.09, dur * .5));
    env(g, t, v, dur); o.connect(g); g.connect(ch.drums); o.start(t); o.stop(t + dur + 0.03);
  }
  var HIT = {
    k: function (c, h, t, v) { var K = h.kit.k; drum(c, h, t, K[0], K[1], v * .95, K[2]); noise(c, h, t, 'highpass', 3000, v * K[3], 0.012); },
    s: function (c, h, t, v) { var S = h.kit.s; drum(c, h, t, 230, 165, v * S[2] * .72, .11, 'triangle'); noise(c, h, t, 'bandpass', S[0], v * .6, S[1], .5); },
    h: function (c, h, t, v) { noise(c, h, t, 'highpass', 8000, v * .12, .04); },
    H: function (c, h, t, v) { noise(c, h, t, 'highpass', 7000, v * .13, .22); },
    r: function (c, h, t, v) { noise(c, h, t, 'bandpass', 6500, v * .13, .28, 1.4); drum(c, h, t, 3150, 3140, v * .018, .16, 'square'); },
    c: function (c, h, t, v) { noise(c, h, t, 'highpass', 4500, v * .17, .95); },
    t: function (c, h, t, v) { drum(c, h, t, 260, 170, v * .75, .24); noise(c, h, t, 'lowpass', 1800, v * .14, .04); },
    m: function (c, h, t, v) { drum(c, h, t, 190, 120, v * .8, .3); noise(c, h, t, 'lowpass', 1500, v * .14, .04); },
    f: function (c, h, t, v) { drum(c, h, t, 130, 78, v * .8, .34); noise(c, h, t, 'lowpass', 1200, v * .14, .04); },
    p: function (c, h, t, v) { [0, .011, .022].forEach(function (x, i) { noise(c, h, t + x, 'bandpass', 1500, v * .42, i === 2 ? .13 : .015, 1.1); }); },
    q: function (c, h, t, v) { noise(c, h, t, 'highpass', 9000, v * .16, .09); drum(c, h, t, 6200, 6100, v * .015, .08, 'square'); },
    v: function (c, h, t, v) { noise(c, h, t, 'bandpass', 5600, v * .13, .05, 1.2); },
    w: function (c, h, t, v) { drum(c, h, t, 545, 540, v * .1, .16, 'square'); drum(c, h, t, 815, 808, v * .08, .13, 'square'); },
    l: function (c, h, t, v) { drum(c, h, t, 2450, 2400, v * .28, .06); },
    g: function (c, h, t, v) { drum(c, h, t, 350, 300, v * .5, .16); noise(c, h, t, 'bandpass', 1700, v * .16, .02, 1); },
    j: function (c, h, t, v) { drum(c, h, t, 225, 190, v * .6, .24); noise(c, h, t, 'bandpass', 1100, v * .13, .02, 1); },
    i: function (c, h, t, v) { drum(c, h, t, 1700, 900, v * .26, .035, 'triangle'); noise(c, h, t, 'bandpass', 2400, v * .3, .02, 1.5); },
    a: function (c, h, t, v) { [410, 1130, 1870].forEach(function (f) { drum(c, h, t, f, f * .99, v * .09, .35, 'square'); }); noise(c, h, t, 'bandpass', 3300, v * .35, .1, 2); },
    y: function (c, h, t, v) { drum(c, h, t, 4950, 4940, v * .09, v > 1 ? .4 : .07); drum(c, h, t, 7400, 7390, v * .05, v > 1 ? .3 : .05); },
    u: function (c, h, t, v) { var o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(28, t + 1.1); env(g, t, v * .8, 1.3); o.connect(g); g.connect(h.drums); o.start(t); o.stop(t + 1.35); },
    z: function (c, h, t, v) {
      var s = c.createBufferSource(), f = biquad(c, 'bandpass', 900, 3), g = c.createGain(); s.buffer = h.noise; env(g, t, v * .5, .1);
      f.frequency.setValueAtTime(700, t); f.frequency.exponentialRampToValueAtTime(3600, t + .05); f.frequency.exponentialRampToValueAtTime(800, t + .1);
      chainAll([s, f, g, h.drums]); s.start(t, 0, .13);
    }
  };

  // Cada peça da bateria é sintetizada uma vez por jogo e guardada; depois só se toca a cópia pronta.
  var drumSets = {}, LONG = { c: 1, u: 1.4 };
  function drumSet(sc, sr) {
    var kit = sc.kit || 'std', set = drumSets[kit + sr] = drumSets[kit + sr] || {};
    var need = compile(sc).lanes.map(function (l) { return l.i; }).concat(sc.d.indexOf('y') >= 0 ? 'Y' : []).filter(function (x, i, a) { return !set[x] && a.indexOf(x) === i; });
    return Promise.all(need.map(function (x) {
      var c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, Math.ceil(sr * (LONG[x] || .5)), sr);
      HIT[x.toLowerCase() === 'y' ? 'y' : x](c, { kit: KITS[kit], noise: noiseBuf(c, 1.2), drums: c.destination }, 0, x === 'Y' ? 1.18 : 1);
      return new Promise(function (ok, no) { c.oncomplete = function (e) { set[x] = e.renderedBuffer; ok(); }; var p = c.startRendering(); if (p && p.catch) p.catch(no); });
    })).then(function () { return set; });
  }
  function hit(ctx, ch, x, t, v) {
    var s = ctx.createBufferSource(), g = gainNode(ctx, v), up = x === 'y' && v > 1; if (up) { x = 'Y'; g.gain.value = 1; }
    s.buffer = ch.hits[x]; s.playbackRate.value = 0.985 + Math.random() * 0.03; // pequena variação humana
    s.connect(g); g.connect(ch.drums); s.start(t); s.onended = function () { g.disconnect(); };
  }
  // O acorde inteiro é somado num som só e guardado: o aparelho toca uma fonte por palhetada, não uma por corda.
  var chords = {};
  function chord(ctx, hz, type, gap, short) {
    var key = ctx.sampleRate + '|' + type + '|' + gap + '|' + short + '|' + hz.map(function (x) { return x.toFixed(1); }).join(',');
    if (chords[key]) return chords[key];
    if (Object.keys(chords).length > 80) chords = {};
    var sr = ctx.sampleRate, len = Math.floor(sr * (short ? 0.14 : PLUCK[type][2])), b = ctx.createBuffer(1, len, sr), out = b.getChannelData(0);
    hz.forEach(function (x, v) {
      var p = pluck(ctx, x, type), d = p.buffer.getChannelData(0), off = Math.floor((gap > 0 ? v : hz.length - 1 - v) * Math.abs(gap) * sr);
      for (var i = off; i < len; i++) { var q = (i - off) * p.rate, k = q | 0; if (k + 1 >= d.length) break; out[i] += d[k] + (d[k + 1] - d[k]) * (q - k); }
    });
    return (chords[key] = b);
  }
  function string(ctx, input, t, buf, d, v, side, fl) {
    var s = ctx.createBufferSource(), g = ctx.createGain(), at = t + side * 0.007, r = side ? 1.0025 : 0.9985;
    s.buffer = buf;
    if (fl.indexOf('l') >= 0) { s.playbackRate.setValueAtTime(r * 0.891, at); s.playbackRate.linearRampToValueAtTime(r, at + Math.min(d * .5, .13)); } else s.playbackRate.value = r;
    if (fl.indexOf('<') >= 0) { g.gain.setValueAtTime(0.0001, at); g.gain.linearRampToValueAtTime(v, at + d * .8); } else g.gain.setValueAtTime(v, at);
    g.gain.setValueAtTime(v, at + d); g.gain.linearRampToValueAtTime(0.0001, at + d + 0.03);
    s.connect(g); g.connect(input); s.start(at); s.stop(at + d + 0.05);
    s.onended = function () { g.disconnect(); };
  }
  function tone(ctx, ch, out, id, t, freq, d, v, fl) {
    var S = TONE[id], g = ctx.createGain(), end = t + d, r = S.r || .05, peak = S.v * v, a = fl.indexOf('<') >= 0 ? d * .85 : Math.min(S.a, d * .6), node = g, vg;
    if (S.vb) { vg = ch.vib[id]; if (!vg) { vg = ch.vib[id] = gainNode(ctx, S.vb[1]); var l = ctx.createOscillator(); l.frequency.value = S.vb[0]; l.connect(vg); l.start(); ch.lfo.push(l); } }
    if (Array.isArray(S.h) && !ch.waves[id]) { var im = new Float32Array(S.h.length + 1); S.h.forEach(function (x, i) { im[i + 1] = x; }); ch.waves[id] = ctx.createPeriodicWave(new Float32Array(im.length), im); }
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a);
    if (S.dc) g.gain.setTargetAtTime(0.0001, t + a, S.dc / 3);
    if (S.dc) { if (g.gain.cancelAndHoldAtTime) g.gain.cancelAndHoldAtTime(end); } else g.gain.setValueAtTime(peak, end);
    g.gain.setTargetAtTime(0.0001, end, r / 3);
    S.n.forEach(function (cents) {
      var o = ctx.createOscillator();
      if (ch.waves[id]) o.setPeriodicWave(ch.waves[id]); else o.type = S.h;
      o.frequency.value = freq; o.detune.value = cents;
      if (S.gl || fl.indexOf('l') >= 0) { o.frequency.setValueAtTime(freq * Math.pow(2, (S.gl || -2) / 12), t); o.frequency.exponentialRampToValueAtTime(freq, t + Math.min(d * .5, .16)); }
      o.detune.automationRate = 'k-rate'; if (vg) { vg.connect(o.detune); o.onended = function () { vg.disconnect(o.detune); }; }
      o.connect(g); o.start(t); o.stop(end + r * 2 + .05);
    });
    if (S.lp) { var f = biquad(ctx, 'lowpass', S.lp[0], S.q || .7); if (f.frequency.automationRate) f.frequency.automationRate = 'k-rate'; f.frequency.setValueAtTime(S.lp[0], t); f.frequency.exponentialRampToValueAtTime(S.lp[1], t + S.lp[2]); g.connect(f); node = f; }
    if (S.fm) { // formantes: a "boca" do coro, da voz e do sax, uma por faixa
      var mk = id + (out.tid = out.tid || ++ch.tid), m = ch.mouth[mk];
      if (!m) { m = ch.mouth[mk] = ctx.createGain(); S.fm.forEach(function (x) { var b = biquad(ctx, 'bandpass', x, 3.2); m.connect(b); b.connect(out); }); }
      g.connect(m);
    } else node.connect(out);
  }
  function hiss(ctx, ch, out, t, d, v, fl) { // chiado, varredura e máquina
    var s = ctx.createBufferSource(), f = biquad(ctx, 'bandpass', 900, 1.4), g = ctx.createGain(), up = fl.indexOf('<') >= 0;
    s.buffer = ch.noise; s.loop = true; f.frequency.setValueAtTime(up ? 400 : 3800, t); f.frequency.exponentialRampToValueAtTime(up ? 5200 : 500, t + d);
    g.gain.setValueAtTime(up ? .0001 : v * .4, t); g.gain.linearRampToValueAtTime(up ? v * .4 : .0001, t + d);
    chainAll([s, f, g, out]); s.start(t); s.stop(t + d + .02);
  }
  function scheduleBar(ctx, ch, t0, sc, n) {
    var P = compile(sc), step = P.step, sw = (sc.sw || 0) * step, b = n % P.bars;
    function at(i) { return t0 + i * step + (i % 2 ? sw : 0); }
    P.lanes.forEach(function (l) {
      for (var i = 0; i < P.B; i++) {
        var c = l.p[(b * P.B + i) % l.p.length]; if (c === '.' || !c) continue;
        hit(ctx, ch, l.i, at(i), (c === 'X' ? 1.18 : c === 'o' ? 0.4 : 0.92) * (0.95 + Math.random() * 0.1));
      }
    });
    P.ev[b].forEach(function (e) {
      var tr = P.tracks[e.t], id = tr.i, ins = ch.tr[e.t], t = at(e.s), d = Math.max(step * e.d * 0.95, 0.045), f = e.f, choke = f.indexOf('k') >= 0;
      if (id === 'ns') return hiss(ctx, ch, ins[0], t, d, 1, f);
      var hz = e.k.map(function (k) { return 440 * Math.pow(2, (sc.key + OCT[id] + k - 69) / 12); });
      if (!PLUCKED[id]) return hz.forEach(function (x) { tone(ctx, ch, ins[0], id, t, x, d, 1 / Math.sqrt(hz.length), f); });
      var type = f.indexOf('x') >= 0 || choke ? 'mute' : id === 'bj' ? 'short' : id === 'up' ? 'soft' : 'open';
      if (id === 'tw') hz = hz.concat(hz.map(function (x) { return x * 2.003; })); // doze cordas: pares em oitava
      if (id === 'si') hz.push(440 * Math.pow(2, (sc.key - 69) / 12)); // bordão da cítara
      var picks = f.indexOf('t') >= 0 ? Math.max(1, Math.round(d / 0.075)) : 1, pd = d / picks, down = e.s % 4 !== 2 ? 1 : -1;
      if (choke) d = pd = 0.04;
      var buf = chord(ctx, hz, type, down * (id === 'ac' ? 0.009 : 0.004), pd < 0.09);
      var vol = (id === 'gt' || id === 'ld' || id === 'db' ? 1 : 1 / Math.sqrt(hz.length)) * (choke ? .6 : 1);
      for (var p = 0; p < picks; p++) ins.forEach(function (input, side) { string(ctx, input, t + p * pd, buf, pd, vol, side, f); });
      if (id === 'wa') { ins[0].frequency.setValueAtTime(480, t); ins[0].frequency.exponentialRampToValueAtTime(2300, t + 0.13); } // pedal de wah
      if (id === 'sl' && e.k[0] >= 10) noise(ctx, ch, t, 'highpass', 3500, .16, .02); // estalo do slap
      if (id === 'up') noise(ctx, ch, t, 'bandpass', 1300, .05, .02, 1);
    });
    return P.B * step;
  }
  var player = { ctx: null, timer: null, btn: null, ch: null, n: 0 };
  function stop() {
    clearTimeout(player.timer); player.n++;
    if (player.ch) {
      var c = player.ch; c.master.gain.setTargetAtTime(0, player.ctx.currentTime, 0.02);
      setTimeout(function () { c.master.disconnect(); c.lfo.forEach(function (o) { o.stop(); }); }, 200); player.ch = null;
    }
    if (player.btn) { player.btn.setAttribute('aria-pressed', 'false'); player.btn.textContent = player.btn.dataset.label; player.btn = null; }
  }
  function play(id, btn) {
    var same = btn && player.btn === btn; stop(); if (same) return;
    var C = window.AudioContext || window.webkitAudioContext, sc = SOUNDS[id]; if (!C || !sc) return;
    if (!player.ctx) { try { player.ctx = new C({ sampleRate: 32000, latencyHint: 'playback' }); } catch (e) { player.ctx = new C(); } } // leve o bastante para celulares simples
    player.ctx.resume();
    if (btn) { btn.dataset.label = btn.dataset.label || btn.textContent; btn.setAttribute('aria-pressed', 'true'); btn.textContent = '■ ' + T.stop; player.btn = btn; }
    var turn = player.n;
    drumSet(sc, player.ctx.sampleRate).then(function (hits) { if (player.n === turn) perform(sc, byId[id].genome, hits); }, stop);
  }
  function perform(sc, genome, hits) {
    var ctx = player.ctx, ch = player.ch = makeChain(ctx, ctx.destination, sc, genome, hits), P = compile(sc);
    // Toca frases inteiras até passar de 16 segundos.
    var t = ctx.currentTime + 0.08, n = 0, total = P.bars * Math.max(1, Math.ceil(16 / (P.bars * P.B * P.step)));
    (function loop() {
      if (player.ch !== ch) return;
      t += scheduleBar(ctx, ch, t, sc, n);
      if (++n >= total) { player.timer = setTimeout(stop, (t - ctx.currentTime + 0.9) * 1000); return; }
      player.timer = setTimeout(loop, Math.max(0, (t - ctx.currentTime - 1.1) * 1000));
    })();
  }
  R.renderTest = function (id, secs, only) { // usado para conferir nível, picos e diferenças entre os esboços
    var sc = only || SOUNDS[id], P = compile(sc), sr = R.testRate || 32000, dur = Math.min(secs || 60, P.bars * P.B * P.step), c = new window.OfflineAudioContext(2, Math.ceil(sr * dur), sr);
    return drumSet(sc, sr).then(function (hits) {
    var ch = makeChain(c, c.destination, sc, byId[id].genome, hits), t = 0, n = 0;
    (function next() { // compasso a compasso, como no toque ao vivo
      t += scheduleBar(c, ch, t, sc, n++);
      if (t < dur - 0.4) c.suspend(Math.max(0, t - 0.35)).then(function () { next(); c.resume(); });
      else if (t < dur) scheduleBar(c, ch, t, sc, n);
    })();
    return c.startRendering();
    }).then(function (b) {
      var l = b.getChannelData(0), r = b.getChannelData(1), sum = 0, peak = 0, zc = 0, W = Math.floor(sr / 20), e = [], w = 0;
      for (var i = 0; i < l.length; i++) {
        var m = (l[i] + r[i]) / 2; sum += m * m; w += m * m; peak = Math.max(peak, Math.abs(l[i]), Math.abs(r[i]));
        if (i && (l[i] > 0) !== (l[i - 1] > 0)) zc++;
        if (i % W === W - 1) { e.push(Math.sqrt(w / W)); w = 0; }
      }
      return { rms: Math.sqrt(sum / l.length), peak: peak, zc: zc / dur, env: e, secs: dur, bars: P.bars };
    });
  };
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-play]'); if (!b) return;
    if (byId[b.dataset.play]) play(b.dataset.play, b);
  });

  /* ---------- Radar ---------- */
  function radarPts(v, r, cx) { return v.map(function (x, i) { var a = -Math.PI / 2 + i * Math.PI / 4, q = r * x / 10; return (cx + q * Math.cos(a)).toFixed(1) + ',' + (cx + q * Math.sin(a)).toFixed(1); }).join(' '); }
  function radarSvg(series) {
    var cx = 160, r = 104, s = '<svg viewBox="-50 0 420 320" id="radarAB" role="img" aria-label="' + esc(T.genome) + '">';
    [2.5, 5, 7.5, 10].forEach(function (l) { s += '<polygon points="' + radarPts([l,l,l,l,l,l,l,l], r, cx) + '" fill="none" stroke="#17161a" opacity=".16"/>'; });
    T.traits.forEach(function (name, i) {
      var a = -Math.PI / 2 + i * Math.PI / 4, x = cx + (r + 10) * Math.cos(a), y = cx + (r + 10) * Math.sin(a), c = Math.cos(a);
      s += '<text x="' + x.toFixed(1) + '" y="' + (y + 4).toFixed(1) + '" font-size="10.5" fill="#47454b" text-anchor="' + (c > .3 ? 'start' : c < -.3 ? 'end' : 'middle') + '">' + esc(name) + '</text>';
    });
    series.forEach(function (x) { s += '<polygon points="' + radarPts(x.v, r, cx) + '" fill="' + x.c + '" fill-opacity=".22" stroke="' + x.c + '" stroke-width="2"/>'; });
    return s + '</svg>';
  }

  /* ---------- Árvore radial ---------- */
  function initTree() {
    var svg = $('#tree'); if (!svg) return;
    var NS = 'http://www.w3.org/2000/svg', VB = 600;
    function rad(y) {
      if (y <= 1950) return 80 + (Math.max(y, 1900) - 1900) * 1.5;
      return 154 + Math.pow(Math.min(y, 2026) - 1950, 0.88) * 8.3;
    }
    var order = R.clades.map(function (c) { return c.id; });
    var list = R.genres.slice().sort(function (a, b) { return order.indexOf(a.clade) - order.indexOf(b.clade) || a.year - b.year; });
    var roots = list.filter(function (g) { return g.clade === 'raizes'; }), rest = list.filter(function (g) { return g.clade !== 'raizes'; });
    var gap = 0.05, unit = (Math.PI * 2 - gap * (order.length - 1)) / rest.length, ang = -Math.PI / 2, last = null;
    function place(g) { g.r = rad(g.year); g.x = g.r * Math.cos(g.a); g.y = g.r * Math.sin(g.a); }
    rest.forEach(function (g) {
      if (last && last !== g.clade) ang += gap;
      last = g.clade; ang += unit; g.a = ang; place(g);
    });
    roots.forEach(function (g, i) { g.a = -Math.PI / 2 + 0.5 + i * Math.PI * 2 / roots.length; place(g); });
    function el(n, at, p) { var e = document.createElementNS(NS, n); for (var k in at) e.setAttribute(k, at[k]); if (p) p.appendChild(e); return e; }
    var world = el('g', {}, svg), rings = el('g', {}, world), edges = el('g', {}, world), nodes = el('g', {}, world);
    [1950, 1960, 1970, 1980, 1990, 2000, 2010, 2020].forEach(function (y) {
      el('circle', { 'class': 'ring', r: rad(y) }, rings);
      el('text', { 'class': 'ring-t', x: 0, y: -rad(y) + 4 }, rings).textContent = y;
    });
    var now = el('circle', { 'class': 'ring-now', r: rad(2026) }, rings);
    var yearT = el('text', { 'class': 'center-y', x: 0, y: 0 }, world);
    var edgeEls = [], nodeEls = {};
    function color(g) { return R.cladeColor[g.clade]; }
    R.genres.forEach(function (g) {
      g.parents.forEach(function (pid, i) {
        var p = byId[pid], mid = (p.r + g.r) / 2;
        var d = 'M' + p.x.toFixed(1) + ' ' + p.y.toFixed(1) + 'C' + (mid * Math.cos(p.a)).toFixed(1) + ' ' + (mid * Math.sin(p.a)).toFixed(1) + ' ' + (mid * Math.cos(g.a)).toFixed(1) + ' ' + (mid * Math.sin(g.a)).toFixed(1) + ' ' + g.x.toFixed(1) + ' ' + g.y.toFixed(1);
        var e = el('path', { 'class': 'edge' + (i ? ' second' : ''), d: d, stroke: color(g) }, edges);
        edgeEls.push({ el: e, from: pid, to: g.id });
      });
      var hub = g.children.length >= 3 || g.clade === 'raizes';
      var node = el('g', { 'class': 'node' + (hub ? ' hub' : '') + (g.children.length >= 4 || g.clade === 'raizes' ? ' major' : ''), tabindex: 0, role: 'button', 'aria-label': g.name + ', ' + g.year, transform: 'translate(' + g.x.toFixed(1) + ' ' + g.y.toFixed(1) + ')' }, nodes);
      el('circle', { 'class': 'hit', r: 12 }, node);
      el('circle', { 'class': 'dot', r: Math.min(5 + g.children.length * 0.8, 11), fill: color(g) }, node);
      var deg = g.a * 180 / Math.PI, flip = Math.cos(g.a) < 0, off = Math.min(5 + g.children.length * 0.8, 11) + 5;
      var t = el('text', { dy: '.34em', x: flip ? -off : off, 'text-anchor': flip ? 'end' : 'start', transform: 'rotate(' + (flip ? deg + 180 : deg).toFixed(1) + ')' }, node);
      t.textContent = g.short;
      nodeEls[g.id] = node;
      node.addEventListener('pointerenter', function () { if (!selected) light(g.id); });
      node.addEventListener('pointerleave', function () { if (!selected) light(null); });
      node.addEventListener('focus', function () { if (!selected) light(g.id); });
      node.addEventListener('blur', function () { if (!selected) light(null); });
      node.addEventListener('click', function () { if (!moved) select(g.id); });
      node.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(g.id); } });
    });
    function lineage(id) {
      var up = {}, down = {};
      (function u(i) { byId[i].parents.forEach(function (p) { if (!up[p]) { up[p] = 1; u(p); } }); })(id);
      (function d(i) { byId[i].children.forEach(function (c) { if (!down[c]) { down[c] = 1; d(c); } }); })(id);
      return { up: up, down: down };
    }
    function light(id) {
      svg.classList.toggle('focus', !!id);
      $$('.lit', svg).forEach(function (e) { e.classList.remove('lit'); });
      $$('.me', svg).forEach(function (e) { e.classList.remove('me'); });
      if (!id) return;
      var L = lineage(id);
      nodeEls[id].classList.add('lit', 'me');
      [L.up, L.down].forEach(function (s) { Object.keys(s).forEach(function (k) { nodeEls[k].classList.add('lit'); }); });
      edgeEls.forEach(function (e) {
        var upE = (L.up[e.from] && (L.up[e.to] || e.to === id)), downE = (L.down[e.to] && (L.down[e.from] || e.from === id));
        if (upE || downE) e.el.classList.add('lit');
      });
    }
    function lightClade(c) {
      svg.classList.toggle('focus', !!c);
      $$('.lit', svg).forEach(function (e) { e.classList.remove('lit'); });
      if (!c) return;
      R.genres.forEach(function (g) { if (g.clade === c) nodeEls[g.id].classList.add('lit'); });
      edgeEls.forEach(function (e) { if (byId[e.to].clade === c) e.el.classList.add('lit'); });
    }
    /* Relógio */
    var range = $('#year'), playBtn = $('#playClock'), timer = null;
    function setYear(y) {
      range.value = y; yearT.textContent = y; now.setAttribute('r', rad(y));
      R.genres.forEach(function (g) { nodeEls[g.id].classList.toggle('off', g.year > y); });
      edgeEls.forEach(function (e) { e.el.classList.toggle('off', byId[e.to].year > y); });
      var c = R.genres.filter(function (g) { return g.year <= y; }).length;
      $('#yearCount').textContent = c + ' ' + (c === 1 ? T.species1 : T.species);
    }
    function stopClock() { if (timer) { cancelAnimationFrame(timer); timer = null; } playBtn.textContent = '▶ ' + T.evolve; }
    function startClock() {
      stopClock();
      var from = +range.value >= 2026 ? 1900 : +range.value, start = performance.now(), span = (2026 - from) * 62;
      playBtn.textContent = '■ ' + T.pause;
      (function tick(t) {
        var p = Math.min((t - start) / span, 1), y = Math.round(from + (2026 - from) * p);
        setYear(y);
        timer = p < 1 ? requestAnimationFrame(tick) : null;
        if (p >= 1) stopClock();
      })(start);
    }
    range.addEventListener('input', function () { stopClock(); setYear(+range.value); });
    playBtn.addEventListener('click', function () { timer ? stopClock() : startClock(); });
    /* Painel */
    var panel = $('#panel'), selected = null;
    function select(id) {
      selected = id; light(id); stopClock();
      var g = byId[id];
      if (+range.value < g.year) setYear(2026);
      panel.innerHTML = '<button class="x" aria-label="' + T.close + '">×</button><div class="mono">' + g.year + ' · ' + esc(g.place) + '</div><h2>' + esc(g.name) + '</h2><div class="kind-tag">' + esc(g.kindLine) + '</div>' +
        '<p>' + esc(g.blurb) + '</p><h3>' + T.parents + '</h3>' + chips(g.parents) + '<h3>' + T.children + '</h3>' + chips(g.children) +
        '<h3>' + T.greats + '</h3><p>' + g.artists.slice(0, 6).map(esc).join(', ') + '</p>' +
        '<div class="panel-acts"><a class="btn" href="' + url(id) + '">' + T.open + ' →</a><button class="btn ghost" data-play="' + id + '">▶ ' + T.listen + '</button></div>';
      panel.classList.add('open'); apply();
      $('.x', panel).addEventListener('click', closePanel);
      if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id);
    }
    function closePanel() {
      selected = null; light(null); panel.classList.remove('open'); apply(); stop();
      history.replaceState(null, '', location.pathname);
    }
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && selected) closePanel(); });
    /* Zoom e arraste */
    var view = { x: 0, y: 0, k: 1 }, pts = {}, moved = false, last0 = null, dist0 = 0;
    function fit() {
      var b = svg.getBoundingClientRect(), small = b.width < 720;
      var w = b.width, h = b.height, s = Math.min(w, h) / (VB * (small ? 2.5 : 2));
            return { w: w, h: h, s: s };
    }
    function centerShift(w) { return w < 1000 ? 0 : panel.classList.contains('open') ? -170 : 70; }
    function apply() {
      var f = fit(), s = f.s * view.k;
      svg.setAttribute('viewBox', '0 0 ' + f.w + ' ' + f.h);
      svg.style.setProperty('--lab', (Math.max(11, Math.min(14, 11 + (s - .5) * 6)) / s).toFixed(2) + 'px');
      svg.classList.toggle('sparse', s < .42);
      svg.style.setProperty('--sw', (1 / s).toFixed(3));
      var cx = f.w / 2 + centerShift(f.w) + view.x, cy = f.h / 2 + view.y;
      world.setAttribute('transform', 'translate(' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ') scale(' + s.toFixed(4) + ')');
    }
    function zoomBy(z, px, py) {
      var f = fit(), k2 = Math.max(0.7, Math.min(7, view.k * z)), r = k2 / view.k;
      var cx = f.w / 2 + centerShift(f.w);
      px = px === undefined ? cx : px; py = py === undefined ? f.h / 2 : py;
      view.x = (view.x + cx - px) * r + px - cx; view.y = (view.y + f.h / 2 - py) * r + py - f.h / 2;
      view.k = k2; apply();
    }
    svg.addEventListener('wheel', function (e) { e.preventDefault(); var b = svg.getBoundingClientRect(); zoomBy(e.deltaY < 0 ? 1.15 : 0.87, e.clientX - b.left, e.clientY - b.top); }, { passive: false });
    svg.addEventListener('pointerdown', function (e) { pts[e.pointerId] = [e.clientX, e.clientY]; moved = false; dist0 = 0; });
    window.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      var ids = Object.keys(pts), p = pts[e.pointerId], dx = e.clientX - p[0], dy = e.clientY - p[1];
      if (Math.abs(dx) + Math.abs(dy) > 3) { moved = true; svg.classList.add('drag'); }
      pts[e.pointerId] = [e.clientX, e.clientY];
      if (ids.length === 1) { if (moved) { view.x += dx; view.y += dy; apply(); } }
      else if (ids.length === 2) {
        var a = pts[ids[0]], c = pts[ids[1]], d = Math.hypot(a[0] - c[0], a[1] - c[1]), b = svg.getBoundingClientRect();
        if (dist0) zoomBy(d / dist0, (a[0] + c[0]) / 2 - b.left, (a[1] + c[1]) / 2 - b.top);
        dist0 = d;
      }
    });
    function up(e) { delete pts[e.pointerId]; dist0 = 0; svg.classList.remove('drag'); }
    window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    svg.addEventListener('click', function (e) { if (!moved && !e.target.closest('.node') && selected) closePanel(); });
    window.addEventListener('resize', apply);
    $('#zin').addEventListener('click', function () { zoomBy(1.35); });
    $('#zout').addEventListener('click', function () { zoomBy(0.74); });
    $('#zfit').addEventListener('click', function () { view = { x: 0, y: 0, k: 1 }; apply(); });
    /* Legenda e busca */
    var pressed = null;
    $$('.legend button').forEach(function (b) {
      var c = b.dataset.clade;
      b.addEventListener('pointerenter', function () { if (!selected && !pressed) lightClade(c); });
      b.addEventListener('pointerleave', function () { if (!selected && !pressed) lightClade(null); });
      b.addEventListener('click', function () {
        pressed = pressed === c ? null : c;
        $$('.legend button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.clade === pressed); });
        if (selected) closePanel();
        lightClade(pressed);
      });
    });
    var q = $('#find');
    q.addEventListener('change', function () {
      var v = q.value.trim().toLowerCase(), g = R.genres.filter(function (x) { return x.name.toLowerCase() === v; })[0] || R.genres.filter(function (x) { return x.name.toLowerCase().indexOf(v) >= 0; })[0];
      if (v && g) { setYear(2026); select(g.id); q.value = ''; q.blur(); }
    });
    apply();
    var h = location.hash.slice(1), reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (byId[h]) { setYear(2026); select(h); }
    else if (reduce) setYear(2026);
    else { setYear(1900); startClock(); }
  }

  /* ---------- Índice de gêneros ---------- */
  function initIndex() {
    var box = $('#cards'); if (!box) return;
    var q = $('#q'), sort = $('#sort'), kindSel = $('#kind'), clade = 'all', cards = $$('.card', box);
    function run() {
      var v = q.value.trim().toLowerCase();
      cards.forEach(function (c) { c.hidden = !((clade === 'all' || c.dataset.clade === clade) && (kindSel.value === 'all' || c.dataset.kind === kindSel.value) && c.dataset.search.indexOf(v) >= 0); });
      var key = sort.value;
      cards.slice().sort(function (a, b) {
        if (key === 'name') return a.dataset.name.localeCompare(b.dataset.name);
        if (key === 'kids') return b.dataset.kids - a.dataset.kids || a.dataset.year - b.dataset.year;
        return a.dataset.year - b.dataset.year;
      }).forEach(function (c) { box.appendChild(c); });
      $('#qcount').textContent = cards.filter(function (c) { return !c.hidden; }).length;
    }
    q.addEventListener('input', run); sort.addEventListener('change', run); kindSel.addEventListener('change', run);
    $$('#cladeTabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        clade = b.dataset.clade;
        $$('#cladeTabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        run();
      });
    });
    run();
  }

  /* ---------- Canções ---------- */
  function initSongs() {
    var root = $('#decades'); if (!root) return;
    var q = $('#songq'), dec = 'all', items = $$('.songs li', root), secs = $$('.decade', root);
    function run() {
      var v = q.value.trim().toLowerCase(), n = 0;
      secs.forEach(function (s) {
        var show = dec === 'all' || s.dataset.dec === dec, any = 0;
        $$('.songs li', s).forEach(function (li) { var ok = show && li.dataset.s.indexOf(v) >= 0; li.hidden = !ok; if (ok) any++; });
        s.hidden = !any; n += any;
      });
      $('#songcount').textContent = n;
    }
    q.addEventListener('input', run);
    $$('#decTabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        dec = b.dataset.dec;
        $$('#decTabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        run();
      });
    });
    $('#jukebox').addEventListener('click', function () {
      var vis = items.filter(function (li) { return !li.hidden; }); if (!vis.length) return;
      $$('.pick', root).forEach(function (e) { e.classList.remove('pick'); });
      var li = vis[Math.floor(Math.random() * vis.length)];
      li.classList.add('pick'); li.scrollIntoView({ block: 'center' }); $('a', li).focus({ preventScroll: true });
    });
    run();
  }

  /* ---------- Bandas ---------- */
  function initBands() {
    var body = $('#bandsBody'); if (!body) return;
    var rows = $$('tr', body), tier = 'all', q = $('#bandq');
    function run() {
      var v = q.value.trim().toLowerCase(), n = 0;
      rows.forEach(function (r) { var ok = (tier === 'all' || r.dataset.tier === tier) && r.dataset.name.indexOf(v) >= 0; r.hidden = !ok; if (ok) n++; });
      $('#bandcount').textContent = n;
    }
    q.addEventListener('input', run);
    $$('#tierTabs button').forEach(function (b) {
      b.addEventListener('click', function () {
        tier = b.dataset.tier;
        $$('#tierTabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        run();
      });
    });
    $$('.bands th button').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.k, th = b.parentNode;
        $$('.bands th').forEach(function (x) { x.removeAttribute('aria-sort'); }); th.setAttribute('aria-sort', 'ascending');
        rows.slice().sort(function (x, y) {
          if (k === 'name') return x.dataset.name.localeCompare(y.dataset.name);
          return (+x.dataset[k] || 9999) - (+y.dataset[k] || 9999);
        }).forEach(function (r) { body.appendChild(r); });
      });
    });
  }

  /* ---------- Laboratório ---------- */
  function initLab() {
    var A = $('#gA'); if (!A) return;
    var B = $('#gB');
    function path(a, b) {
      var prev = {}, q = [a]; prev[a] = a;
      while (q.length) {
        var c = q.shift(); if (c === b) break;
        byId[c].parents.concat(byId[c].children).forEach(function (n) { if (!(n in prev)) { prev[n] = c; q.push(n); } });
      }
      var r = [b]; while (r[0] !== a) r.unshift(prev[r[0]]);
      return r;
    }
    function ancestors(id) { var s = {}; (function u(i) { byId[i].parents.forEach(function (p) { if (!s[p]) { s[p] = 1; u(p); } }); })(id); return s; }
    function sim(x, y) { var d = 0; for (var i = 0; i < 8; i++) d += Math.pow(x[i] - y[i], 2); return Math.round(100 * (1 - Math.sqrt(d) / Math.sqrt(800))); }
    function compare() {
      var a = byId[A.value], b = byId[B.value], p = path(a.id, b.id);
      var ua = ancestors(a.id), ub = ancestors(b.id); ua[a.id] = 1; ub[b.id] = 1;
      var common = Object.keys(ua).filter(function (k) { return ub[k]; }).sort(function (x, y) { return byId[y].year - byId[x].year; });
      var norm = function (s) { return s.toLowerCase().replace(/^the /, ''); };
      var bn = {}; b.artists.forEach(function (n) { bn[norm(n)] = 1; });
      var shared = a.id === b.id ? [] : a.artists.filter(function (n) { return bn[norm(n)]; });
      var ca = R.cladeColor[a.clade], cb = b.clade === a.clade ? '#17161a' : R.cladeColor[b.clade];
      $('#radarBox').innerHTML = radarSvg([{ v: a.genome, c: ca }, { v: b.genome, c: cb }]) + '<div class="legend-inline"><span><i class="swatch" style="background:' + ca + '"></i>' + esc(a.name) + '</span><span><i class="swatch" style="background:' + cb + '"></i>' + esc(b.name) + '</span></div>';
      $('#kin').innerHTML = '<div class="stats"><div><div class="big">' + (p.length - 1) + '</div><div class="mono">' + T.steps + '</div></div><div><div class="big">' + sim(a.genome, b.genome) + '%</div><div class="mono">' + T.simil + '</div></div></div>' +
        '<h3>' + T.route + '</h3><div class="route chips">' + p.map(chip).join('<span aria-hidden="true">→</span>') + '</div>' +
        '<h3 style="margin-top:18px">' + T.mrca + '</h3>' + (common.length ? chips(common.slice(0, 3)) : '<p class="none">' + T.noMrca + '</p>') +
        '<h3 style="margin-top:18px">' + T.shared + '</h3>' + (shared.length ? '<p>' + shared.slice(0, 16).map(esc).join(', ') + '</p>' : '<p class="none">' + T.noShared + '</p>') +
        '<div class="panel-acts"><button class="btn" data-play="' + a.id + '">▶ ' + esc(a.name) + '</button><button class="btn" data-play="' + b.id + '">▶ ' + esc(b.name) + '</button></div>';
    }
    [A, B].forEach(function (s) { s.addEventListener('change', function () { stop(); compare(); }); });
    $('#swap').addEventListener('click', function () { var t = A.value; A.value = B.value; B.value = t; compare(); });
    $('#rand').addEventListener('click', function () {
      var pick = function () { return R.genres[Math.floor(Math.random() * R.genres.length)].id; };
      A.value = pick(); do { B.value = pick(); } while (B.value === A.value);
      stop(); compare();
    });
    compare();
    /* Monte seu som */
    var sliders = $$('#sliders input');
    function match() {
      var v = sliders.map(function (s) { return +s.value; });
      sliders.forEach(function (s) { s.nextElementSibling.textContent = s.value; });
      var ranked = R.genres.map(function (g) { return { g: g, s: sim(v, g.genome) }; }).sort(function (x, y) { return y.s - x.s; });
      var top = ranked[0].g;
      $('#matchOut').innerHTML = '<div class="mono">' + T.nearest + '</div><h3 style="font-size:2.1rem;margin:4px 0 8px"><a href="' + url(top.id) + '">' + esc(top.name) + '</a></h3><p>' + ranked[0].s + '% · ' + esc(top.artists.slice(0, 4).join(', ')) + '</p>' +
        '<div class="mono" style="margin-bottom:6px">' + T.then + '</div><div class="chips">' + ranked.slice(1, 5).map(function (r) { return chip(r.g.id); }).join('') + '</div>' +
        '<div class="panel-acts"><button class="btn pri" data-play="' + top.id + '">▶ ' + T.listen + '</button></div>';
    }
    sliders.forEach(function (s) { s.addEventListener('input', function () { stop(); match(); }); });
    match();
  }

  /* ---------- Anúncio: aparece uma vez, no primeiro acesso ---------- */
  /* ---------- Menu no celular ---------- */
  function initMenu() {
    var btn = $('#menuBtn'), nav = $('#siteNav'); if (!btn) return;
    function set(open) { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); set(!nav.classList.contains('open')); });
    document.addEventListener('click', function (e) { if (!nav.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { set(false); } });
  }

  try { localStorage.removeItem('tr-promo-v2'); } catch (e) {} // marca do antigo anúncio, já retirado
  initMenu(); initTree(); initIndex(); initSongs(); initBands(); initLab();
})();
