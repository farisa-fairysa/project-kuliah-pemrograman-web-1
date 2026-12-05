//function
function sapa(nama) {
    console.log("hallo, " + nama);
}

sapa ("Martin");
sapa ("Keonho");
sapa ("Juhoon");

//function 2
function perkenalan(nama, jurusan, kelas) {
console.log ("Nama : " + nama);
console.log ("Jurusan : " + jurusan);
console.log ("Kelas : " + kelas);
}
perkenalan ("Martin", "Teknik", "OT5");

//function menggunakan return
function hitungLuas(panjang, lebar){
    return panjang * lebar;
}
let hasil = hitungLuas (10,5);
console.log ("Hasil : " + hasil);

//function expression
//fungsi yang di simpan dalam variable
const tambah = function (a,b) {
return a+b;
};
console.log (tambah (10,0));

//object
let mahasiswa = {
    nama : "Martin",
    nim : "OT 5",
    jurusan : "Teknik",
    semester : 5,
};

//mengubah data 
mahasiswa.nama = "Juhoon"; //mengubah variable
mahasiswa.semester = 5;

// console.log (mahasiswa.nama);
// console.log (mahasiswa.nim);
// console.log (mahasiswa.jurusan);
// console.log (mahasiswa.semester);

//Method atau metode dalam javascript adalah fungsi yang menjadi bagian dari sebuah objek

let mhs = {
    nama : "Keonho",
    perkenalan : function (){
        console.log ("Hallo, nama saya " + this.nama);
    },
};
mhs.perkenalan(); //memanggil method\

//contoh 2
let mobil = {
    merek : "Porsche",
    warna : "Glacier Blue",
    tahun : "2026",

    tampilkanInfo : function(){
    console.log("Merek : " + this.merek);
    console.log("Warna : " + this.warna);
    console.log("Tahun : " + this.tahun);
    },
};
mobil.tampilkanInfo();

//method  dengan parameter
let kalkulator = {
    tambah : function (a,b){
        return a + b;
    },
    kurang : function (a,b){
        return a - b;
    }
};
console.log(kalkulator.tambah(10,5));
console.log(kalkulator.kurang(10,5));

//object
console.log(Math.PI);
console.log(Math.round(4,7));
console.log(Math.floor(4,8));
console.log(Math.ceil(4,2));
console.log(Math.max(10,20,30));
console.log(Math.min(10,20,30));

//object date
let sekarang = new Date ();

console.log(sekarang);
console.log(sekarang.getFullYear());
console.log(sekarang.getMonth());
console.log(sekarang.getDate());


//full data
let dataMhs = {
    nama : "Fairysa",
    nim : "23",
    jurusan : "Arsitektur",
    nilaiTugas : 90,
    nilaiUTS : 95,
    nilaiUAS : 100,

    //membuat method untuk menghitung nilai akhir
    hitungNilaiAkhir : function (){
        return this.nilaiTugas * 0.3 + this.nilaiUTS * 0.3 + this.nilaiUAS * 0.4;
    },

    //membuat method untuk menampilkan data
    tampilkanData : function () {
    console.log ("Nama : " + this.nama);
    console.log ("NIM : " + this.nim);
    console.log ("Jurusan : " + this.jurusan);
    console.log ("Nilai Akhir : " + this.hitungNilaiAkhir());
    },  
};

//membuat function untuk grade
function tentukanGrade (nilai) {
    if ( nilai >= 85 ) {
        return "A";
    } else if ( nilai >= 75 ) {
        return "B";
    } else if ( nilai >= 65 ) {
        return "C";
    } else {
        return "D";
    }
    };

    //memanggil methode objek
    dataMhs.tampilkanData();

    //memanggil function
    let nilaiaAkhir = dataMhs.hitungNilaiAkhir();
    console.log("Grade", tentukanGrade(nilaiaAkhir));