// Mesin soal Tes Potensi dan soal numerik. verbal.js dan figural.js menambah bagiannya lewat SOAL.tambah.
// Penulisan teks: {3/4} = pecahan, x^2 = pangkat. Halaman yang mengubahnya jadi tampilan.
const SOAL = (() => {
  const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const pick = a => a[ri(0, a.length - 1)];
  const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = ri(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const rnd6 = x => Math.round(x * 1e6) / 1e6;
  const sampai = f => { for (;;) { const r = f(); if (r) return r; } };
  // Ambil dari tumpukan acak: semua isi keluar dulu sebelum ada yang terulang.
  const tumpuk = {}, dek = (k, a) => { if (!tumpuk[k]?.length) tumpuk[k] = shuf([...a.keys()]); return a[tumpuk[k].pop()]; };

  // Format angka Indonesia: 1.250,5
  const num = n => {
    const [b, d] = String(Math.abs(rnd6(n))).split('.');
    return (n < 0 ? '−' : '') + b.replace(/\B(?=(\d{3})+$)/g, '.') + (d ? ',' + d : '');
  };
  const rp = n => 'Rp' + num(n);
  const pct = n => num(n) + '%';
  const sat = u => n => num(n) + ' ' + u;
  const fr = (n, d) => { const g = gcd(n, d); n /= g; d /= g; return d === 1 ? num(n) : `{${n}/${d}}`; };
  const jam = m => String(Math.floor(m / 60) % 24).padStart(2, '0') + '.' + String(m % 60).padStart(2, '0');
  const plus = n => n === 0 ? '' : n < 0 ? ' − ' + num(-n) : ' + ' + num(n);
  const kof = (n, v) => (n === 1 ? '' : n === -1 ? '−' : num(n)) + v;

  // Pilihan jawaban: angka
  const opsi = (ans, w, f = num, step) => {
    ans = rnd6(ans);
    const out = [f(ans)], bulat = Number.isInteger(ans), A = Math.abs(ans);
    step = step || (!bulat ? 0.5 : A < 30 ? 1 : A < 100 ? 2 : 10 ** (Math.floor(Math.log10(A)) - 1) * pick([1, 2]));
    const add = v => {
      v = rnd6(v);
      if (!Number.isFinite(v) || (ans > 0 && v <= 0) || (bulat && !Number.isInteger(v))) return;
      const s = f(v);
      if (out.length < 5 && !out.includes(s)) out.push(s);
    };
    shuf(w).slice(0, 4).forEach(add);
    for (let k = 1; out.length < 5; k++) add(ans + (Math.random() < 0.5 ? -k : k) * step);
    return out;
  };
  // Pilihan jawaban: pecahan [pembilang, penyebut]
  const opsiFr = (n, d, w) => {
    const out = [fr(n, d)];
    const add = ([a, b]) => { if (a > 0 && b > 0) { const s = fr(a, b); if (out.length < 5 && !out.includes(s)) out.push(s); } };
    shuf(w).forEach(add);
    for (let k = 1; out.length < 5; k++) { add([n + k, d]); add([n, d + k]); add([n - k, d]); }
    return out;
  };

  const BANDING = ['X > Y', 'X < Y', 'X = Y', 'Hubungan X dan Y tidak dapat ditentukan'];
  const cmp = (x, y) => x > y ? 0 : x < y ? 1 : 2;

  // [persen, pembilang, penyebut]
  const PCT = [[5, 1, 20], [10, 1, 10], [12.5, 1, 8], [15, 3, 20], [20, 1, 5], [25, 1, 4], [30, 3, 10], [37.5, 3, 8], [40, 2, 5], [62.5, 5, 8], [75, 3, 4]];
  const TRIPLE = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
  const NAMA = ['Rani', 'Bayu', 'Dewi', 'Agus', 'Sari', 'Budi', 'Maya', 'Tono', 'Lina', 'Hadi'];
  const dua = () => shuf(NAMA).slice(0, 2);
  const deret = a => a.map(v => v === null ? '…' : num(v)).join(', ');
  const LANJUT = 'Angka berikutnya dari deret ini adalah';

  // Tiap templat: [topik, tingkat, fungsi]. c = pilihan (indeks 0 benar), d = data mentah untuk pengujian.
  const T = {
    /* ---------- Deret angka ---------- */
    d1: ['deret', 1, () => {
      const naik = Math.random() < 0.6, b = naik ? ri(3, 14) : -ri(3, 12), a = naik ? ri(2, 30) : ri(75, 120);
      const s = [...Array(6)].map((_, i) => a + b * i), x = a + b * 6;
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [x + b, x - b, x + 1, x - 1, x + 2]), ex: `Selisihnya tetap ${b > 0 ? '+' : '−'}${Math.abs(b)}. Jadi ${s[5]}${plus(b)} = ${x}.`, d: { s } };
    }],
    d2: ['deret', 1, () => {
      const r = pick([2, 3]), a = ri(2, 7), naik = Math.random() < 0.6;
      let s = [...Array(6)].map((_, i) => a * r ** i); if (!naik) s.reverse();
      const x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, naik ? [x + a, x - a, s[4] * 2 + a, s[4] + s[3], x + s[4]] : [x + 1, x - 1, x + 2, x * 2, x + 3]), ex: naik ? `Setiap angka dikali ${r}. Jadi ${num(s[4])} × ${r} = ${num(x)}.` : `Setiap angka dibagi ${r}. Jadi ${num(s[4])} ÷ ${r} = ${num(x)}.`, d: { s } };
    }],
    d3: ['deret', 1, () => {
      const a = ri(1, 12), b = ri(1, 6), k = ri(1, 4), s = [a];
      for (let i = 0; i < 6; i++) s.push(s[i] + b + k * i);
      const x = s.pop(), b6 = b + k * 5;
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [x - k, x + k, x + 1, x - 1, x + 2 * k]), ex: `Selisihnya ${[0, 1, 2, 3, 4].map(i => '+' + (b + k * i)).join(', ')}: selalu bertambah ${k}. Selisih berikutnya +${b6}, jadi ${s[5]} + ${b6} = ${x}.`, d: { s } };
    }],
    d4: ['deret', 2, () => {
      const q = pick([2, 3]), p = ri(2, 6), t = Math.random() < 0.5, a = t ? ri(1, 6) : ri(p + 1, p + 4), s = [a];
      for (let i = 0; i < 6; i++) { const v = s[i]; s.push(t ? (i % 2 ? v * q : v + p) : (i % 2 ? v - p : v * q)); }
      const x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [s[5] + p, s[5] * q, s[5] - p, x + p, x + q, x - q]), ex: `Polanya bergantian ${t ? `+${p} lalu ×${q}` : `×${q} lalu −${p}`}. Giliran berikutnya ${t ? `×${q}` : `−${p}`}: ${num(s[5])} ${t ? `× ${q}` : `− ${p}`} = ${num(x)}.`, d: { s, p, q, t } };
    }],
    d5: ['deret', 2, () => {
      const m = ri(2, 9), n = pick([-1, 1]) * ri(2, 7), a = ri(2, 15), b = n < 0 ? ri(-n * 5 + 2, -n * 5 + 20) : ri(20, 45), s = [];
      for (let i = 0; i < 4; i++) s.push(a + m * i, b + n * i);
      const x = a + m * 4, y = b + n * 4, f = (u, v) => `${u} dan ${v}`;
      const c = [...new Set([f(x, y), ...shuf([f(y, x), f(x + 1, y), f(x, y + 1), f(x + m, y + n), f(x - 1, y - 1), f(x + 2, y)])])].slice(0, 5);
      return { q: 'Dua angka berikutnya dari deret ini adalah', s: deret(s) + ', …, …', c, ex: `Ada dua deret yang berselang-seling. Posisi ganjil ${[0, 2, 4, 6].map(i => s[i]).join(', ')} (+${m}) lanjut ke ${x}. Posisi genap ${[1, 3, 5, 7].map(i => s[i]).join(', ')} (${n > 0 ? '+' : '−'}${Math.abs(n)}) lanjut ke ${y}.`, d: { s } };
    }],
    d6: ['deret', 2, () => {
      const s = [ri(1, 6), ri(3, 9)]; for (let i = 0; i < 5; i++) s.push(s[i] + s[i + 1]);
      const x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [s[5] + s[3], 2 * s[5] - s[4], x + s[0], x - 1, x + 1]), ex: `Setiap angka adalah jumlah dua angka sebelumnya. Jadi ${s[4]} + ${s[5]} = ${x}.`, d: { s } };
    }],
    d7: ['deret', 3, () => {
      const m = pick([2, 3]), k = pick([-2, -1, 1, 2, 3]), s = [ri(3, 7)];
      for (let i = 0; i < 5; i++) s.push(s[i] * m + k);
      const x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [s[4] * m, x - 2 * k, x + k, s[4] * m + k + 1, x + s[0]]), ex: `Setiap angka dikali ${m} lalu ${k > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(k)}. Jadi ${num(s[4])} × ${m}${plus(k)} = ${num(x)}.`, d: { s, m, k } };
    }],
    d8: ['deret', 2, () => {
      const p = pick([2, 2, 3]), k = pick([-3, -2, -1, 1, 2, 3]), a = p === 3 ? ri(1, 3) : ri(2, 7), s = [...Array(6)].map((_, i) => (a + i) ** p + k), x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [x - k, x - 2 * k, x + 1, x + 2, x - 3]), ex: `Polanya bilangan ${p === 2 ? 'kuadrat' : 'pangkat tiga'} ${k > 0 ? 'ditambah' : 'dikurangi'} ${Math.abs(k)}: ${a}^${p}${plus(k)}, ${a + 1}^${p}${plus(k)}, dan seterusnya. Jadi ${a + 5}^${p}${plus(k)} = ${num(x)}.`, d: { s, a, p, k } };
    }],
    d9: ['deret', 3, () => {
      const r = pick([2, 3]), b = ri(1, 4), s = [ri(1, 9)];
      for (let i = 0; i < 5; i++) s.push(s[i] + b * r ** i);
      const x = s.pop(), t = b * r ** 4;
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [s[4] + b * r ** 3, s[4] * 2, x + b, x - b, x + r]), ex: `Selisihnya ${[0, 1, 2, 3].map(i => '+' + b * r ** i).join(', ')}: selalu dikali ${r}. Selisih berikutnya +${t}, jadi ${num(s[4])} + ${t} = ${num(x)}.`, d: { s } };
    }],
    d10: ['deret', 3, () => {
      const p = ri(5, 12), q = ri(2, p - 1), r = sampai(() => { const v = ri(2, 9); return v !== p && v; }), a = ri(3, 20), L = [p, -q, r], s = [a];
      for (let i = 0; i < 7; i++) s.push(s[i] + L[i % 3]);
      const x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [s[6] - q, s[6] + r, x + 1, x - 1, x + 2]), ex: `Selisihnya berulang tiap tiga langkah: +${p}, −${q}, +${r}. Setelah +${r} kembali ke +${p}, jadi ${s[6]} + ${p} = ${x}.`, d: { s } };
    }],
    d11: ['deret', 3, () => {
      const s = [ri(1, 4), ri(1, 5), ri(2, 6)]; for (let i = 0; i < 4; i++) s.push(s[i] + s[i + 1] + s[i + 2]);
      const x = s.pop();
      return { q: LANJUT, s: deret(s) + ', …', c: opsi(x, [s[5] + s[4], s[5] * 2, x + s[2], x - 1, x + 1]), ex: `Setiap angka adalah jumlah tiga angka sebelumnya. Jadi ${s[3]} + ${s[4]} + ${s[5]} = ${x}.`, d: { s } };
    }],
    d12: ['deret', 2, () => {
      const a = ri(2, 20), b = ri(2, 6), k = ri(2, 4), s = [a]; for (let i = 0; i < 6; i++) s.push(s[i] + b + k * i);
      const j = ri(3, 4), x = s[j], t = s.map((v, i) => i === j ? null : v);
      return { q: 'Angka yang tepat untuk mengisi titik-titik adalah', s: deret(t), c: opsi(x, [x + k, x - k, x + 1, x - 1, Math.round((s[j - 1] + s[j + 1]) / 2) + 2]), ex: `Selisihnya bertambah ${k} setiap langkah: ${[0, 1, 2, 3, 4, 5].map(i => '+' + (b + k * i)).join(', ')}. Jadi ${s[j - 1]} + ${b + k * (j - 1)} = ${x}.`, d: { s: t, j } };
    }],

    /* ---------- Hitung cepat ---------- */
    h1: ['hitung', 1, () => {
      const [p, n, d] = pick(PCT), N = d * ri(3, 24), x = N / d * n;
      return { q: `${pct(p)} dari ${num(N)} adalah`, c: opsi(x, [N - x, x * 2, x / 2, x + n, x - n, x + N / 10]), ex: `${pct(p)} = {${n}/${d}}. Jadi ${num(N)} ÷ ${d}${n > 1 ? ` × ${n}` : ''} = ${num(x)}.`, d: { p, N } };
    }],
    h10: ['hitung', 1, () => {
      const [p, n, d] = pick(PCT), k = ri(3, 20), N = n * k, x = d * k;
      return { q: `${num(N)} adalah ${pct(p)} dari`, c: opsi(x, [x + d, x - d, N * 2, x * 2, x + n]), ex: `${pct(p)} = {${n}/${d}}. Dibalik: ${num(N)} × {${d}/${n}} = ${num(x)}.`, d: { p, N } };
    }],
    h3: ['hitung', 1, () => {
      const g = sampai(() => {
        const b = pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), d = pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), a = ri(1, b - 1), c = ri(1, d - 1), t = pick([1, -1]);
        return b !== d && gcd(a, b) === 1 && gcd(c, d) === 1 && a * d + t * c * b > 0 && { a, b, c, d, t };
      });
      const { a, b, c, d, t } = g, k = b * d / gcd(b, d), u = a * k / b, v = c * k / d, n = u + t * v;
      return { q: `{${a}/${b}} ${t > 0 ? '+' : '−'} {${c}/${d}} =`, c: opsiFr(n, k, [[a + c, b + d], [n + 1, k], [n - 1, k], [n + 2, k], [Math.abs(a - c) || 1, b + d]]), ex: `Samakan penyebut jadi ${k}: {${u}/${k}} ${t > 0 ? '+' : '−'} {${v}/${k}} = {${n}/${k}}${fr(n, k) !== `{${n}/${k}}` ? ` = ${fr(n, k)}` : ''}.`, d: g };
    }],
    h2: ['hitung', 2, () => {
      const s = pick([50, 100, 200]), t = 2 * ri(2, s / 2 - 6), a = (s + t) / 2, b = (s - t) / 2, x = s * t;
      return { q: `${a}^2 − ${b}^2 =`, c: opsi(x, [t * t, x + s, x - s, x + 2 * t, x * 2]), ex: `Pakai a^2 − b^2 = (a + b)(a − b): ${s} × ${t} = ${num(x)}.`, d: { a, b } };
    }],
    h4: ['hitung', 2, () => {
      const [u, v] = shuf(PCT), A = u[2] * ri(2, 12), B = v[2] * ri(2, 12), x1 = A / u[2] * u[1], x2 = B / v[2] * v[1], x = x1 + x2;
      return { q: `${num(u[0] / 100)} × ${A} + ${pct(v[0])} × ${B} =`, c: opsi(x, [x1 + B, A + x2, x + u[1], x - v[1], x + 10, Math.abs(x1 - x2)]), ex: `Ubah ke pecahan: {${u[1]}/${u[2]}} × ${A} = ${num(x1)} dan {${v[1]}/${v[2]}} × ${B} = ${num(x2)}. Jumlahnya ${num(x)}.`, d: { p: u[0], A, r: v[0], B } };
    }],
    h5: ['hitung', 2, () => {
      const k = ri(12, 89), S = pick([10, 100, 100, 50]), t = pick([1, -1]), n = ri(3, S - 3), m = t > 0 ? S - n : S + n, x = k * S;
      return { q: `${k} × ${m} ${t > 0 ? '+' : '−'} ${k} × ${n} =`, c: opsi(x, [x + k, x - k, x + S, x - S, x + 10 * k]), ex: `Keluarkan ${k}: ${k} × (${m} ${t > 0 ? '+' : '−'} ${n}) = ${k} × ${S} = ${num(x)}.`, d: { k, m, n, t } };
    }],
    h8: ['hitung', 2, () => {
      if (Math.random() < 0.5) {
        const [a, b, c] = pick(TRIPLE.slice(0, 3)), k = a === 3 ? ri(2, 4) : ri(1, 2), A = a * k, B = b * k, x = c * k;
        return { q: `√(${A * A} + ${B * B}) =`, c: opsi(x, [A + B, B - A, x + 1, x - 1, x + 2]), ex: `Jumlahkan dulu di dalam akar: ${A * A} + ${B * B} = ${x * x}, dan √${x * x} = ${x}. Akar tidak boleh dipecah menjadi ${A} + ${B}.`, d: { in: [A * A, B * B], v: 1 } };
      }
      const a = ri(14, 45), b = ri(11, 13), t = pick([1, -1]), x = a + t * b;
      return { q: `√${a * a} ${t > 0 ? '+' : '−'} √${b * b} =`, c: opsi(x, [x + 10, x - 10, x + 2, x - 2, x + 4]), ex: `√${a * a} = ${a} dan √${b * b} = ${b}, jadi ${a} ${t > 0 ? '+' : '−'} ${b} = ${x}.`, d: { in: [a * a, b * b], v: 2, t } };
    }],
    h6: ['hitung', 3, () => {
      const [u, v] = shuf(PCT), k = ri(1, 6), Z = u[2] * v[2] * k, y = v[1] * u[2] * k, x = u[1] * v[1] * k;
      return { q: `${pct(u[0])} dari ${pct(v[0])} dari ${num(Z)} adalah`, c: opsi(x, [y, x * 2, x + k, x - k, x * 10, x + 5]), ex: `Kerjakan dari belakang: ${pct(v[0])} dari ${num(Z)} = ${num(y)}, lalu ${pct(u[0])} dari ${num(y)} = ${num(x)}.`, d: { p: u[0], r: v[0], Z } };
    }],
    h7: ['hitung', 3, () => {
      const R = [[0.125, 8], [0.25, 4], [0.2, 5], [0.5, 2], [0.05, 20], [0.04, 25]], [u, v] = shuf(R), A = ri(3, 24), k = ri(2, 15), B = v[1] * k, x = A * u[1] + k;
      return { q: `${A} ÷ ${num(u[0])} + ${B} × ${num(v[0])} =`, c: opsi(x, [A * u[1] + B, x + u[1], x - u[1], x + 10, x - k]), ex: `Membagi dengan ${num(u[0])} sama dengan mengali ${u[1]}: ${A} × ${u[1]} = ${A * u[1]}. Mengali ${num(v[0])} sama dengan membagi ${v[1]}: ${B} ÷ ${v[1]} = ${k}. Jumlahnya ${num(x)}.`, d: { A, u: u[0], B, v: v[0] } };
    }],
    h9: ['hitung', 3, () => {
      const p = pick([20, 25, 40, 50, 60, 75]), N = pick([200, 400, 600, 800, 1200]), e = pick([-3, -2, -1, 1, 2, 3]), f = pick([-3, -2, -1, 1, 2, 3]), x = p * N / 100;
      return { q: `Nilai yang paling dekat dengan ${pct(p + e / 100)} × ${num(N + f)} adalah`, c: opsi(x, [x * 0.5, x * 1.5, x * 2, x * 0.7, x * 1.3, x * 10], num, x / 5), ex: `Bulatkan: ${pct(p)} × ${num(N)} = ${num(x)}. Tidak perlu dihitung persis.`, d: { p: p + e / 100, N: N + f, x } };
    }],

    /* ---------- Aljabar ---------- */
    a1: ['aljabar', 1, () => {
      const x = sampai(() => ri(-6, 12)), a = ri(3, 9), c = ri(1, a - 1), b = sampai(() => ri(-20, 20)), e = (a - c) * x + b;
      return { q: `Jika ${kof(a, 'x')}${plus(b)} = ${kof(c, 'x')}${plus(e)}, maka x =`, c: opsi(x, [-x, x + 1, x - 1, x + 2, x - 2]), ex: `Kumpulkan x di kiri dan angka di kanan: ${kof(a - c, 'x')} = ${num(e - b)}, jadi x = ${num(x)}.`, d: { a, b, c, e } };
    }],
    a7: ['aljabar', 1, () => {
      const b = pick([2, 3, 5]), h = b === 2 ? ri(3, 7) : b === 3 ? ri(2, 4) : ri(2, 3), m = ri(4, 12), n = ri(4, 12), k = m + n - h, x = b ** h;
      return { q: `(${b}^${m} × ${b}^${n}) ÷ ${b}^${k} =`, c: opsi(x, [x * b, x / b, b * h, x + b, x * b * b]), ex: `Kali berarti pangkat dijumlah, bagi berarti dikurang: ${b}^${h}, karena ${m} + ${n} − ${k} = ${h}. Hasilnya ${num(x)}.`, d: { b, m, n, k } };
    }],
    a9: ['aljabar', 1, () => {
      const j = pick(['bulat', 'genap', 'ganjil']), s = j === 'bulat' ? 1 : 2, t = j === 'genap' ? 2 * ri(4, 40) : j === 'ganjil' ? 2 * ri(4, 40) + 1 : ri(8, 70), x = t + s;
      return { q: `Jumlah tiga bilangan ${j} berurutan adalah ${3 * t}. Bilangan terbesarnya adalah`, c: opsi(x, [t, t - s, x + s, x + 2 * s]), ex: `Bilangan tengah = ${3 * t} ÷ 3 = ${t}. Yang terbesar ${t} + ${s} = ${x}.`, d: { S: 3 * t, s } };
    }],
    a2: ['aljabar', 2, () => {
      const x = ri(6, 30), y = ri(2, x - 1), S = x + y, D = x - y, m = pick(['xy', '2x + 3y', 'x^2 − y^2']);
      const v = { 'xy': x * y, '2x + 3y': 2 * x + 3 * y, 'x^2 − y^2': S * D }[m];
      return { q: `Jika x + y = ${S} dan x − y = ${D}, maka nilai ${m} adalah`, c: opsi(v, [v + D, v - D, S * S - D * D, 3 * x + 2 * y, v + S, v + 5]), ex: m === 'x^2 − y^2' ? `Tidak perlu mencari x dan y: x^2 − y^2 = (x + y)(x − y) = ${S} × ${D} = ${num(v)}.` : `Jumlahkan kedua persamaan: 2x = ${S + D}, jadi x = ${x} dan y = ${y}. Maka ${m === 'xy' ? `${x} × ${y}` : `2(${x}) + 3(${y})`} = ${num(v)}.`, d: { S, D, m } };
    }],
    a3: ['aljabar', 2, () => {
      const t = pick([1, -1]), r = pick([20, 30, 40, 50, 60]), b = ri(2, 9), a = r - t * b, x = r * r;
      return { q: `Jika a = ${a} dan b = ${b}, maka a^2 ${t > 0 ? '+' : '−'} 2ab + b^2 =`, c: opsi(x, [a * a + b * b, (a - t * b) ** 2, x + 100, x - 100, x + 2 * a]), ex: `Bentuk itu sama dengan (a ${t > 0 ? '+' : '−'} b)^2. Jadi ${r}^2 = ${num(x)}.`, d: { a, b, t } };
    }],
    a5: ['aljabar', 2, () => {
      const p = ri(2, 6), m = ri(3, 12), n = ri(2, 9), x = m * m - p * n;
      return { q: `Operasi ∆ didefinisikan a ∆ b = a^2 − ${p}b. Nilai ${m} ∆ ${n} adalah`, c: opsi(x, [n * n - p * m, m * m + p * n, 2 * m - p * n, x + p, x - p]), ex: `Ganti a = ${m} dan b = ${n}: ${m}^2 − ${p} × ${n} = ${m * m} − ${p * n} = ${num(x)}.`, d: { p, m, n } };
    }],
    a4: ['aljabar', 3, () => {
      const k = ri(3, 12), x = k * k - 2;
      return { q: `Jika x + {1/x} = ${k}, maka nilai x^2 + {1/x^2} adalah`, c: opsi(x, [k * k, k * k + 2, k * k - 1, 2 * k, k * k - 4]), ex: `Kuadratkan kedua ruas: x^2 + 2 + {1/x^2} = ${k * k}. Jadi nilainya ${k * k} − 2 = ${x}.`, d: { k } };
    }],
    a6: ['aljabar', 3, () => {
      const g = sampai(() => { const p = ri(2, 5), q = ri(2, 5), r = ri(2, 5), s = ri(2, 7); return p !== q && r !== s && gcd(p, q) === 1 && gcd(r, s) === 1 && q !== r && { p, q, r, s }; });
      const { p, q, r, s } = g; let A = [p * r, q * r, q * s]; const f = gcd(gcd(A[0], A[1]), A[2]); A = A.map(v => v / f);
      const k = ri(2, 9), J = (A[0] + A[1] + A[2]) * k, x = A[2] * k;
      return { q: `Diketahui a : b = ${p} : ${q} dan b : c = ${r} : ${s}. Jika a + b + c = ${J}, maka c =`, c: opsi(x, [A[0] * k, A[1] * k, x + k, x - k]), ex: `Samakan nilai b sehingga a : b : c = ${A.join(' : ')}. Satu bagian = ${J} ÷ ${A[0] + A[1] + A[2]} = ${k}, jadi c = ${A[2]} × ${k} = ${x}.`, d: { ...g, J } };
    }],
    a8: ['aljabar', 3, () => {
      const v = ri(1, 9), u = ri(v + 1, 13), S = u + v, P = u * v, m = pick([1, 2]), x = m === 1 ? u * u + v * v : u - v;
      return { q: `Akar-akar persamaan x^2 − ${S}x + ${P} = 0 adalah p dan q, dengan p > q. Nilai ${m === 1 ? 'p^2 + q^2' : 'p − q'} adalah`, c: opsi(x, m === 1 ? [S * S, S * S - P, S * S + 2 * P, x + 2, x - 2] : [S, x + 1, x + 2, u, v]), ex: m === 1 ? `p + q = ${S} dan pq = ${P}. Maka p^2 + q^2 = ${S}^2 − 2 × ${P} = ${num(x)}.` : `Cari dua angka yang jumlahnya ${S} dan hasil kalinya ${P}: ${u} dan ${v}. Selisihnya ${x}.`, d: { S, P, m } };
    }],

    /* ---------- Perbandingan X dan Y ---------- */
    b1: ['banding', 1, () => {
      const p = ri(3, 18) * 5, q = ri(12, 90), e = pick([0, 0, -2, -1, 1, 2]), a = cmp(p * q, q * (p + e));
      return { q: 'Bandingkan nilai X dan Y.', xy: [`${p}% dari ${q}`, `${q}% dari ${p + e}`], c: BANDING, a, ex: `${p}% dari ${q} selalu sama dengan ${q}% dari ${p}. Y memakai ${p + e}, jadi ${BANDING[a]}.`, d: { X: p * q, Y: q * (p + e) } };
    }],
    b2: ['banding', 1, () => {
      const b = ri(5, 13), a = ri(2, b - 1), h = ri(1, 4), d = b + h, c = Math.random() < 0.2 ? a : Math.min(d - 1, a + ri(0, h + 1)), i = cmp(a * d, c * b);
      return { q: 'Bandingkan nilai X dan Y.', xy: [`{${a}/${b}}`, `{${c}/${d}}`], c: BANDING, a: i, ex: `Kali silang: ${a} × ${d} = ${a * d} dan ${c} × ${b} = ${c * b}. Jadi ${BANDING[i]}.`, d: { X: a / b, Y: c / d } };
    }],
    b3: ['banding', 2, () => {
      const x = ri(2, 12), y = Math.random() < 0.3 ? x : ri(2, 12), a = ri(2, 7), b = ri(1, 15), c = ri(2, 7), e = ri(1, 15), i = cmp(x, y);
      return { q: `Diketahui ${a}x + ${b} = ${a * x + b} dan ${c}y − ${e} = ${c * y - e}.`.replace(/= (-\d+)/, (_, n) => '= −' + n.slice(1)), xy: ['x', 'y'], c: BANDING, a: i, ex: `x = (${num(a * x + b)} − ${b}) ÷ ${a} = ${x}. y = (${num(c * y - e)} + ${e}) ÷ ${c} = ${y}. Jadi ${BANDING[i]}.`, d: { L: [a, b, a * x + b], M: [c, -e, c * y - e] } };
    }],
    b4: ['banding', 2, () => {
      const a = ri(3, 13), y = pick([a, a - 1, a + 1, a + 2, -a, -a - 1, -a - 2]), i = a > y && -a > y ? 0 : a < y ? 1 : 3;
      return { q: `Diketahui x^2 = ${a * a}.`, xy: ['x', num(y)], c: BANDING, a: i, ex: `x bisa ${a} atau −${a}. ${i === 0 ? `Keduanya lebih besar dari ${num(y)}, jadi X > Y.` : i === 1 ? `Keduanya lebih kecil dari ${num(y)}, jadi X < Y.` : `Dibandingkan ${num(y)}, hasilnya berbeda untuk kedua nilai itu, jadi tidak dapat ditentukan.`}`, d: { k: a * a, y } };
    }],
    b6: ['banding', 2, () => {
      const s = ri(6, 20), t = ri(1, 5), u = pick([t, t, Math.max(1, t - 1), Math.max(1, t - 2)]), p = s + t, l = s - u, i = cmp(s * s, p * l);
      return { q: 'Bandingkan nilai X dan Y.', xy: [`Luas persegi dengan sisi ${s} cm`, `Luas persegi panjang ${p} cm × ${l} cm`], c: BANDING, a: i, ex: `X = ${s}^2 = ${s * s}. Y = ${p} × ${l} = ${p * l}. Jadi ${BANDING[i]}.${t === u ? ' Pada keliling yang sama, persegi selalu paling luas.' : ''}`, d: { X: s * s, Y: p * l } };
    }],
    b5: ['banding', 3, () => {
      const a = ri(-4, 6), b = a + ri(3, 6), m = pick(['l', 'g', 'o', 'o']);
      const c = m === 'l' ? b + ri(0, 2) : m === 'g' ? a - ri(4, 7) : ri(a + 1, b - 1), e = m === 'g' ? a - ri(0, 1) : c + ri(3, 6);
      const i = b <= c ? 1 : a >= e ? 0 : 3;
      return { q: `Diketahui ${num(a)} < x < ${num(b)} dan ${num(c)} < y < ${num(e)}.`, xy: ['x', 'y'], c: BANDING, a: i, ex: i === 3 ? 'Rentang x dan y saling tumpang tindih, sehingga x bisa lebih besar atau lebih kecil dari y. Tidak dapat ditentukan.' : `Rentangnya tidak tumpang tindih: ${i === 1 ? `x selalu di bawah ${num(b)}, y selalu di atas ${num(c)}` : `x selalu di atas ${num(a)}, y selalu di bawah ${num(e)}`}. Jadi ${BANDING[i]}.`, d: { a, b, c, e } };
    }],
    b7: ['banding', 3, () => {
      let [u, v] = pick([[[2, 3], [3, 2]], [[2, 5], [5, 2]], [[3, 4], [4, 3]], [[2, 6], [4, 3]], [[2, 7], [5, 3]], [[3, 3], [5, 2]], [[3, 4], [9, 2]]]); if (Math.random() < 0.5) [u, v] = [v, u];
      const k = ri(5, 12), A = u[0] ** u[1], B = v[0] ** v[1], i = cmp(A, B);
      return { q: 'Bandingkan nilai X dan Y.', xy: [`${u[0]}^${u[1] * k}`, `${v[0]}^${v[1] * k}`], c: BANDING, a: i, ex: `Samakan pangkatnya menjadi ${k}: X = (${u[0]}^${u[1]})^${k} = ${A}^${k} dan Y = (${v[0]}^${v[1]})^${k} = ${B}^${k}. Jadi ${BANDING[i]}.`, d: { P: [u[0], u[1] * k], Q: [v[0], v[1] * k] } };
    }],

    /* ---------- Soal cerita ---------- */
    c1: ['cerita', 1, () => {
      const P = ri(4, 40) * 20000, p = pick([10, 15, 20, 25, 30, 40]), x = P * (100 - p) / 100;
      return { q: `Sebuah tas berharga ${rp(P)} mendapat diskon ${p}%. Harga yang dibayar adalah`, c: opsi(x, [P * p / 100, x + 10000, x - 10000, x + 5000, P * (95 - p) / 100], rp), ex: `Yang dibayar ${100 - p}% dari harga: ${100 - p}% × ${rp(P)} = ${rp(x)}.`, d: { P, p } };
    }],
    c2: ['cerita', 1, () => {
      const B = ri(4, 40) * 20000, p = pick([5, 10, 15, 20, 25, 30, 40]), t = pick([1, 1, -1]), J = B * (100 + t * p) / 100;
      return { q: `Sebuah barang dibeli ${rp(B)} dan dijual ${rp(J)}. Persentase ${t > 0 ? 'keuntungan' : 'kerugian'}nya adalah`, c: opsi(p, [p + 5, p - 5, p + 10, p * 2, p + 15], pct, 5), ex: `Selisih ${rp(Math.abs(J - B))} dibagi harga beli ${rp(B)} = ${p}%. Pembaginya selalu harga beli, bukan harga jual.`, d: { B, J } };
    }],
    c7: ['cerita', 1, () => {
      const g = sampai(() => { const n = ri(4, 12), m = ri(65, 85), k = m + pick([-2, -1, 1, 2]), x = (n + 1) * k - n * m; return x >= 45 && x <= 100 && { n, m, k, x }; }), { n, m, k, x } = g;
      return { q: `Nilai rata-rata ${n} peserta adalah ${m}. Setelah satu peserta lagi bergabung, rata-ratanya menjadi ${k}. Nilai peserta baru itu adalah`, c: opsi(x, [k, m + k - m + 5, x + 1, x - 1, x + 2, x - n]), ex: `Total baru ${n + 1} × ${k} = ${(n + 1) * k}, total lama ${n} × ${m} = ${n * m}. Selisihnya ${x}.`, d: { n, m, k } };
    }],
    c15: ['cerita', 1, () => {
      const D = ri(2, 30) * 100000, J = D * 1.11;
      return { q: `Harga sebuah barang ${rp(J)}, sudah termasuk PPN dengan tarif efektif 11%. Harga sebelum PPN adalah`, c: opsi(D, [Math.round(J * 0.89), Math.round(J * 0.9), D + 50000, D - 50000, D + 100000], rp), ex: `Harga itu 111% dari harga awal: ${rp(J)} ÷ 1,11 = ${rp(D)}. Mengurangi 11% langsung dari ${rp(J)} adalah jebakan.`, d: { J } };
    }],
    c1b: ['cerita', 2, () => {
      const P = ri(2, 20) * 100000, a = pick([20, 30, 40, 50]), b = pick([10, 20]), y = P * (100 - a) / 100, x = y * (100 - b) / 100;
      return { q: `Jaket seharga ${rp(P)} mendapat diskon ${a}% + ${b}%. Harga yang dibayar adalah`, c: opsi(x, [P * (100 - a - b) / 100, y, x + 10000, x - 10000, x + 20000], rp), ex: `Diskon bertingkat tidak dijumlahkan. Setelah ${a}%: ${rp(y)}. Setelah ${b}% lagi: ${rp(x)}.`, d: { P, a, b } };
    }],
    c3: ['cerita', 2, () => {
      const [a, b] = shuf(pick([[3, 6], [4, 12], [6, 12], [10, 15], [12, 24], [20, 30], [15, 30], [9, 18], [5, 20], [21, 28], [8, 24], [12, 36]])), x = a * b / (a + b), [A, B] = dua();
      return { q: `${A} menyelesaikan pekerjaan dalam ${a} hari, ${B} dalam ${b} hari. Jika bekerja bersama, pekerjaan itu selesai dalam`, c: opsi(x, [(a + b) / 2, Math.abs(a - b), x + 1, x + 2, x - 1], sat('hari')), ex: `Waktu bersama = (${a} × ${b}) ÷ (${a} + ${b}) = ${a * b} ÷ ${a + b} = ${x} hari.`, d: { a, b } };
    }],
    c4: ['cerita', 2, () => {
      const g = sampai(() => { const w = ri(6, 24), t = ri(10, 30), e = ri(5, t - 2); return w * t % e === 0 && w * t / e - w <= 30 && { w, t, e }; }), { w, t, e } = g, x = w * t / e - w;
      return { q: `Sebuah gudang dibangun ${w} pekerja dalam ${t} hari. Agar selesai dalam ${e} hari, pekerja harus ditambah sebanyak`, c: opsi(x, [w + x, t - e, x + 1, x + 2, x - 1], sat('orang')), ex: `Total kerja ${w} × ${t} = ${w * t} hari-orang. Butuh ${w * t} ÷ ${e} = ${w + x} orang, jadi tambah ${x}.`, d: g };
    }],
    c5: ['cerita', 2, () => {
      const u = pick([40, 50, 60, 70]), v = pick([50, 60, 80]), t = pick([1, 1.5, 2, 2.5, 3]), J = (u + v) * t, s = ri(6, 10) * 60, x = s + t * 60;
      return { q: `Kota P dan Q berjarak ${num(J)} km. Pukul ${jam(s)} mobil A berangkat dari P ke Q dengan kecepatan ${u} km/jam, dan mobil B dari Q ke P dengan ${v} km/jam. Keduanya berpapasan pukul`, c: opsi(x, [x + 30, x - 15, x + 15, x + 60, x + 45], jam, 15), ex: `Berlawanan arah, kecepatan dijumlah: ${u} + ${v} = ${u + v} km/jam. Waktu ${num(J)} ÷ ${u + v} = ${num(t)} jam, jadi pukul ${jam(x)}.`, d: { u, v, J, s } };
    }],
    c8: ['cerita', 2, () => {
      const g = sampai(() => { const a = ri(10, 30), b = ri(10, 30), m = ri(60, 80), k = m + ri(3, 14), r = (a * m + b * k) / (a + b); return a !== b && Number.isInteger(r) && { a, b, m, k, r }; }), { a, b, m, k, r } = g;
      return { q: `Rata-rata nilai ${a} pegawai kantor A adalah ${m}, dan ${b} pegawai kantor B adalah ${k}. Rata-rata nilai gabungannya adalah`, c: opsi(r, [(m + k) / 2, r + 1, r - 1, r + 2, r - 2]), ex: `Jumlahkan totalnya: (${a} × ${m} + ${b} × ${k}) ÷ ${a + b} = ${num(a * m + b * k)} ÷ ${a + b} = ${r}.`, d: { a, b, m, k } };
    }],
    c9: ['cerita', 2, () => {
      const [A, B] = dua(), k = ri(2, 4), b = ri(6, 14), n = ri(3, 10), J = k * b + b + 2 * n, x = k * b;
      return { q: `Umur ${A} ${k} kali umur ${B}. Dalam ${n} tahun lagi, jumlah umur mereka ${J} tahun. Umur ${A} sekarang adalah`, c: opsi(x, [b, x + n, x + k, x - k, x + 1], sat('tahun')), ex: `Jumlah umur sekarang ${J} − 2 × ${n} = ${J - 2 * n}. Itu ${k + 1} kali umur ${B}, jadi umur ${B} ${b} dan umur ${A} ${x} tahun.`, d: { k, n, J } };
    }],
    c11: ['cerita', 2, () => {
      const [a, b, c] = sampai(() => { const v = shuf([2, 3, 4, 5, 6, 7, 8]).slice(0, 3); return gcd(gcd(v[0], v[1]), v[2]) === 1 && v; }), h = Math.max(a, b, c) - Math.min(a, b, c), k = ri(3, 30) * 50000, x = (a + b + c) * k, N = shuf(NAMA).slice(0, 3);
      return { q: `Uang ${N[0]}, ${N[1]}, dan ${N[2]} berbanding ${a} : ${b} : ${c}. Selisih uang terbanyak dan tersedikit ${rp(h * k)}. Jumlah uang mereka adalah`, c: opsi(x, [x + k, x - k, x + 2 * k, Math.max(a, b, c) * k, x - 2 * k], rp, k), ex: `Selisih ${h} bagian = ${rp(h * k)}, jadi satu bagian ${rp(k)}. Total ${a + b + c} bagian = ${rp(x)}.`, d: { v: [a, b, c], H: h * k } };
    }],
    c14: ['cerita', 2, () => {
      const S = pick([250000, 500000, 1500000, 2000000]), L = ri(4, 24) / 2, x = L * S / 100000;
      return { q: `Pada peta berskala 1 : ${num(S)}, jarak dua kota ${num(L)} cm. Jarak sebenarnya adalah`, c: opsi(x, [x * 10, x / 10, x * 2, x + 5, x + 10], sat('km')), ex: `${num(S)} cm = ${num(S / 100000)} km. Jadi ${num(L)} × ${num(S / 100000)} = ${num(x)} km.`, d: { S, L } };
    }],
    c16: ['cerita', 2, () => {
      const N = ri(5, 40) * 1000000, r = pick([5, 10, 15, 20]), M = N * r / 100, P = Math.round((N + M) * 0.11), x = M + P;
      return { q: `Misalkan nilai pabean barang impor ${rp(N)}, tarif bea masuk ${r}%, dan PPN 11% dihitung dari nilai pabean ditambah bea masuk. Total bea masuk dan PPN adalah`, c: opsi(x, [M + N * 0.11, P, M, N * 0.11, x + 100000], rp), ex: `Bea masuk ${r}% × ${rp(N)} = ${rp(M)}. PPN 11% × ${rp(N + M)} = ${rp(P)}. Totalnya ${rp(x)}.`, d: { N, r } };
    }],
    c6: ['cerita', 3, () => {
      const g = sampai(() => { const u = pick([40, 45, 50, 60]), v = u + pick([10, 15, 20, 30]), w = pick([30, 45, 60]), t = u * w / (v - u); return t <= 240 && t % 15 === 0 && { u, v, w, t }; }), { u, v, w, t } = g, s = ri(6, 9) * 60, x = s + w + t;
      return { q: `Mobil A berangkat pukul ${jam(s)} dengan kecepatan ${u} km/jam. Mobil B berangkat dari tempat yang sama pukul ${jam(s + w)} lewat jalan yang sama dengan ${v} km/jam. B menyusul A pukul`, c: opsi(x, [s + t, x + 15, x + 30, x - 15, x + 60], jam, 15), ex: `Saat B berangkat, A sudah ${num(u * w / 60)} km di depan. Selisih kecepatan ${v - u} km/jam, jadi terkejar dalam ${num(t)} menit setelah pukul ${jam(s + w)}: pukul ${jam(x)}.`, d: { u, v, w, s } };
    }],
    c10: ['cerita', 3, () => {
      const g = sampai(() => { const a = ri(2, 20), b = ri(2, 20), p = ri(20, 28) * 500, q = p + ri(2, 10) * 500, r = pick([10, 20, 25]), m = (a * p + b * q) / (a + b); return a !== b && m % 100 === 0 && m * r % 5000 === 0 && { a, b, p, q, r, m }; }), { a, b, p, q, r, m } = g, x = m * (100 + r) / 100;
      return { q: `Pedagang mencampur ${a} kg beras seharga ${rp(p)}/kg dengan ${b} kg beras seharga ${rp(q)}/kg. Agar untung ${r}%, harga jual campuran per kg adalah`, c: opsi(x, [m, Math.round((p + q) / 2 * (100 + r) / 100), x + 500, x - 500, x + 1000], rp, 250), ex: `Harga rata-rata (${a} × ${num(p)} + ${b} × ${num(q)}) ÷ ${a + b} = ${rp(m)}. Ditambah ${r}% menjadi ${rp(x)}.`, d: { a, b, p, q, r } };
    }],
    c12: ['cerita', 3, () => {
      const g = sampai(() => { const a = ri(6, 30), b = ri(6, 30), t = ri(2, 8), n = b * (a * b - t * (a + b)), x = n / (a * b); return a !== b && x >= 2 && Number.isInteger(x) && { a, b, t, x }; }), { a, b, t, x } = g, [A, B] = dua();
      return { q: `${A} dapat menyelesaikan pekerjaan dalam ${a} hari dan ${B} dalam ${b} hari. Setelah ${t} hari bekerja bersama, ${A} berhenti. ${B} menyelesaikan sisanya dalam`, c: opsi(x, [b - t, x + 1, x - 1, x + 2, x + t], sat('hari')), ex: `Dalam ${t} hari selesai ${t} × ({1/${a}} + {1/${b}}) = ${fr(t * (a + b), a * b)}. Sisa ${fr(a * b - t * (a + b), a * b)} × ${b} hari = ${x} hari.`, d: { a, b, t } };
    }],
    c13: ['cerita', 3, () => {
      const P = ri(2, 20) * 1200000, r = ri(4, 12), m = pick([4, 5, 6, 8, 9, 10, 15, 18]), b = P * r * m / 1200, x = P + b;
      return { q: `Uang ${rp(P)} ditabung dengan bunga tunggal ${r}% per tahun. Setelah ${m} bulan, jumlah tabungannya menjadi`, c: opsi(x, [P + P * r / 100, P + b * 2, P + b / 2, b, x + 12000], rp, 6000), ex: `Bunga = ${r}% × {${m}/12} × ${rp(P)} = ${rp(b)}. Jumlah tabungan ${rp(x)}.`, d: { P, r, m } };
    }],

    /* ---------- Geometri ---------- */
    g1: ['geo', 1, () => {
      const [a, b] = pick([[3, 2], [4, 3], [5, 3], [5, 2], [2, 1], [3, 1]]), k = ri(2, 9), p = a * k, l = b * k, x = p * l;
      return { q: `Keliling persegi panjang ${2 * (p + l)} cm, dengan panjang : lebar = ${a} : ${b}. Luasnya adalah`, c: opsi(x, [x * 2, x + p, x - l, (p + l) * 2, x + l], sat('cm^2')), ex: `Panjang + lebar = ${p + l} cm, dibagi ${a + b} bagian = ${k}. Panjang ${p}, lebar ${l}, luas ${p} × ${l} = ${x} cm^2.`, d: { K: 2 * (p + l), a, b } };
    }],
    g2: ['geo', 1, () => {
      const [a, b, c] = pick(TRIPLE), k = a === 3 ? ri(2, 6) : ri(1, 3), A = a * k, B = b * k, C = c * k, h = Math.random() < 0.5, x = h ? C : B;
      return { q: `Panjang sisi yang bertanda tanya adalah`, fig: { k: 'siku', a: A, b: h ? B : '?', c: h ? '?' : C }, c: opsi(x, h ? [A + B, x + 1, x - 1, x + 2] : [C - A, x + 1, x - 1, x + 2], sat('cm')), ex: `Pythagoras: ${h ? `√(${A}^2 + ${B}^2) = √${C * C}` : `√(${C}^2 − ${A}^2) = √${B * B}`} = ${x} cm. Ini kelipatan ${k === 1 ? '' : k + ' dari '}tripel ${a}, ${b}, ${c}.`.replace('kelipatan tripel', 'tripel'), d: { A, B: h ? B : null, C: h ? null : C } };
    }],
    g9: ['geo', 1, () => {
      const a = ri(3, 15) * 2, t = ri(5, 24), L = a * t / 2;
      return { q: `Luas segitiga ${num(L)} cm^2 dan alasnya ${a} cm. Tingginya adalah`, c: opsi(t, [t / 2, t * 2, t + 1, t - 1, t + 2], sat('cm')), ex: `Tinggi = 2 × luas ÷ alas = ${num(2 * L)} ÷ ${a} = ${t} cm.`, d: { L, a } };
    }],
    g3: ['geo', 2, () => {
      const s = pick([14, 28, 42, 56]), r = s / 2, O = 22 * r * r / 7, x = s * s - O;
      return { q: `Lingkaran tepat menyentuh keempat sisi persegi yang sisinya ${s} cm. Luas daerah yang diarsir adalah (π = {22/7})`, fig: { k: 'bulat', s }, c: opsi(x, [O, x * 2, x + 14, x - 14, x / 2], sat('cm^2')), ex: `Luas persegi ${s}^2 = ${num(s * s)}. Luas lingkaran {22/7} × ${r}^2 = ${num(O)}. Selisihnya ${num(x)} cm^2.`, d: { s } };
    }],
    g4: ['geo', 2, () => {
      const v = sampai(() => { const w = [ri(1, 7), ri(1, 7), ri(1, 7)]; return new Set(w).size === 3 && gcd(gcd(w[0], w[1]), w[2]) === 1 && 180 % (w[0] + w[1] + w[2]) === 0 && w; }), S = v[0] + v[1] + v[2], M = Math.max(...v), x = 180 / S * M;
      return { q: `Besar sudut-sudut sebuah segitiga berbanding ${v.join(' : ')}. Sudut terbesarnya adalah`, c: opsi(x, [180 / S * Math.min(...v), x + 10, x - 10, x + 5, 360 / S * M], n => num(n) + '°', 5), ex: `Jumlah sudut 180° dibagi ${S} bagian = ${num(180 / S)}°. Terbesar ${M} × ${num(180 / S)}° = ${num(x)}°.`, d: { v } };
    }],
    g5: ['geo', 2, () => {
      const l = ri(4, 14), p = l + ri(2, 10), w = pick([1, 2, 3]), x = (p + 2 * w) * (l + 2 * w) - p * l;
      return { q: `Taman ${p} m × ${l} m dikelilingi jalan selebar ${w} m di sisi luarnya. Luas jalan itu adalah`, fig: { k: 'jalan', p, l, w }, c: opsi(x, [(p + w) * (l + w) - p * l, 2 * w * (p + l), x + 4, x - 4, (p + 2 * w) * (l + 2 * w)], sat('m^2')), ex: `Luas luar (${p} + ${2 * w}) × (${l} + ${2 * w}) = ${num((p + 2 * w) * (l + 2 * w))}, dikurangi taman ${p * l}. Hasilnya ${x} m^2. Jangan lupa lebar jalan dihitung dua sisi.`, d: { p, l, w } };
    }],
    g6: ['geo', 3, () => {
      const s = ri(3, 12), t = Math.random() < 0.6, L = 6 * s * s, V = s ** 3, x = t ? V : L;
      return { q: t ? `Luas permukaan kubus ${num(L)} cm^2. Volumenya adalah` : `Volume kubus ${num(V)} cm^3. Luas permukaannya adalah`, c: opsi(x, t ? [L, s * s, (s + 1) ** 3, (s - 1) ** 3, V * 2] : [V, 4 * s * s, 6 * (s + 1) ** 2, 6 * (s - 1) ** 2, 12 * s], sat(t ? 'cm^3' : 'cm^2')), ex: t ? `Luas satu sisi ${num(L)} ÷ 6 = ${s * s}, jadi rusuk ${s} cm. Volume ${s}^3 = ${num(V)} cm^3.` : `Rusuk = akar pangkat tiga dari ${num(V)} = ${s} cm. Luas 6 × ${s}^2 = ${num(L)} cm^2.`, d: { L, V, t } };
    }],
    g7: ['geo', 3, () => {
      const p = pick([10, 20, 25, 30, 40, 50]), q = pick([10, 20, 25, 30, 40]), x = (100 + p) * (100 - q) / 100 - 100, f = n => n === 0 ? 'Tetap' : (n > 0 ? 'Naik ' : 'Turun ') + pct(Math.abs(n));
      const c = [...new Set([f(x), ...shuf([f(p - q), f(-x || 5), f(x + 5), f(x - 5), f(x + 10), f(x - 10), f(x + 15), f(0)])])].slice(0, 5);
      return { q: `Panjang sebuah persegi panjang ditambah ${p}% dan lebarnya dikurangi ${q}%. Perubahan luasnya adalah`, c, ex: `Kalikan faktornya: ${num(1 + p / 100)} × ${num(1 - q / 100)} = ${num((100 + p) * (100 - q) / 10000)}. Jadi luasnya ${x === 0 ? 'tetap' : f(x).toLowerCase()}.${p !== q || x ? ' Persentase tidak bisa langsung dijumlahkan.' : ''}`, d: { p, q } };
    }],
    g8: ['geo', 3, () => {
      const g = sampai(() => { const p = ri(5, 20) * 10, l = ri(4, 12) * 10, t = ri(4, 12) * 10, q = pick([4, 5, 6, 8, 10, 12, 15, 20]), x = p * l * t / 1000 / q; return Number.isInteger(x) && x >= 10 && x <= 120 && { p, l, t, q, x }; }), { p, l, t, q, x } = g;
      return { q: `Bak berukuran ${p} cm × ${l} cm × ${t} cm diisi air dengan debit ${q} liter per menit. Bak kosong itu penuh dalam`, c: opsi(x, [x * 10, x * 2, x + 5, x - 5, x + 10], sat('menit')), ex: `Volume ${num(p * l * t)} cm^3 = ${num(p * l * t / 1000)} liter. Waktu ${num(p * l * t / 1000)} ÷ ${q} = ${x} menit.`, d: { p, l, t, q } };
    }],

    /* ---------- Peluang dan data ---------- */
    p1: ['data', 1, () => {
      const m = ri(2, 9), b = ri(2, 9), h = ri(2, 9), N = m + b + h, t = Math.random() < 0.4, n = t ? N - m : m;
      return { q: `Sebuah kotak berisi ${m} bola merah, ${b} bola biru, dan ${h} bola hijau. Satu bola diambil acak. Peluang terambil bola ${t ? 'yang bukan merah' : 'merah'} adalah`, c: opsiFr(n, N, [[t ? m : N - m, N], [m, b + h], [b, N], [h, N], [1, 3]]), ex: `${t ? 'Bukan merah' : 'Merah'} ada ${n} dari ${N} bola: {${n}/${N}}${fr(n, N) !== `{${n}/${N}}` ? ` = ${fr(n, N)}` : ''}.`, d: { m, b, h, t } };
    }],
    p6: ['data', 1, () => {
      const n = pick([7, 8]), v = [...Array(n)].map(() => ri(4, 30)), u = [...v].sort((a, b) => a - b), x = n === 7 ? u[3] : (u[3] + u[4]) / 2;
      return { q: `Median dari data ${v.join(', ')} adalah`, c: opsi(x, [v[3], u[2], u[4], x + 1, x - 1, x + 2]), ex: `Urutkan dulu: ${u.join(', ')}. ${n === 7 ? `Nilai tengahnya ${x}.` : `Dua nilai tengahnya ${u[3]} dan ${u[4]}, rata-ratanya ${num(x)}.`}`, d: { v } };
    }],
    p10: ['data', 1, () => {
      const n = ri(6, 20), x = n * (n - 1) / 2;
      return { q: `Dalam rapat yang dihadiri ${n} orang, setiap orang berjabat tangan satu kali dengan setiap orang lain. Banyaknya jabat tangan adalah`, c: opsi(x, [n * (n - 1), n * n, x + n, x - n + 1, x + 1]), ex: `Pasangan dari ${n} orang: ${n} × ${n - 1} ÷ 2 = ${x}. Dibagi 2 karena A–B sama dengan B–A.`, d: { n } };
    }],
    p2: ['data', 2, () => {
      const c = ri(4, 15), a = c + ri(5, 20), b = c + ri(5, 20), z = ri(2, 12), N = a + b - c + z, t = Math.random() < 0.5, x = t ? c : z;
      return { q: t ? `Dari ${N} pegawai, ${a} bisa bahasa Inggris, ${b} bisa bahasa Mandarin, dan ${z} tidak bisa keduanya. Yang bisa kedua bahasa ada` : `Dari ${N} pegawai, ${a} bisa bahasa Inggris, ${b} bisa bahasa Mandarin, dan ${c} bisa keduanya. Yang tidak bisa keduanya ada`, c: opsi(x, [x + 1, x + 2, x - 1, Math.abs(N - a - b), t ? c + z : z + c], sat('orang')), ex: t ? `Yang bisa minimal satu bahasa ${N} − ${z} = ${N - z}. Bisa keduanya: ${a} + ${b} − ${N - z} = ${c} orang.` : `Yang bisa minimal satu bahasa ${a} + ${b} − ${c} = ${N - z}. Sisanya ${N} − ${N - z} = ${z} orang.`, d: { N, a, b, t, z: t ? z : null, c: t ? null : c } };
    }],
    p3: ['data', 2, () => {
      const n = ri(5, 10), r = pick([2, 3]), P = r === 2 ? n * (n - 1) : n * (n - 1) * (n - 2), x = P / (r === 2 ? 2 : 6);
      return { q: `Dari ${n} pegawai akan dipilih ${r} orang untuk satu tim tanpa pembagian jabatan. Banyaknya susunan tim yang mungkin adalah`, c: opsi(x, [P, n * r, x + n, x - r, x + 5]), ex: `Urutan tidak penting, jadi kombinasi: (${r === 2 ? `${n} × ${n - 1}` : `${n} × ${n - 1} × ${n - 2}`}) ÷ (${r === 2 ? '2 × 1' : '3 × 2 × 1'}) = ${x}.`, d: { n, r } };
    }],
    p5: ['data', 2, () => {
      const n = ri(5, 9), x = n * (n - 1) * (n - 2);
      return { q: `Dari ${n} calon akan dipilih ketua, sekretaris, dan bendahara. Banyaknya susunan yang mungkin adalah`, c: opsi(x, [x / 6, n ** 3, 3 * n, x / 2, x + n]), ex: `Jabatannya berbeda, jadi urutan penting: ${n} × ${n - 1} × ${n - 2} = ${x}.`, d: { n } };
    }],
    p7: ['data', 2, () => {
      const B = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'], p = pick([10, 20, 25, 30, 40, 50, 60]), t = p < 60 ? pick([1, -1]) : 1, b = ri(4, 12) * 20, v = B.map(() => ri(4, 14) * 20), i = ri(0, 2), j = ri(i + 1, 4);
      v[i] = b; v[j] = b * (100 + t * p) / 100;
      return { q: `Grafik menunjukkan jumlah dokumen yang diproses. Dari ${B[i]} ke ${B[j]}, jumlahnya ${t > 0 ? 'naik' : 'turun'} sebesar`, fig: { k: 'batang', l: B, v }, c: opsi(p, [p + 5, p - 5, p + 10, p * 2, Math.abs(v[j] - v[i])], pct, 5), ex: `Selisih ${num(Math.abs(v[j] - v[i]))} dibagi nilai awal ${v[i]} = ${p}%.`, d: { v, i, j } };
    }],
    p11: ['data', 2, () => {
      const g = sampai(() => { const v = [0, 0, 0, 0].map(() => ri(8, 24) * 5), m = ri(10, 22) * 5, x = 5 * m - v.reduce((a, b) => a + b); return x >= 30 && x <= 150 && { v, m, x }; }), { v, m, x } = g, J = v.reduce((a, b) => a + b);
      return { q: `Agar rata-rata lima bulan mencapai ${m} dokumen, jumlah dokumen bulan Mei harus`, fig: { k: 'batang', l: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei'], v: [...v, null] }, c: opsi(x, [m, x + 5, x - 5, x + 10, x - 10], num, 5), ex: `Total yang dibutuhkan 5 × ${m} = ${5 * m}. Sudah ada ${J}, jadi Mei harus ${x}.`, d: { v, m } };
    }],
    p4: ['data', 3, () => {
      const m = ri(3, 7), h = ri(2, 6), N = m + h;
      return { q: `Kotak berisi ${m} bola merah dan ${h} bola putih. Dua bola diambil sekaligus. Peluang keduanya merah adalah`, c: opsiFr(m * (m - 1), N * (N - 1), [[m * m, N * N], [m, N], [m - 1, N - 1], [2, m], [h * (h - 1) || 1, N * (N - 1)]]), ex: `Ambil satu per satu tanpa dikembalikan: {${m}/${N}} × {${m - 1}/${N - 1}} = ${fr(m * (m - 1), N * (N - 1))}.`, d: { m, h } };
    }],
    p8: ['data', 3, () => {
      const s = ri(4, 11), n = 6 - Math.abs(s - 7);
      return { q: `Dua dadu dilempar bersamaan. Peluang jumlah mata dadu ${s} adalah`, c: opsiFr(n, 36, [[n + 1, 36], [n - 1, 36], [1, 6], [s, 36], [1, 11], [1, 12]]), ex: `Ada ${n} pasangan yang berjumlah ${s} dari 36 kemungkinan: {${n}/36}${fr(n, 36) !== `{${n}/36}` ? ` = ${fr(n, 36)}` : ''}.`, d: { s } };
    }],
    p9: ['data', 3, () => {
      const n = ri(4, 7), f = k => k < 2 ? 1 : k * f(k - 1), x = 2 * f(n - 1), [A, B] = dua();
      return { q: `${n} orang duduk berjajar, termasuk ${A} dan ${B} yang harus selalu berdampingan. Banyaknya cara duduk adalah`, c: opsi(x, [f(n), f(n - 1), 2 * f(n), x / 4, x + n]), ex: `Anggap ${A} dan ${B} satu paket: ada ${n - 1} unit, ${n - 1}! = ${num(f(n - 1))} cara. Keduanya bisa bertukar tempat, dikali 2 = ${num(x)}.`, d: { n } };
    }],
  };

  const TOPIK = { deret: 'Deret angka', hitung: 'Hitung cepat', aljabar: 'Aljabar', banding: 'Perbandingan X dan Y', cerita: 'Soal cerita', geo: 'Geometri', data: 'Peluang dan data' };
  // Bagian tes: nama dan daftar topiknya
  const BAGIAN = { numerik: { nama: 'Numerik', topik: Object.keys(TOPIK) } };
  const tambah = (b, nama, topik, templat) => { BAGIAN[b] = { nama, topik: Object.keys(topik) }; Object.assign(TOPIK, topik); Object.assign(T, templat); };

  const buat = id => {
    const [t, lv, f] = T[id], r = f();
    let c = r.c, a = r.a;
    if (a === undefined) { const b = c[0]; c = shuf(c); a = c.indexOf(b); }
    return { id, t, lv, q: r.q, p: r.p, s: r.s, xy: r.xy, fig: r.fig, c: [...c], a, ex: r.ex, d: r.d };
  };
  // Ambil soal acak; hindari templat yang baru saja keluar.
  const ambil = (t, lv, baru = []) => {
    const ids = Object.keys(T).filter(k => (!t || T[k][0] === t) && (!lv || T[k][1] === lv)), segar = ids.filter(k => !baru.includes(k));
    return buat(pick(segar.length ? segar : ids));
  };
  return { T, TOPIK, BAGIAN, tambah, buat, ambil, pick, num, alat: { ri, pick, shuf, sampai, dek } };
})();
if (typeof module !== 'undefined') module.exports = SOAL;
