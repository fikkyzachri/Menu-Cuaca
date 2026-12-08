// DATA MENU DUMMY — Kedai Kopi Senja.
// Semua nama, deskripsi, dan harga di bawah ini hanya contoh. Ganti dengan menu asli.
//
// cuaca: kondisi cuaca yang cocok  -> 'cerah' | 'berawan' | 'hujan' | 'badai'
// suhu : rasa suhu yang cocok      -> 'panas' | 'hangat' | 'sejuk'
// kategori: 'minuman' | 'makanan' | 'camilan'
(function (root) {
  var MENU = [
    { id: 'es-kopi-senja', nama: 'Es Kopi Susu Senja', kategori: 'minuman', harga: 25000, emoji: '🧋',
      deskripsi: 'Espresso, susu segar, dan gula aren dingin.',
      cuaca: ['cerah'], suhu: ['panas', 'hangat'] },
    { id: 'cold-brew', nama: 'Cold Brew Citrus', kategori: 'minuman', harga: 28000, emoji: '🍊',
      deskripsi: 'Seduh dingin 12 jam dengan irisan jeruk.',
      cuaca: ['cerah'], suhu: ['panas'] },
    { id: 'es-teh-lemon', nama: 'Es Teh Lemon Mint', kategori: 'minuman', harga: 18000, emoji: '🍋',
      deskripsi: 'Teh hitam, lemon, dan daun mint yang menyegarkan.',
      cuaca: ['cerah', 'berawan'], suhu: ['panas'] },
    { id: 'matcha-latte', nama: 'Iced Matcha Latte', kategori: 'minuman', harga: 27000, emoji: '🍵',
      deskripsi: 'Matcha lembut dengan susu oat.',
      cuaca: ['cerah', 'berawan'], suhu: ['panas', 'hangat'] },
    { id: 'kopi-tubruk', nama: 'Kopi Tubruk Senja', kategori: 'minuman', harga: 15000, emoji: '☕',
      deskripsi: 'Kopi tubruk pekat khas kedai, disajikan panas.',
      cuaca: ['hujan', 'berawan'], suhu: ['sejuk', 'hangat'] },
    { id: 'cappuccino', nama: 'Cappuccino Hangat', kategori: 'minuman', harga: 26000, emoji: '☕',
      deskripsi: 'Espresso dengan busa susu tebal dan lembut.',
      cuaca: ['berawan', 'hujan'], suhu: ['hangat', 'sejuk'] },
    { id: 'coklat-panas', nama: 'Coklat Panas Karamel', kategori: 'minuman', harga: 27000, emoji: '🍫',
      deskripsi: 'Coklat pekat dengan saus karamel dan marshmallow.',
      cuaca: ['hujan', 'badai'], suhu: ['sejuk'] },
    { id: 'wedang-jahe', nama: 'Wedang Jahe Serai', kategori: 'minuman', harga: 16000, emoji: '🫚',
      deskripsi: 'Jahe, serai, dan gula batu — penghangat badan.',
      cuaca: ['hujan', 'badai'], suhu: ['sejuk', 'hangat'] },
    { id: 'latte-kayumanis', nama: 'Latte Kayu Manis', kategori: 'minuman', harga: 28000, emoji: '🥛',
      deskripsi: 'Latte panas dengan taburan kayu manis.',
      cuaca: ['berawan', 'hujan'], suhu: ['sejuk', 'hangat'] },
    { id: 'americano', nama: 'Americano Panas', kategori: 'minuman', harga: 20000, emoji: '☕',
      deskripsi: 'Espresso ganda, sederhana dan tegas.',
      cuaca: ['berawan', 'badai'], suhu: ['sejuk', 'hangat'] },

    { id: 'mie-goreng', nama: 'Mie Goreng Senja', kategori: 'makanan', harga: 30000, emoji: '🍜',
      deskripsi: 'Mie goreng telur dengan sambal rumahan.',
      cuaca: ['hujan', 'badai', 'berawan'], suhu: ['sejuk', 'hangat'] },
    { id: 'sop-ayam', nama: 'Sop Ayam Kampung', kategori: 'makanan', harga: 32000, emoji: '🍲',
      deskripsi: 'Kuah bening hangat dengan nasi putih.',
      cuaca: ['hujan', 'badai'], suhu: ['sejuk'] },
    { id: 'nasi-ayam', nama: 'Nasi Ayam Sambal Matah', kategori: 'makanan', harga: 33000, emoji: '🍛',
      deskripsi: 'Ayam goreng, nasi, dan sambal matah segar.',
      cuaca: ['cerah', 'berawan'], suhu: ['hangat', 'panas'] },
    { id: 'salad-buah', nama: 'Salad Buah Yogurt', kategori: 'makanan', harga: 24000, emoji: '🥗',
      deskripsi: 'Buah segar dengan yogurt dan madu.',
      cuaca: ['cerah'], suhu: ['panas'] },

    { id: 'pisang-goreng', nama: 'Pisang Goreng Keju', kategori: 'camilan', harga: 18000, emoji: '🍌',
      deskripsi: 'Pisang goreng renyah dengan parutan keju dan susu.',
      cuaca: ['hujan', 'berawan'], suhu: ['sejuk', 'hangat'] },
    { id: 'roti-bakar', nama: 'Roti Bakar Coklat', kategori: 'camilan', harga: 20000, emoji: '🍞',
      deskripsi: 'Roti tebal dibakar dengan coklat leleh.',
      cuaca: ['hujan', 'berawan', 'badai'], suhu: ['sejuk', 'hangat'] },
    { id: 'croissant', nama: 'Croissant Butter', kategori: 'camilan', harga: 22000, emoji: '🥐',
      deskripsi: 'Croissant renyah berlapis mentega.',
      cuaca: ['cerah', 'berawan'], suhu: ['hangat', 'sejuk'] },
    { id: 'es-krim-affogato', nama: 'Affogato Vanila', kategori: 'camilan', harga: 26000, emoji: '🍨',
      deskripsi: 'Es krim vanila disiram espresso panas.',
      cuaca: ['cerah'], suhu: ['panas', 'hangat'] }
  ];

  if (typeof module !== 'undefined' && module.exports) module.exports = MENU;
  else root.MENU = MENU;
})(typeof window !== 'undefined' ? window : globalThis);
