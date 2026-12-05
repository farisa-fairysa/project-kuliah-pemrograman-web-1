//tanpa perulangan
console.log("Belajar javascript")
console.log("Belajar javascript")
console.log("Belajar javascript")

//perulangan dengan for 
for (let i = 1; i <= 5; i++){
    console.log("Belajar Javascript");
}

//perulangan dengan while
let angka = 1;
while ( angka <= 5) {
    console.log("Angka while: " + angka);

    angka++;
}

//perulangan do while
let x = 1;
do {
    console.log("Angka dengan do while" + x);
    x++;
} while (x <= 5);

//perulangan dengan array
let mahasiswa = ["Fairysa", "Martin", "Keonho", "Suga"];
for  (let p = 0; p < mahasiswa.length; p++) {
    console.log(mahasiswa[p]);
}

//perulangan dengan for...of digunakan untuk membaca setiap nilai array secara langsung
let buah = ["Semangka", "Kelapa", "Kurma"];
for (let item of buah){
    console.log(item);
}

//perulangan dengan for...in yanng digunakan untuk membaca nama properti atau key dari object
let mhs = {
    nama : "Fairysa",
    nim : "23232323",
    jurusan : "Arsitektur",
};
for ( let data in mhs ) {
    console.log(data);
}

//perulangan dengan break, yaitu digunakan untuk menghentikan perulangan secara langsung
for ( let y = 1; y <= 6; y++) {
    if (y === 6) {
        break;
    }
    console.log (y);
}

//perulangan dengan continnue, digunakan untuk melewati satu putaran perulangan dan melanjutkannya
for ( let z = 1; z <= 10; z++){
    if (z === 5) {
        continue;
    }
    console.log(z);
}

//perulangan untuk bilangan genap
for ( let i = 1; i<=10; i++){
    if ( i % 2  ==! 0) {
        console.log(i);
    }
}

//perulangan untuk bilangan genap
for ( let i = 1; i<=10; i++){
    if ( i % 2 === 0) {
        console.log(i);
    }
}

//menghitung total belanja
let harga = [1000,15000,20000,25000];
let totalHarga = 0;
for (let i = 0; i < harga.length; i++){
    totalHarga = totalHarga + harga[i];
} 
console.log ("Total Belanja: " + totalHarga);

//menghitung nilai mahasiswa
let nilai = [80, 85, 75, 60, 55, 70];
let totalNilai = 0;
for (let i = 0; i < nilai.length; i++){
    totalNilai += nilai [i];
}
let rataRata = totalNilai / nilai.length;
console.log ("Total Nilai : " + totalNilai);
console.log ("Rata - rata : " + rataRata);


// perulangan untuk belanja
// daftar barang
let barang = ["Buku", "Pulpen", "Pensil", "Spidol"];

// daftar harga
let hargaBarang = [16000, 5000, 3000, 7000];

// variabel total
let totalPembelian = 0;

// menampilkan daftar barang
console.log("DAFTAR BELANJA");

for (let i = 0; i < barang.length; i++) {
    console.log(barang[i] + " Rp." + hargaBarang[i]);

    totalPembelian += hargaBarang[i];
}

// menampilkan total barang
console.log("-----------------------");
console.log("Total Belanja : Rp. " + totalPembelian);


// perulangan untuk belanja
// daftar barang
let brang = ["Buku", "Pulpen", "Pensil", "Spidol"];

// daftar harga
let hargaBrang = [16000, 5000, 3000, 7000];

// variabel total
let totalPmbelian = 0;

// menampilkan daftar barang
console.log("DAFTAR BELANJA");

for (let i = 0; i < brang.length; i++) {
    console.log(brang[i] + " Rp." + hargaBrang[i]);

    totalPmbelian += hargaBrang[i];
}

// menghitung pajak 10%
let pajak = totalPmbelian * 10 / 100;

// menghitung total setelah pajak
let totalByar = totalPmbelian + pajak;

// menampilkan hasil
console.log("-----------------------");
console.log("Total Belanja : Rp. " + totalPmbelian);
console.log("Pajak 10%     : Rp. " + pajak);
console.log("-----------------------");
console.log("Total Bayar   : Rp. " + totalByar);
