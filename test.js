// Jalankan: node test.js
const assert = require("assert");
const { MENU } = require("./src/menu.js");
const { kodeKeKategori, rekomendasi } = require("./src/rekomendasi.js");
assert.equal(kodeKeKategori(0, 25), "cerah");
assert.equal(kodeKeKategori(0, 34), "panas");
assert.equal(kodeKeKategori(3, 28), "berawan");
assert.equal(kodeKeKategori(63, 24), "hujan");
assert.equal(kodeKeKategori(95, 24), "badai");
for (const c of ["panas", "cerah", "berawan", "hujan", "badai"]) {
  const r = rekomendasi(MENU, c, 3);
  assert.equal(r.length, 3); assert.equal(new Set(r.map(m => m.id)).size, 3);
  console.log(c.padEnd(8), r.map(m => m.nama).join(" | "));
}
console.log("OK");
