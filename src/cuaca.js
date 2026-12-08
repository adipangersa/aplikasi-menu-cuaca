// Ambil cuaca saat ini dari Open-Meteo (gratis, tanpa API key).
(function (root) {
  const KOTA = [
    { nama: "Jakarta", lat: -6.2088, lon: 106.8456 },
    { nama: "Bandung", lat: -6.9175, lon: 107.6191 },
    { nama: "Yogyakarta", lat: -7.7956, lon: 110.3695 },
    { nama: "Surabaya", lat: -7.2575, lon: 112.7521 },
    { nama: "Medan", lat: 3.5952, lon: 98.6722 },
    { nama: "Makassar", lat: -5.1477, lon: 119.4327 },
    { nama: "Denpasar", lat: -8.6705, lon: 115.2126 },
  ];

  async function ambilCuaca(lat, lon) {
    const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat +
      "&longitude=" + lon + "&current=temperature_2m,weather_code&timezone=auto";
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    return { suhu: data.current.temperature_2m, kode: data.current.weather_code };
  }

  function lokasiPengguna() {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) return reject(new Error("Geolokasi tidak didukung"));
      navigator.geolocation.getCurrentPosition(
        (p) => resolve({ lat: p.coords.latitude, lon: p.coords.longitude }),
        reject, { timeout: 8000 });
    });
  }

  const api = { KOTA, ambilCuaca, lokasiPengguna };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.KopiSenjaCuaca = api;
})(typeof window !== "undefined" ? window : globalThis);
