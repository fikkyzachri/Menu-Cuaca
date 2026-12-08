# Kedai Kopi Senja — Menu Sesuai Cuaca

Aplikasi web statis yang menampilkan **3 rekomendasi menu** berdasarkan cuaca.
Menu di `js/menu.js` adalah **data dummy** — ganti dengan menu asli.

## Cara pakai
Buka `index.html` di browser (tanpa build, tanpa server khusus).
Untuk tombol lokasi, browser biasanya butuh `localhost` atau HTTPS:

```bash
python3 -m http.server 8000
```

Lalu buka http://localhost:8000.

## Cara kerja
- Pilih cuaca manual (Cerah / Berawan / Hujan / Badai), atau klik **Pakai cuaca di lokasiku**
  untuk mengambil cuaca & suhu saat ini dari [Open-Meteo](https://open-meteo.com/) (tanpa API key).
- `js/recommend.js` memberi skor tiap menu: cocok cuaca = 2 poin, cocok suhu = 1 poin.
  Hasil akhir selalu 3 menu: 1 minuman terbaik, 1 makanan/camilan terbaik, dan 1 terbaik berikutnya.
- Suhu: ≥31°C panas, ≤25°C sejuk, di antaranya hangat. Mode manual memakai suhu perkiraan per cuaca.

## Mengganti menu
Edit array di `js/menu.js`. Tiap item punya `cuaca` dan `suhu` yang menandai kapan menu itu cocok.

## Tes
```bash
node test/recommend.test.js
```

Belum di-deploy ke mana pun.
