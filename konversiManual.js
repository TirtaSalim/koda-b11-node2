export function manualConversion(tgl) {
  const parts = tgl.trim().split("-");
  if (parts.length !== 3) {
    console.log("Format tanggal salah");
    return;
  }

  const [hari, bulan, tahun] = parts;
  const isAngka = /^\d{2}-\d{2}-\d{4}$/.test(tgl.trim());
  const d = Number(hari);
  const m = Number(bulan);
  const y = Number(tahun);

  const cek = new Date(y, m - 1, d);
  const valid =
    isAngka &&
    cek.getFullYear() === y &&
    cek.getMonth() === m - 1 &&
    cek.getDate() === d;

  if (!valid) {
    console.log("Format tanggal salah");
    return;
  }

  console.log(`${hari}/${bulan}/${tahun}`);
}
