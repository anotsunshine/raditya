let namaSiswa: string = "Bima"; 
let skorUjian: number = 85; 
let sudahLulus: boolean = false; 
  
console.log(namaSiswa, skorUjian, sudahLulus); 
  
skorUjian = "delapan puluh lima";  // ERROR karena skorUjian bertipe number
  
let kelas = "X PPLG 1"; // tanpa anotasi eksplisit, TypeScript tetap mengenali ini sebagai string (type inference)

// Objek dengan anotasi tipe inline
let siswa: { nama: string; kelas: string; nilai: number } = {
  nama: "Bima",
  kelas: "X PPLG 1",
  nilai: 85,
};
console.log(siswa.nama, siswa.nilai);

// siswa.nilai = "delapan puluh lima"; // ERROR jika diaktifkan! nilai harus number 