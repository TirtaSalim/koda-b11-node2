import moment from "moment";

export function momentConversion(tgl) {
  const hasil = moment(tgl.trim(), "DD-MM-YYYY", true);

  if (!hasil.isValid()) {
    console.log("Format tanggal salah");
    return;
  }

  console.log(hasil.format("DD/MM/YYYY"));
}
