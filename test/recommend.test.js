const assert = require('node:assert');
const MENU = require('../js/menu.js');
const R = require('../js/recommend.js');

// kategori
assert.strictEqual(R.kategoriCuaca(0), 'cerah');
assert.strictEqual(R.kategoriCuaca(3), 'berawan');
assert.strictEqual(R.kategoriCuaca(63), 'hujan');
assert.strictEqual(R.kategoriCuaca(95), 'badai');
assert.strictEqual(R.kategoriSuhu(33), 'panas');
assert.strictEqual(R.kategoriSuhu(28), 'hangat');
assert.strictEqual(R.kategoriSuhu(22), 'sejuk');

// data menu valid
const ids = new Set();
for (const m of MENU) {
  assert(!ids.has(m.id), 'id ganda ' + m.id); ids.add(m.id);
  assert(m.cuaca.length && m.suhu.length && m.harga > 0);
}

// selalu tepat 3 rekomendasi unik, untuk semua kombinasi
for (const c of ['cerah', 'berawan', 'hujan', 'badai'])
  for (const s of ['panas', 'hangat', 'sejuk']) {
    const r = R.rekomendasi(MENU, c, s);
    assert.strictEqual(r.length, 3, `${c}/${s}`);
    assert.strictEqual(new Set(r.map(x => x.item.id)).size, 3);
    assert(r.some(x => x.item.kategori === 'minuman'));
    assert(r.some(x => x.item.kategori !== 'minuman'));
  }

// masuk akal: hujan+sejuk tidak merekomendasikan minuman dingin; cerah+panas tidak sop
const hujan = R.rekomendasi(MENU, 'hujan', 'sejuk').map(x => x.item.id);
assert(!hujan.includes('es-kopi-senja') && !hujan.includes('cold-brew'));
const cerah = R.rekomendasi(MENU, 'cerah', 'panas').map(x => x.item.id);
assert(!cerah.includes('sop-ayam') && !cerah.includes('coklat-panas'));
console.log('OK');
