/// ===============================
/// STRING
/// ===============================
var nama = "Budi";
/// string = teks, harus pakai tanda kutip (" " atau ' ')
/// contoh: nama seseorang, alamat, kalimat
console.log("Nama:", nama);
/// ===============================
/// NUMBER
/// ===============================
var umur = 25;
/// number = angka, bisa bulat, desimal, atau negatif
console.log("Umur:", umur);
var tinggi = 162.5;
/// contoh number desimal
console.log("Tinggi:", tinggi, "cm");
/// ===============================
/// BOOLEAN
/// ===============================
var isActive = true;
/// boolean hanya bisa bernilai true (benar) atau false (salah)
console.log("Apakah aktif?", isActive);
var sudahLulus = false;
console.log("Apakah sudah lulus?", sudahLulus);
/// biasanya dipakai dalam logika
if (umur >= 18) {
    console.log("Status: Dewasa");
}
else {
    console.log("Status: Anak-anak");
}
/// ===============================
/// ANY
/// ===============================
"ANY";
var dataRandom = "Halo";
/// any = tipe bebas, bisa berubah-ubah isinya
/// ini jarang dipakai karena mengabaikan kelebihan TypeScript
console.log("Data random (string):", dataRandom);
dataRandom = 12345; // sekarang jadi number
console.log("Data random (number):", dataRandom);
dataRandom = true; // sekarang jadi boolean
console.log("Data random (boolean):", dataRandom);
/// gunanya biasanya kalau kita ambil data dari API yang belum jelas tipenya
/// ===============================
/// ARRAY
/// ===============================
var angka = [1, 2, 3, 4, 5];
/// array number = kumpulan angka
console.log("Array angka:", angka);
var kata = ["apel", "jeruk", "mangga"];
/// array string = kumpulan teks
console.log("Array string:", kata);
var campuran = ["teks", 100, false];
/// array any = bisa campur-campur
console.log("Array campuran:", campuran);
/// akses array pakai index (dimulai dari 0)
console.log("Buah pertama:", kata[0]); // "apel"
console.log("Buah kedua:", kata[1]); // "jeruk"
/// bisa tambah data ke array
kata.push("pisang");
console.log("Array setelah ditambah:", kata);
