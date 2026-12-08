// Data menu DUMMY Kedai Kopi Senja (bukan menu asli).
// Skor cuaca 0-5: seberapa cocok menu untuk kondisi tsb.
(function (root) {
  const MENU = [
    { id: 1, nama: "Kopi Susu Senja", kategori: "kopi", harga: 22000, emoji: "🥛", suhu: "dingin",
      deskripsi: "Espresso, susu segar, dan gula aren khas kedai. Disajikan dingin.",
      skor: { panas: 5, cerah: 5, berawan: 3, hujan: 1, badai: 0 } },
    { id: 2, nama: "Es Americano Jeruk", kategori: "kopi", harga: 24000, emoji: "🍊", suhu: "dingin",
      deskripsi: "Americano dingin dengan perasan jeruk. Segar dan ringan.",
      skor: { panas: 5, cerah: 4, berawan: 2, hujan: 0, badai: 0 } },
    { id: 3, nama: "Cold Brew Senja", kategori: "kopi", harga: 28000, emoji: "🧊", suhu: "dingin",
      deskripsi: "Diseduh dingin 16 jam. Halus, rendah asam.",
      skor: { panas: 5, cerah: 4, berawan: 3, hujan: 0, badai: 0 } },
    { id: 4, nama: "Cappuccino Hangat", kategori: "kopi", harga: 25000, emoji: "☕", suhu: "panas",
      deskripsi: "Espresso dengan busa susu tebal dan taburan kayu manis.",
      skor: { panas: 0, cerah: 2, berawan: 4, hujan: 5, badai: 4 } },
    { id: 5, nama: "Latte Gula Aren Hangat", kategori: "kopi", harga: 26000, emoji: "🍯", suhu: "panas",
      deskripsi: "Latte lembut dengan manis gula aren yang hangat di lidah.",
      skor: { panas: 0, cerah: 2, berawan: 5, hujan: 5, badai: 4 } },
    { id: 6, nama: "Kopi Tubruk Tradisional", kategori: "kopi", harga: 15000, emoji: "🫘", suhu: "panas",
      deskripsi: "Kopi tubruk robusta pekat, ampas mengendap, cocok sambil ngobrol.",
      skor: { panas: 0, cerah: 2, berawan: 4, hujan: 5, badai: 5 } },
    { id: 7, nama: "Es Teh Lemon Serai", kategori: "non-kopi", harga: 18000, emoji: "🍋", suhu: "dingin",
      deskripsi: "Teh dingin dengan lemon dan serai. Penghilang haus.",
      skor: { panas: 5, cerah: 5, berawan: 2, hujan: 0, badai: 0 } },
    { id: 8, nama: "Matcha Latte Dingin", kategori: "non-kopi", harga: 27000, emoji: "🍵", suhu: "dingin",
      deskripsi: "Matcha kental dengan susu dingin, tanpa kopi.",
      skor: { panas: 4, cerah: 4, berawan: 3, hujan: 1, badai: 0 } },
    { id: 9, nama: "Cokelat Panas Senja", kategori: "non-kopi", harga: 24000, emoji: "🍫", suhu: "panas",
      deskripsi: "Cokelat pekat dengan marshmallow. Pelukan dalam cangkir.",
      skor: { panas: 0, cerah: 1, berawan: 4, hujan: 5, badai: 5 } },
    { id: 10, nama: "Wedang Jahe Susu", kategori: "non-kopi", harga: 17000, emoji: "🫚", suhu: "panas",
      deskripsi: "Jahe merah, susu, dan sedikit gula batu. Menghangatkan badan.",
      skor: { panas: 0, cerah: 1, berawan: 3, hujan: 5, badai: 5 } },
    { id: 11, nama: "Pisang Goreng Keju", kategori: "camilan", harga: 20000, emoji: "🍌", suhu: "panas",
      deskripsi: "Pisang goreng renyah dengan keju dan susu kental manis.",
      skor: { panas: 1, cerah: 2, berawan: 4, hujan: 5, badai: 5 } },
    { id: 12, nama: "Roti Bakar Cokelat", kategori: "camilan", harga: 19000, emoji: "🍞", suhu: "panas",
      deskripsi: "Roti tebal panggang, isi cokelat leleh dan butiran kacang.",
      skor: { panas: 1, cerah: 2, berawan: 4, hujan: 5, badai: 4 } },
    { id: 13, nama: "Mie Goreng Senja", kategori: "camilan", harga: 23000, emoji: "🍜", suhu: "panas",
      deskripsi: "Mie goreng bumbu kecap dengan telur mata sapi dan acar.",
      skor: { panas: 1, cerah: 3, berawan: 4, hujan: 5, badai: 5 } },
    { id: 14, nama: "Croissant Almond", kategori: "camilan", harga: 21000, emoji: "🥐", suhu: "netral",
      deskripsi: "Croissant mentega berlapis almond panggang.",
      skor: { panas: 2, cerah: 4, berawan: 4, hujan: 3, badai: 2 } },
    { id: 15, nama: "Es Krim Affogato", kategori: "camilan", harga: 29000, emoji: "🍨", suhu: "dingin",
      deskripsi: "Es krim vanila disiram espresso panas. Manis, pahit, dingin, hangat.",
      skor: { panas: 5, cerah: 5, berawan: 3, hujan: 1, badai: 0 } },
    { id: 16, nama: "Kentang Goreng Truffle", kategori: "camilan", harga: 22000, emoji: "🍟", suhu: "netral",
      deskripsi: "Kentang goreng renyah dengan bubuk keju dan aroma truffle.",
      skor: { panas: 2, cerah: 4, berawan: 4, hujan: 4, badai: 3 } },
  ];

  const CUACA = {
    panas:   { label: "Panas Terik", ikon: "🔥", pesan: "Cuaca lagi terik. Yang dingin dan menyegarkan paling pas." },
    cerah:   { label: "Cerah",       ikon: "☀️", pesan: "Langit cerah. Pas untuk minuman dingin dan camilan ringan." },
    berawan: { label: "Berawan",     ikon: "☁️", pesan: "Mendung tipis. Hangat atau dingin, dua-duanya boleh." },
    hujan:   { label: "Hujan",       ikon: "🌧️", pesan: "Lagi hujan. Waktunya yang hangat dan mengenyangkan." },
    badai:   { label: "Badai Petir", ikon: "⛈️", pesan: "Di luar badai. Diam di sini, pesan yang paling hangat." },
  };

  const api = { MENU, CUACA };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.KopiSenjaMenu = api;
})(typeof window !== "undefined" ? window : globalThis);
