(function () {
  const { MENU, CUACA } = window.KopiSenjaMenu;
  const { kodeKeKategori, rekomendasi } = window.KopiSenjaRekom;
  const { KOTA, ambilCuaca, lokasiPengguna } = window.KopiSenjaCuaca;

  const $ = (id) => document.getElementById(id);
  const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

  function kartu(m, badge) {
    const el = document.createElement("article");
    el.className = "kartu";
    el.innerHTML =
      (badge ? '<span class="badge">' + badge + "</span>" : "") +
      '<div class="emoji" aria-hidden="true"></div><h3></h3><p></p>' +
      '<div class="baris"><span class="harga"></span><span class="label"></span></div>';
    el.querySelector(".emoji").textContent = m.emoji;
    el.querySelector("h3").textContent = m.nama;
    el.querySelector("p").textContent = m.deskripsi;
    el.querySelector(".harga").textContent = rupiah(m.harga);
    el.querySelector(".label").textContent = m.kategori;
    return el;
  }

  function tampilkan(kategori, info) {
    document.querySelector(".hero").dataset.cuaca = kategori;
    const c = CUACA[kategori];
    $("cuaca").textContent = c.ikon + " " + c.label + (info ? " · " + info : "");
    $("pesan").textContent = c.pesan;
    const box = $("rekomendasi");
    box.replaceChildren();
    rekomendasi(MENU, kategori, 3).forEach((m, i) => box.appendChild(kartu(m, "Pilihan #" + (i + 1))));
    document.querySelectorAll("#manual button").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.k === kategori)));
  }

  async function muatCuaca(lat, lon, namaLokasi) {
    $("cuaca").textContent = "Memeriksa cuaca…";
    try {
      const w = await ambilCuaca(lat, lon);
      tampilkan(kodeKeKategori(w.kode, w.suhu), Math.round(w.suhu) + "°C di " + namaLokasi);
    } catch (e) {
      tampilkan("cerah", "gagal ambil cuaca, pilih manual di bawah");
    }
  }

  function init() {
    KOTA.forEach((k, i) => {
      const o = document.createElement("option");
      o.value = i; o.textContent = k.nama; $("kota").appendChild(o);
    });
    Object.keys(CUACA).forEach((k) => {
      const b = document.createElement("button");
      b.type = "button"; b.dataset.k = k; b.setAttribute("aria-pressed", "false");
      b.textContent = CUACA[k].ikon + " " + CUACA[k].label;
      b.onclick = () => tampilkan(k, "dipilih manual");
      $("manual").appendChild(b);
    });
    $("kota").onchange = () => { const k = KOTA[$("kota").value]; muatCuaca(k.lat, k.lon, k.nama); };
    $("btn-lokasi").onclick = async () => {
      try { const p = await lokasiPengguna(); muatCuaca(p.lat, p.lon, "lokasimu"); }
      catch (e) { $("cuaca").textContent = "Lokasi tidak bisa diakses. Pilih kota atau cuaca manual."; }
    };
    MENU.forEach((m) => $("menu-semua").appendChild(kartu(m)));
    const k = KOTA[0];
    muatCuaca(k.lat, k.lon, k.nama);
  }
  init();
})();
