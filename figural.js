// Soal figural: gambar dibuat dari daftar elemen pada bidang 100 x 100. Dimuat setelah soal.js.
// ['p', isi, x, y, ...] segi banyak; ['o', isi, x, y, r] lingkaran; ['g', 0, x, y, ...] garis; ['t', 0, x, y, huruf]
// isi: 0 kosong, 1 penuh, 2 abu-abu
{
const { ri, pick, shuf, sampai, dek } = SOAL.alat;
const bulat = x => Math.round(x * 10) / 10;
const ubah = (G, f) => G.map(e => {
  if (e[0] === 'o' || e[0] === 't') return [e[0], e[1], ...f(e[2], e[3]).map(bulat), e[4]];
  const o = [e[0], e[1]]; for (let i = 2; i < e.length; i += 2) o.push(...f(e[i], e[i + 1]).map(bulat)); return o;
});
// Sudut positif = searah jarum jam (sumbu y ke bawah)
const putar = (G, d) => { const c = Math.cos(d * Math.PI / 180), s = Math.sin(d * Math.PI / 180); return ubah(G, (x, y) => [50 + (x - 50) * c - (y - 50) * s, 50 + (x - 50) * s + (y - 50) * c]); };
const cermin = G => ubah(G, (x, y) => [100 - x, y]), balik = G => ubah(G, (x, y) => [x, 100 - y]);
const segi = (n, r, rot = 0, x = 50, y = 50) => [...Array(n)].flatMap((_, i) => { const t = (rot + 360 / n * i) * Math.PI / 180; return [bulat(x + r * Math.sin(t)), bulat(y - r * Math.cos(t))]; });
const BANGUN = { o: 'lingkaran', s: 'segitiga', k: 'persegi', w: 'belah ketupat', l: 'segi lima', n: 'segi enam', t: 'bintang' }, NB = Object.keys(BANGUN), NK = ['o', 's', 'k', 'w', 't']; // NK: tetap mudah dibedakan saat kecil
const bangun = (j, r, isi, x = 50, y = 50) => j === 'o' ? ['o', isi, x, y, bulat(r * .92)] : j === 't' ? ['p', isi, ...[...Array(10)].flatMap((_, i) => { const t = 36 * i * Math.PI / 180, q = i % 2 ? r * .56 : r * 1.14; return [bulat(x + q * Math.sin(t)), bulat(y - q * Math.cos(t))]; })]
  : ['p', isi, ...(j === 's' ? segi(3, r * 1.18, 0, x, y + r * .16) : j === 'k' ? segi(4, r * 1.3, 45, x, y) : j === 'w' ? segi(4, r * 1.15, 0, x, y) : segi(j === 'l' ? 5 : 6, r * 1.05, 0, x, y))];
// Bentuk luar dengan bentuk kecil di dalamnya
const isian = (a, b, i, j) => [bangun(a, 38, i), bangun(b, a === 's' || a === 't' ? 16 : 20, j, 50, a === 's' ? 56 : 50)];
// Tanda visual sebuah gambar, untuk menolak pilihan kembar
const kunci = G => G.map(e => { if (e[0] === 'o' || e[0] === 't') return [e[0], e[1], ...e.slice(2).map(v => typeof v === 'number' ? Math.round(v / 2) : v)].join(); const t = []; for (let i = 2; i < e.length; i += 2) t.push(Math.round(e[i] / 2) + '_' + Math.round(e[i + 1] / 2)); return e[0] + e[1] + t.sort().join(); }).sort().join('|');
const pilih = (benar, lain) => { const out = [benar], K = new Set([kunci(benar)]); for (const g of lain) { const k = kunci(g); if (out.length < 5 && !K.has(k)) { K.add(k); out.push(g); } } if (out.length < 5) throw Error('pilihan kurang'); return out.map(g => ({ g })); };
const deret = r => ({ k: 'sel', t: 'deret', r }), arah = d => d > 0 ? 'searah jarum jam' : 'berlawanan arah jarum jam';
const DERET = 'Gambar yang tepat untuk melanjutkan deret ini adalah', SUDUT = [0, 45, 90, 135, 180, 225, 270, 315];

// Bangun tanpa simetri: putaran dan cerminnya selalu tampak berbeda. f = isi utama
const KIRAL = [
  f => [['g', 0, 38, 90, 38, 12], ['p', f, 38, 12, 80, 28, 38, 44]],
  f => [['p', f, 30, 12, 50, 12, 50, 66, 78, 66, 78, 86, 30, 86]],
  f => [['p', f, 30, 12, 76, 12, 76, 30, 48, 30, 48, 88, 30, 88]],
  f => [['g', 0, 50, 90, 50, 24], ['p', f, 50, 8, 74, 38, 50, 38], ['o', f, 32, 76, 9]],
  f => [['p', 0, 20, 20, 80, 20, 80, 80, 20, 80], ['p', f, 20, 20, 80, 20, 20, 56]],
  f => [['p', f, 50, 10, 82, 62, 50, 62], ['g', 0, 50, 62, 50, 90, 26, 90]],
  f => [['g', 0, 30, 88, 30, 14, 74, 14], ['g', 0, 30, 48, 58, 48], ['o', f, 74, 26, 11]],
  f => [['p', 0, 26, 30, 74, 30, 74, 86, 26, 86], ['p', f, 26, 30, 74, 30, 26, 10]],
];
const kiral = (n = 1, dari = KIRAL) => { const L = shuf(dari); return n === 1 ? L[0] : L.slice(0, n); };
const POLOS = KIRAL.filter((_, i) => i !== 4 && i !== 7); // tanpa bingkai: jelas bagian mana yang diisi

// Kisi 3 x 3; sel bernomor 0-8 dari kiri atas
const RUSUK = [0, 1, 2, 5, 8, 7, 6, 3]; // keliling, searah jarum jam
const kisi = isi => { const a = 14, u = 24, k = (i, v) => { const x = a + i % 3 * u, y = a + Math.floor(i / 3) * u; return v === 'o' ? ['o', 1, x + 12, y + 12, 7] : ['p', v, x, y, x + u, y, x + u, y + u, x, y + u]; }; return [['p', 0, 14, 14, 86, 14, 86, 86, 14, 86], ...isi.map(([i, v]) => k(i, v)), ['g', 0, 38, 14, 38, 86], ['g', 0, 62, 14, 62, 86], ['g', 0, 14, 38, 86, 38], ['g', 0, 14, 62, 86, 62]]; };
const polaKisi = () => sampai(() => { const g = kisi(shuf([0, 1, 2, 3, 4, 5, 6, 7, 8]).slice(0, pick([3, 4])).map(i => [i, 1])); return new Set([0, 90, 180, 270].flatMap(d => [kunci(putar(g, d)), kunci(putar(cermin(g), d))])).size === 8 && g; });
const D8 = g => [0, 90, 180, 270].flatMap(d => [putar(g, d), putar(cermin(g), d)]);

const T = {
  /* ---------- Deret gambar ---------- */
  r1: ['fseri', 1, () => {
    const b = kiral()(1), s = pick([45, -45, 90, -90]), a = pick(SUDUT), G = [0, 1, 2, 3, 4].map(i => putar(b, a + s * i));
    return { q: DERET, fig: deret([...G.slice(0, 4), null]), c: pilih(G[4], shuf(SUDUT).map(d => putar(b, d))), ex: `Setiap langkah, gambar berputar ${Math.abs(s)}° ${arah(s)}.` };
  }],
  r2: ['fseri', 1, () => {
    const [a, k] = pick([[1, 1], [2, 1], [3, 1], [1, 2], [8, -1], [9, -1], [7, -1], [9, -2]]), g = n => [['p', 0, 12, 12, 88, 12, 88, 88, 12, 88], ...[...Array(n)].map((_, i) => ['o', 1, 28 + i % 3 * 22, 28 + Math.floor(i / 3) * 22, 7])], x = a + 4 * k;
    return { q: DERET, fig: deret([0, 1, 2, 3].map(i => g(a + i * k)).concat([null])), c: pilih(g(x), shuf([1, 2, 3, 4, 5, 6, 7, 8, 9]).sort((u, v) => Math.abs(u - x) - Math.abs(v - x)).map(g)), ex: `Jumlah titik ${k > 0 ? 'bertambah' : 'berkurang'} ${Math.abs(k)} setiap langkah: ${[0, 1, 2, 3].map(i => a + i * k).join(', ')}, lalu ${x}.` };
  }],
  r3: ['fseri', 1, () => {
    const s = pick([1, -1, 2, -2, 3, -3]), a = ri(0, 7), P = [[26, 26], [50, 26], [74, 26], [74, 50], [74, 74], [50, 74], [26, 74], [26, 50]], g = i => [['p', 0, 12, 12, 88, 12, 88, 88, 12, 88], ['o', 1, ...P[((i % 8) + 8) % 8], 9]];
    return { q: DERET, fig: deret([0, 1, 2, 3].map(i => g(a + s * i)).concat([null])), c: pilih(g(a + 4 * s), shuf([...Array(8).keys()]).map(g)), ex: `Titik bergerak ${Math.abs(s)} posisi ${arah(s)} setiap langkah. Posisinya ada delapan: empat sudut dan empat tengah sisi.` };
  }],
  r4: ['fseri', 2, () => {
    const [s, t] = sampai(() => { const v = [pick([1, -1, 2, -2]), pick([1, -1, 2, -2, 3, -3])]; return v[0] !== v[1] && v; }), a = ri(0, 7), b = ri(0, 7);
    const g = (u, v) => [['o', 0, 50, 50, 40], ...putar([['g', 0, 50, 50, 50, 12]], u * 45), ...putar([['g', 0, 50, 50, 50, 32], ['o', 1, 50, 28, 7]], v * 45)], u = a + 4 * s, v = b + 4 * t;
    return { q: DERET, fig: deret([0, 1, 2, 3].map(i => g(a + s * i, b + t * i)).concat([null])), c: pilih(g(u, v), shuf([[u + s, v], [u, v + t], [u - s, v], [u, v - t], [u + s, v + t], [u + 4, v], [u, v + 4]]).map(x => g(...x))), ex: `Jarum panjang berputar ${Math.abs(s) * 45}° ${arah(s)}, jarum pendek bertitik berputar ${Math.abs(t) * 45}° ${arah(t)}. Ikuti satu jarum dulu untuk mencoret pilihan.` };
  }],
  r5: ['fseri', 2, () => {
    const m = i => RUSUK[((i % 8) + 8) % 8], v = sampai(() => { const v = { a: ri(0, 7), b: ri(0, 7), s: pick([1, -1, 2, -2]), t: pick([1, -1, 2, -2, 3]) }; return v.s !== v.t && [0, 1, 2, 3, 4].every(i => m(v.a + v.s * i) !== m(v.b + v.t * i)) && v; }), { a, b, s, t } = v;
    const g = (u, w) => kisi([[m(u), 1], [m(w), 2]]), u = a + 4 * s, w = b + 4 * t, lain = shuf([...Array(64).keys()]).map(k => [k >> 3, k & 7]).filter(([x, y]) => x !== y), dekat = lain.filter(([x, y]) => (m(x) === m(u)) !== (m(y) === m(w)));
    return { q: DERET, fig: deret([0, 1, 2, 3].map(i => g(a + s * i, b + t * i)).concat([null])), c: pilih(g(u, w), dekat.map(x => g(...x))), ex: `Kotak penuh bergeser ${Math.abs(s)} kotak ${arah(s)} di tepi kisi. Kotak abu-abu bergeser ${Math.abs(t)} kotak ${arah(t)}.` };
  }],
  r6: ['fseri', 2, () => {
    const J = shuf(NB).slice(0, 3), f = ri(0, 1), g = (j, i) => [bangun(j, 34, i)], sel = i => g(J[i % 3], (i + f) % 2), x = 5;
    return { q: DERET, fig: deret([0, 1, 2, 3, 4].map(sel).concat([null])), c: pilih(sel(x), [g(J[2], 1 - (x + f) % 2), ...shuf([g(J[0], 0), g(J[0], 1), g(J[1], 0), g(J[1], 1)])]), ex: `Bentuknya berulang tiap tiga gambar: ${J.map(j => BANGUN[j]).join(', ')}. Isinya bergantian penuh dan kosong.` };
  }],
  r7: ['fseri', 3, () => {
    const J = shuf(NK).slice(0, 3), f = ri(0, 1), a = ri(0, 7), s = pick([1, -1, 2, -2, 3, -3]), g = (j, i, p) => [bangun(j, 26, i), ...putar([['o', 1, 50, 9, 6]], p * 45)], sel = i => g(J[i % 3], (i + f) % 2, a + s * i), x = 5, i = (x + f) % 2, p = a + s * x;
    return { q: DERET, fig: deret([0, 1, 2, 3, 4].map(sel).concat([null])), c: pilih(sel(x), shuf([g(J[2], 1 - i, p), g(J[2], i, p + s), g(J[2], i, p - s), g(J[0], i, p), g(J[1], i, p), g(J[2], 1 - i, p + s)])), ex: `Ada tiga aturan: bentuk berulang tiap tiga gambar (${J.map(j => BANGUN[j]).join(', ')}), isinya bergantian penuh dan kosong, dan titik bergeser ${Math.abs(s) * 45}° ${arah(s)}.` };
  }],
  r8: ['fseri', 3, () => {
    const b = kiral()(1), [s, k] = pick([[45, 45], [90, 45], [45, 90]]), t = pick([1, -1]), a = pick(SUDUT), L = [0, 1, 2, 3].map(i => s + k * i), A = [a]; L.forEach(l => A.push(A.at(-1) + t * l));
    return { q: DERET, fig: deret([...A.slice(0, 4).map(d => putar(b, d)), null]), c: pilih(putar(b, A[4]), shuf([A[3] + t * L[2], A[4] + 180, A[4] + 90, A[4] - 90, A[4] + 45, A[4] - 45]).map(d => putar(b, d))), ex: `Putarannya ${arah(t)} dan selalu bertambah ${k}°: ${L.slice(0, 3).join('°, ')}°, lalu ${L[3]}°.` };
  }],
  r9: ['fseri', 3, () => {
    const m = i => RUSUK[((i % 8) + 8) % 8], v = sampai(() => { const v = { a: [ri(0, 7), ri(0, 7), ri(0, 7)], s: [pick([1, -1]), pick([2, -2]), pick([1, -1, 3, -3])] }; return [0, 1, 2, 3, 4].every(i => new Set([0, 1, 2].map(k => m(v.a[k] + v.s[k] * i))).size === 3) && v; }), { a, s } = v;
    const g = P => kisi([[m(P[0]), 1], [m(P[1]), 2], [m(P[2]), 'o']]), di = i => [0, 1, 2].map(k => a[k] + s[k] * i), X = di(4);
    const lain = shuf([0, 1, 2].flatMap(k => [1, 2, 3, 4, 5, 6, 7].map(d => X.map((x, i) => i === k ? x + d : x)))).filter(P => new Set(P.map(m)).size === 3);
    return { q: DERET, fig: deret([0, 1, 2, 3].map(i => g(di(i))).concat([null])), c: pilih(g(X), lain.map(g)), ex: `Tiga benda bergerak di tepi kisi: kotak penuh ${Math.abs(s[0])} langkah ${arah(s[0])}, kotak abu-abu ${Math.abs(s[1])} langkah ${arah(s[1])}, dan titik ${Math.abs(s[2])} langkah ${arah(s[2])}.` };
  }],

  /* ---------- Analogi gambar ---------- */
  n1: ['fanal', 1, () => {
    const [f, h] = kiral(2), A = putar(f(1), pick([0, 90, 180, 270])), C = putar(h(1), pick([0, 90, 180, 270])), d = pick([90, -90, 180]);
    return { ...anal(A, putar(A, d), C), c: pilih(putar(C, d), [putar(C, -d), ...shuf([C, cermin(C), balik(C), putar(C, d + 90), putar(cermin(C), 90)])]), ex: `Gambar pertama diputar ${d === 180 ? '180°' : `90° ${arah(d)}`}. Lakukan hal yang sama pada gambar ketiga.` };
  }],
  n2: ['fanal', 1, () => {
    const [a, b, c, d, e] = shuf(NK), i = ri(0, 1), g = (u, v, k) => isian(u, v, k, 1 - k);
    return { ...anal(g(a, b, i), g(a, b, 1 - i), g(c, d, i)), c: pilih(g(c, d, 1 - i), shuf([g(c, d, i), g(d, c, 1 - i), g(d, c, i), g(c, e, 1 - i), g(c, c, 1 - i)])), ex: 'Bentuknya tetap, isinya ditukar: yang penuh menjadi kosong, yang kosong menjadi penuh.' };
  }],
  n3: ['fanal', 2, () => {
    const [a, b, c, d, e] = shuf(NK), g = (u, v, k = 0) => isian(u, v, k, 1 - k);
    return { ...anal(g(a, b), g(b, a), g(c, d)), c: pilih(g(d, c), shuf([g(c, d), g(d, c, 1), g(d, d), g(c, c), g(d, e), g(c, d, 1)])), ex: `Bentuk luar dan bentuk dalam bertukar tempat. Jadi ${BANGUN[d]} di luar dan ${BANGUN[c]} penuh di dalam.` };
  }],
  n4: ['fanal', 2, () => {
    const [f, h] = kiral(2, POLOS), i = ri(0, 1), p = pick([0, 90, 180, 270]), r = pick([0, 90, 180, 270]), d = pick([90, -90, 180]), C = k => putar(h(k), r);
    return { ...anal(putar(f(i), p), putar(f(1 - i), p + d), C(i)), c: pilih(putar(C(1 - i), d), shuf([putar(C(i), d), putar(C(1 - i), -d), C(1 - i), putar(cermin(C(1 - i)), d), putar(C(1 - i), d + 90)])), ex: `Ada dua perubahan: gambar diputar ${d === 180 ? '180°' : `90° ${arah(d)}`}, dan isinya berubah dari ${i ? 'penuh menjadi kosong' : 'kosong menjadi penuh'}.` };
  }],
  n5: ['fanal', 2, () => {
    const [f, h] = kiral(2), A = putar(f(1), pick([0, 90, 180, 270])), C = putar(h(1), pick([0, 90, 180, 270])), v = Math.random() < .5, m = v ? cermin : balik;
    return { ...anal(A, m(A), C), c: pilih(m(C), shuf([(v ? balik : cermin)(C), putar(C, 180), putar(C, 90), putar(C, -90), C])), ex: `Gambar pertama dicerminkan ${v ? 'kiri-kanan' : 'atas-bawah'}, bukan diputar. Cerminkan juga gambar ketiga.` };
  }],
  n6: ['fanal', 3, () => {
    const [a, b, c, d] = shuf(NK), i = ri(0, 1), g = (u, v, k) => isian(u, v, k, 1 - k);
    return { ...anal(g(a, b, i), g(b, a, 1 - i), g(c, d, i)), c: pilih(g(d, c, 1 - i), shuf([g(d, c, i), g(c, d, 1 - i), g(c, d, i), g(d, d, 1 - i), g(c, c, 1 - i)])), ex: `Dua perubahan sekaligus: bentuk luar dan dalam bertukar tempat, lalu isinya juga ditukar. Jadi ${BANGUN[d]} ${i ? 'kosong' : 'penuh'} di luar, ${BANGUN[c]} ${i ? 'penuh' : 'kosong'} di dalam.` };
  }],
  n7: ['fanal', 3, () => {
    const [f, h] = kiral(2), A = putar(f(1), pick([0, 90, 180, 270])), C = putar(h(1), pick([0, 90, 180, 270])), d = pick([90, -90]), m = g => cermin(putar(g, d));
    return { ...anal(A, m(A), C), c: pilih(m(C), shuf([putar(cermin(C), d), putar(C, d), putar(C, -d), cermin(C), balik(C), putar(C, 180)])), ex: `Gambar pertama diputar 90° ${arah(d)}, lalu dicerminkan kiri-kanan. Kerjakan dua langkah itu berurutan pada gambar ketiga.` };
  }],

  /* ---------- Matriks gambar ---------- */
  m1: ['fmat', 1, () => {
    const J = shuf(NB).slice(0, 3), I = shuf([0, 1, 2]), g = (r, k) => [bangun(J[r], 34, I[k])], N = ['kosong', 'penuh', 'abu-abu'];
    return { ...mat(g), c: pilih(g(2, 2), shuf([g(2, 0), g(2, 1), g(0, 2), g(1, 2), g(0, 0)])), ex: `Setiap baris memakai satu bentuk, setiap kolom memakai satu isian. Baris ketiga ${BANGUN[J[2]]}, kolom ketiga ${N[I[2]]}.` };
  }],
  m2: ['fmat', 1, () => {
    const J = shuf(NK).slice(0, 3), t = pick([1, -1]), i = ri(0, 1), P = { 1: [[50, 50]], 2: [[28, 50], [72, 50]], 3: [[50, 28], [28, 70], [72, 70]], 4: [[28, 28], [72, 28], [28, 72], [72, 72]] }, n = k => t > 0 ? k + 1 : 3 - k, h = (j, m) => P[m].map(([x, y]) => bangun(j, 17, i, x, y)), g = (r, k) => h(J[r], n(k));
    return { ...mat(g), c: pilih(g(2, 2), shuf([g(2, 0), g(2, 1), g(0, 2), g(1, 2), h(J[2], 4)])), ex: `Setiap baris memakai satu bentuk, dan jumlahnya ${t > 0 ? 'bertambah' : 'berkurang'} satu dari kiri ke kanan. Jadi ${n(2)} ${BANGUN[J[2]]}.` };
  }],
  m3: ['fmat', 2, () => {
    const J = shuf(NB).slice(0, 3), I = shuf([0, 1, 2]), t = pick([1, 2]), g = (r, k) => [bangun(J[(k + t * r) % 3], 34, I[(k + (3 - t) * r) % 3])], h = (a, b) => [bangun(J[a], 34, I[b])], x = (2 + 2 * t) % 3, y = (2 + 2 * (3 - t)) % 3, N = ['kosong', 'penuh', 'abu-abu'];
    return { ...mat(g), c: pilih(g(2, 2), shuf([h(x, (y + 1) % 3), h(x, (y + 2) % 3), h((x + 1) % 3, y), h((x + 2) % 3, y), h((x + 1) % 3, (y + 1) % 3)])), ex: `Setiap baris memuat ketiga bentuk dan ketiga isian, masing-masing sekali. Baris ketiga belum punya ${BANGUN[J[x]]} dan belum punya isian ${N[I[y]]}.` };
  }],
  m4: ['fmat', 2, () => {
    const F = kiral(3), d = pick([45, -45, 90, -90]), A = [0, 1, 2].map(() => pick([0, 90, 180, 270])), g = (r, k) => putar(F[r](1), A[r] + d * k), x = g(2, 2);
    return { ...mat(g), c: pilih(x, shuf([putar(x, d), putar(x, -d), putar(x, 180), cermin(x), putar(cermin(x), d)])), ex: `Pada setiap baris, gambar berputar ${Math.abs(d)}° ${arah(d)} dari satu kolom ke kolom berikutnya.` };
  }],
  m5: ['fmat', 3, () => garis(true)],
  m6: ['fmat', 2, () => garis(false)],
  m7: ['fmat', 3, () => {
    const J = shuf(NB).slice(0, 3), K = shuf(['t', 's', 'k']), t = pick([1, 2]), F = shuf([0, 1, 2]).map(v => v === 2 ? 2 : v), h = (a, b, f) => isian(J[a], K[b], f, f === 1 ? 0 : 1), g = (r, k) => h((k + t * r) % 3, (k + (3 - t) * r) % 3, F[k]), x = (2 + 2 * t) % 3, y = (2 + 2 * (3 - t)) % 3;
    return { ...mat(g), c: pilih(g(2, 2), shuf([h(x, y, F[0]), h(x, y, F[1]), h(x, (y + 1) % 3, F[2]), h((x + 1) % 3, y, F[2]), h((x + 2) % 3, y, F[2]), h(x, (y + 2) % 3, F[2])])), ex: `Periksa satu per satu. Bentuk luar: setiap baris memuat ketiganya, yang belum ada ${BANGUN[J[x]]}. Bentuk dalam: yang belum ada ${BANGUN[K[y]]}. Isian mengikuti kolom, jadi bentuk luar ${['kosong', 'penuh', 'abu-abu'][F[2]]}.` };
  }],

  /* ---------- Gambar yang berbeda ---------- */
  o1: ['fbeda', 1, () => {
    const J = shuf(NK), x = pick(NK.filter(j => j !== J[0])), i = ri(0, 1), g = (a, b) => isian(a, b, i ? 2 : 0, 1);
    return { ...beda, c: pilih(g(J[0], x), J.slice(1).map(j => g(j, j))), ex: `Pada empat gambar, bentuk dalam sama dengan bentuk luarnya. Pada jawaban ini, di dalam ${BANGUN[J[0]]} ada ${BANGUN[x]}.` };
  }],
  o4: ['fbeda', 1, () => {
    const J = shuf(NB).slice(0, 5), luar = () => pick([[13, 13], [87, 13], [13, 87], [87, 87]]), g = (j, d) => [bangun(j, 34, 0), ['o', 1, ...(d ? [50 + ri(-6, 6), 52 + ri(-5, 6)] : luar()), 6]], t = Math.random() < .5;
    return { ...beda, c: pilih(g(J[0], !t), J.slice(1).map(j => g(j, t))), ex: `Pada empat gambar, titik berada di ${t ? 'dalam' : 'luar'} bangun. Hanya satu yang titiknya di ${t ? 'luar' : 'dalam'}.` };
  }],
  o2: ['fbeda', 2, () => {
    const N = shuf([3, 4, 5, 6]), n = N[0], m = n + pick(n === 3 ? [1] : [1, -1]), g = (n, m, rot) => [['p', 0, ...segi(n, 44, rot, 50, n === 3 ? 58 : 50)], ...[...Array(m)].map((_, i) => ['o', 1, bulat(50 + (m === 1 ? 0 : 15) * Math.sin(2 * Math.PI * i / m)), bulat((n === 3 ? 60 : 50) - 15 * Math.cos(2 * Math.PI * i / m)), 4.5])];
    return { ...beda, c: pilih(g(n, m, n === 4 ? 45 : 0), [...N.slice(1).map(k => g(k, k, k === 4 ? 45 : 0)), n === 4 ? g(5, 5, 36) : g(4, 4, 0)]), ex: `Jumlah titik seharusnya sama dengan jumlah sisi. Bangun ini bersisi ${n}, tetapi titiknya ${m}.` };
  }],
  o3: ['fbeda', 2, () => {
    const b = kiral()(1), S = shuf(SUDUT.filter(d => d % 90 === 0)), x = putar(cermin(b), pick(SUDUT.filter(d => d % 90 === 0)));
    return { ...beda, c: pilih(x, S.map(d => putar(b, d))), ex: 'Empat gambar adalah bangun yang sama dan hanya diputar. Jawaban ini adalah cerminannya, jadi tidak bisa disamakan dengan memutar.' };
  }],
  o5: ['fbeda', 3, () => {
    const b = polaKisi(), x = putar(cermin(b), pick([0, 90, 180, 270]));
    return { ...beda, c: pilih(x, shuf([0, 90, 180, 270]).map(d => putar(b, d))), ex: 'Empat kisi adalah pola yang sama dan hanya diputar. Jawaban ini adalah pola cerminnya. Pilih satu sudut yang khas, lalu ikuti urutan kotaknya searah jarum jam.' };
  }],
  o6: ['fbeda', 3, () => {
    const g = (b, w) => shuf([...Array(9).keys()]).slice(0, b + w).map((p, i) => i < b ? ['o', 1, 22 + p % 3 * 28, 22 + Math.floor(p / 3) * 28, 9] : bangun('k', 9, 0, 22 + p % 3 * 28, 22 + Math.floor(p / 3) * 28)), w = pick([2, 3]);
    return { ...beda, c: pilih(g(w, w), shuf([1, 2, 3, 4]).map(k => g(k + 1, k))), ex: `Pada empat gambar, jumlah titik selalu satu lebih banyak dari jumlah kotak. Di sini keduanya sama, masing-masing ${w}.` };
  }],

  /* ---------- Rotasi dan cermin ---------- */
  t1: ['fputar', 1, () => {
    const b = putar(kiral()(1), pick([0, 90, 180, 270])), d = pick([90, -90, 180]);
    return { q: `Gambar ini diputar ${d === 180 ? '180°' : `90° ${arah(d)}`}. Hasilnya adalah`, fig: satu(b), c: pilih(putar(b, d), [putar(b, -d), ...shuf([cermin(b), balik(b), putar(b, d + 90), putar(cermin(b), 90), b])]), ex: d === 180 ? 'Putaran 180° membuat bagian atas pindah ke bawah dan kiri pindah ke kanan sekaligus. Kalau hanya salah satu yang berubah, itu cermin.' : `Pada putaran 90° ${arah(d)}, bagian atas gambar pindah ke ${d > 0 ? 'kanan' : 'kiri'}.`, d: { op: [d] } };
  }],
  t2: ['fputar', 1, () => {
    const b = putar(kiral()(1), pick([0, 90, 180, 270])), v = Math.random() < .6;
    return { q: `Cermin diletakkan di ${v ? 'sebelah kanan' : 'bawah'} gambar ini. Bayangannya adalah`, fig: { ...satu(b), m: v ? 'v' : 'h' }, c: pilih((v ? cermin : balik)(b), shuf([(v ? balik : cermin)(b), putar(b, 180), putar(b, 90), putar(b, -90), b])), ex: v ? 'Cermin di samping menukar kiri dan kanan. Atas dan bawah tetap.' : 'Cermin di bawah menukar atas dan bawah. Kiri dan kanan tetap.', d: { op: [v ? 'v' : 'h'] } };
  }],
  t3: ['fputar', 2, () => {
    const b = polaKisi(), d = pick([90, -90, 180]), x = putar(b, d);
    return { q: `Kisi ini diputar ${d === 180 ? '180°' : `90° ${arah(d)}`}. Hasilnya adalah`, fig: satu(b), c: pilih(x, shuf(D8(b))), ex: d === 180 ? 'Baris atas pindah ke bawah dan urutannya terbalik. Cukup periksa satu baris untuk mencoret pilihan.' : `Baris atas menjadi kolom ${d > 0 ? 'kanan' : 'kiri'}, dibaca dari ${d > 0 ? 'atas ke bawah' : 'bawah ke atas'}. Cukup periksa satu baris untuk mencoret pilihan.`, d: { op: [d] } };
  }],
  t4: ['fputar', 2, () => {
    const b = putar(kiral()(1), pick(SUDUT)), d = pick(SUDUT.slice(1));
    return { q: 'Gambar mana yang sama dengan gambar ini setelah diputar?', fig: satu(b), c: pilih(putar(b, d), shuf(SUDUT).map(a => putar(cermin(b), a))), ex: 'Empat pilihan lain adalah cerminannya. Bayangkan gambarnya diputar sampai tegak, lalu cek apakah bagian yang menonjol ada di sisi yang sama.', d: {} };
  }],
  t5: ['fputar', 3, () => {
    const b = putar(kiral()(1), pick([0, 90, 180, 270])), d = pick([90, -90]), v = Math.random() < .5, m = v ? cermin : balik, x = m(putar(b, d));
    return { q: `Gambar ini diputar 90° ${arah(d)}, lalu dicerminkan ${v ? 'kiri-kanan' : 'atas-bawah'}. Hasilnya adalah`, fig: satu(b), c: pilih(x, shuf([putar(m(b), d), putar(b, d), putar(b, -d), m(b), putar(b, 180), putar(x, 90)])), ex: `Kerjakan berurutan. Setelah diputar, bagian atas ada di ${d > 0 ? 'kanan' : 'kiri'}. Setelah dicerminkan ${v ? `kiri-kanan, bagian itu pindah ke ${d > 0 ? 'kiri' : 'kanan'}` : `atas-bawah, bagian itu tetap di ${d > 0 ? 'kanan' : 'kiri'}`}.`, d: { op: [d, v ? 'v' : 'h'] } };
  }],
  t6: ['fputar', 3, () => {
    const b = polaKisi();
    return { q: 'Kisi mana yang sama dengan kisi ini setelah diputar?', fig: satu(b), c: pilih(putar(b, pick([90, 180, 270])), shuf([0, 90, 180, 270]).map(a => putar(cermin(b), a))), ex: 'Empat pilihan lain adalah pola cerminnya. Urutkan kotak penuh searah jarum jam dari satu sudut, lalu cari kisi dengan urutan yang sama.', d: {} };
  }],

  /* ---------- Jaring-jaring kubus ---------- */
  k1: ['fkubus', 1, () => hadap(JARING.slice(0, 6))],
  k2: ['fkubus', 2, () => hadap(JARING.slice(6))],
  k3: ['fkubus', 3, () => {
    const ok = acak(dek('jaring', JARING)), K = new Set(JARING.map(bentukDasar)), lain = [], ada = new Set();
    while (lain.length < 4) {
      const s = [[0, 0]]; while (s.length < 6) { const [x, y] = pick(s), [a, b] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); if (!s.some(p => p[0] === x + a && p[1] === y + b)) s.push([x + a, y + b]); }
      const w = Math.max(...s.map(p => p[0])) - Math.min(...s.map(p => p[0])), h = Math.max(...s.map(p => p[1])) - Math.min(...s.map(p => p[1])), k = bentukDasar(s);
      if (w < 4 && h < 4 && w + h > 3 && !K.has(k) && !ada.has(k)) { ada.add(k); lain.push(s); }
    }
    return { q: 'Jaring-jaring mana yang bisa dilipat menjadi kubus tertutup?', c: pilih(gbrJaring(ok), lain.map(s => gbrJaring(s))), ex: 'Hanya jawaban ini yang keenam kotaknya menempati enam sisi berbeda. Pada pilihan lain, ada dua kotak yang bertumpuk saat dilipat. Tanda cepat: jaring dengan blok 2 × 2 atau lima kotak sebaris pasti gagal.' };
  }],
};
const beda = { q: 'Gambar yang berbeda dari yang lain adalah' };
const satu = g => ({ k: 'sel', t: 'satu', r: [g] });
const anal = (A, B, C) => ({ q: 'Gambar pertama berubah menjadi gambar kedua. Dengan cara yang sama, gambar ketiga menjadi', fig: { k: 'sel', t: 'analogi', r: [A, B, C, null] } });
const mat = g => ({ q: 'Gambar yang tepat untuk mengisi kotak kosong adalah', fig: { k: 'sel', t: 'matriks', r: [0, 1, 2].flatMap(r => [0, 1, 2].map(k => r === 2 && k === 2 ? null : g(r, k))) } });
// Matriks garis: kolom ketiga = gabungan (atau selisih) dua kolom pertama
const RUAS = [[14, 14, 86, 14], [86, 14, 86, 86], [14, 86, 86, 86], [14, 14, 14, 86], [14, 14, 86, 86], [86, 14, 14, 86], [50, 14, 50, 86], [14, 50, 86, 50]];
const garis = xor => {
  const g = m => RUAS.filter((_, i) => m >> i & 1).map(r => ['g', 0, ...r]), n = m => { let k = 0; for (; m; m &= m - 1) k++; return k; }, op = (a, b) => xor ? a ^ b : a | b;
  const B = sampai(() => { const B = [0, 1, 2].map(() => [ri(1, 255), ri(1, 255)]); return B.every(([a, b]) => n(a) >= 2 && n(a) <= 4 && n(b) >= 2 && n(b) <= 4 && a !== b && (xor ? n(a & b) >= 1 && n(a ^ b) >= 2 : n(a | b) >= 4 && n(a & b) <= 1)) && new Set(B.flat()).size === 6 && (B[0][0] & B[0][1] || B[1][0] & B[1][1]) && B; }), [a, b] = B[2], x = op(a, b);
  const lain = [...new Set([xor ? a | b : a ^ b, a & b, a, b, ...RUAS.map((_, i) => x ^ 1 << i)])].filter(m => m && m !== x);
  return { ...mat((r, k) => g(k === 2 ? op(...B[r]) : B[r][k])), c: pilih(g(x), [...lain.slice(0, 1), ...shuf(lain.slice(1))].map(g)), ex: xor ? 'Tumpuk gambar kolom pertama dan kedua. Garis yang ada di keduanya hilang, garis yang hanya ada di salah satunya tetap.' : 'Tumpuk gambar kolom pertama dan kedua. Semua garisnya muncul di kolom ketiga.' };
};
const baris4 = [[0, 1], [1, 1], [2, 1], [3, 1]];
const JARING = [...[[0, 0], [0, 1], [0, 2], [0, 3], [1, 1], [1, 2]].map(([a, b]) => [...baris4, [a, 0], [b, 2]]), ...[1, 2, 3].map(b => [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [b, 2]]), [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]]];
const semuaArah = s => [0, 1, 2, 3, 4, 5, 6, 7].map(k => s.map(([x, y]) => { if (k & 4) x = -x; for (let i = 0; i < (k & 3); i++) [x, y] = [-y, x]; return [x, y]; }));
const rapat = s => { const a = Math.min(...s.map(p => p[0])), b = Math.min(...s.map(p => p[1])); return s.map(([x, y]) => [x - a, y - b]); };
const bentukDasar = s => semuaArah(s).map(t => rapat(t).map(p => p.join()).sort().join(' ')).sort()[0], acak = s => rapat(pick(semuaArah(s)));
const gbrJaring = (s, H) => { s = rapat(s); const w = Math.max(...s.map(p => p[0])) + 1, h = Math.max(...s.map(p => p[1])) + 1, u = Math.min(22, 92 / Math.max(w, h)), a = 50 - w * u / 2, b = 50 - h * u / 2; return s.flatMap(([x, y], i) => { const X = a + x * u, Y = b + y * u; return [['p', H ? 0 : 2, ...[X, Y, X + u, Y, X + u, Y + u, X, Y + u].map(bulat)], ...(H ? [['t', 0, bulat(X + u / 2), bulat(Y + u / 2), H[i]]] : [])]; }); };
// Lipat jaring: arah hadap tiap kotak didapat dengan menggulirkan kubus dari kotak pertama
const lipat = s => { const F = new Map(), jalan = ([x, y], [t, u, k]) => { const id = x + ',' + y; if (F.has(id) || !s.some(p => p[0] === x && p[1] === y)) return; F.set(id, t); const neg = v => v.map(n => -n); jalan([x + 1, y], [k, u, neg(t)]); jalan([x - 1, y], [neg(k), u, t]); jalan([x, y - 1], [u, neg(t), k]); jalan([x, y + 1], [neg(u), t, k]); }; jalan(s[0], [[0, 0, 1], [0, 1, 0], [1, 0, 0]]); return s.map(p => F.get(p.join())); };
const hadap = L => {
  const s = acak(dek('hadap' + L.length, L)), H = shuf([...'PQRSTU']), F = lipat(s), i = ri(0, 5), j = F.findIndex(f => f.every((v, k) => v === -F[i][k]));
  const sebaris = s[i][0] === s[j][0] || s[i][1] === s[j][1];
  return { q: `Jaring-jaring ini dilipat menjadi kubus. Sisi yang berhadapan dengan ${H[i]} adalah`, fig: { ...satu(gbrJaring(s, H)), b: 1 }, c: [H[j], ...H.filter((_, k) => k !== i && k !== j)], ex: `${H[i]} dan ${H[j]} berhadapan. ${sebaris ? 'Dalam satu baris lurus, kotak yang berselang satu selalu berhadapan.' : `Kotak yang menempel pada ${H[i]} pasti bersebelahan dengannya. Lipat sisanya satu per satu: ${H[j]} yang jatuh di seberang ${H[i]}.`}`, d: { i } };
};
SOAL.tambah('figural', 'Figural', { fseri: 'Deret gambar', fanal: 'Analogi gambar', fmat: 'Matriks gambar', fbeda: 'Gambar berbeda', fputar: 'Rotasi dan cermin', fkubus: 'Jaring-jaring kubus' }, T);
}
