import readline from "readline";
import { momentConversion } from "./konversiMoment.js";
import { manualConversion } from "./konversiManual.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

console.log("=== Convert Tanggal ===");
console.log("1. Moment");
console.log("2. Manual");

rl.question("Pilih (1/2): ", (pilih) => {
  rl.question("Masukkan tanggal (DD-MM-YYYY): ", (tgl) => {
    if (pilih.trim() === "1") {
      momentConversion(tgl);
    } else if (pilih.trim() === "2") {
      manualConversion(tgl);
    } else {
      console.log("Format tanggal salah");
    }
    rl.close();
  });
});
