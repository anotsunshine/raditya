"use strict";
let namaSiswa = "Bima";
let skorUjian = 85;
let sudahLulus = false;
console.log(namaSiswa, skorUjian, sudahLulus);
skorUjian = "delapan puluh lima"; // ERROR karena skorUjian bertipe number
let kelas = "X PPLG 1"; // tanpa anotasi eksplisit, TypeScript tetap mengenali ini sebagai string (type inference)
// Objek dengan anotasi tipe inline
let siswa = {
    nama: "Bima",
    kelas: "X PPLG 1",
    nilai: 85,
};
console.log(siswa.nama, siswa.nilai);
// siswa.nilai = "delapan puluh lima"; // ERROR jika diaktifkan! nilai harus number 
