// Logika rekomendasi: cuaca + suhu -> 3 menu.
(function (root) {
  // Kode cuaca WMO (dipakai Open-Meteo) -> kategori sederhana.
  function kategoriCuaca(kode) {
    if (kode === 0 || kode === 1) return 'cerah';
    if (kode === 2 || kode === 3 || kode === 45 || kode === 48) return 'berawan';
    if (kode >= 95) return 'badai';
    return 'hujan'; // gerimis, hujan, hujan lebat, salju (jarang di Indonesia)
  }

  function kategoriSuhu(celsius) {
    if (celsius >= 31) return 'panas';
    if (celsius <= 25) return 'sejuk';
    return 'hangat';
  }

  // Cuaca lebih menentukan daripada suhu.
  function skor(item, cuaca, suhu) {
    return (item.cuaca.indexOf(cuaca) >= 0 ? 2 : 0) + (item.suhu.indexOf(suhu) >= 0 ? 1 : 0);
  }

  // Ambil 3 menu: terbaik dari minuman, terbaik dari makanan/camilan,
  // lalu terbaik berikutnya dari sisa menu. Urutan seri: id (stabil).
  function rekomendasi(menu, cuaca, suhu) {
    var ranked = menu.map(function (m) { return { item: m, skor: skor(m, cuaca, suhu) }; })
      .sort(function (a, b) { return b.skor - a.skor || (a.item.id < b.item.id ? -1 : 1); });

    var hasil = [];
    function ambil(pred) {
      for (var i = 0; i < ranked.length; i++) {
        if (hasil.indexOf(ranked[i]) < 0 && pred(ranked[i].item)) { hasil.push(ranked[i]); return; }
      }
    }
    ambil(function (m) { return m.kategori === 'minuman'; });
    ambil(function (m) { return m.kategori !== 'minuman'; });
    ambil(function () { return true; });
    return hasil.sort(function (a, b) { return b.skor - a.skor; });
  }

  var api = { kategoriCuaca: kategoriCuaca, kategoriSuhu: kategoriSuhu, skor: skor, rekomendasi: rekomendasi };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Rekomendasi = api;
})(typeof window !== 'undefined' ? window : globalThis);
