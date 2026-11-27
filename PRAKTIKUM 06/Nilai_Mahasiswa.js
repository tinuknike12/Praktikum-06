let namaMahasiswa = "Tinuk Asmoro";
let nilaiTugas = 80;
let nilaiUTS = 70;
let nilaiUAS = 90;

let nilaiAkhir = (nilaiTugas * 30 / 100) +
                 (nilaiUTS * 30 / 100) +
                 (nilaiUAS * 40 / 100);

let statusKelulusan;

if (nilaiAkhir >= 60) {
    statusKelulusan = "LULUS";
} else {
    statusKelulusan = "TIDAK LULUS";
}

console.log("===== HASIL NILAI MAHASISWA =====");
console.log("Nama Mahasiswa : " + namaMahasiswa);
console.log("Nilai Tugas    : " + nilaiTugas);
console.log("Nilai UTS      : " + nilaiUTS);
console.log("Nilai UAS      : " + nilaiUAS);
console.log("Nilai Akhir    : " + nilaiAkhir);
console.log("Status         : " + statusKelulusan);