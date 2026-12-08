// Logika murni: konversi cuaca -> kategori, dan pilih 3 rekomendasi menu.
(function (root) {
  // Kode cuaca WMO (Open-Meteo) -> kategori aplikasi.
  function kodeKeKategori(kode, suhu) {
    if (kode >= 95) return "badai";
    if ((kode >= 51 && kode <= 67) || (kode >= 80 && kode <= 82)) return "hujan";
    if (kode >= 71 && kode <= 77) return "hujan";
    if (kode === 3 || kode === 45 || kode === 48) return "berawan";
    // 0-2: cerah / sebagian berawan
    if (typeof suhu === "number" && suhu >= 32) return "panas";
    if (kode === 2) return "berawan";
    return "cerah";
  }

  // Pilih n menu: skor tertinggi, dengan penalti agar kategori beragam
  // (misal bukan 3 kopi semua). Urutan stabil -> hasil deterministik.
  function rekomendasi(menu, kategoriCuaca, n) {
    n = n || 3;
    const sisa = menu.map((m) => ({ m, skor: m.skor[kategoriCuaca] }));
    const hasil = [];
    const dipakai = {};
    while (hasil.length < n && sisa.length) {
      let best = -1, bestScore = -Infinity;
      sisa.forEach((s, i) => {
        const penalti = (dipakai[s.m.kategori] || 0) * 1.5;
        const nilai = s.skor - penalti;
        if (nilai > bestScore) { bestScore = nilai; best = i; }
      });
      const [pilih] = sisa.splice(best, 1);
      dipakai[pilih.m.kategori] = (dipakai[pilih.m.kategori] || 0) + 1;
      hasil.push(pilih.m);
    }
    return hasil;
  }

  const api = { kodeKeKategori, rekomendasi };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.KopiSenjaRekom = api;
})(typeof window !== "undefined" ? window : globalThis);
