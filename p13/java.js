// let a=10; 
// let b=5; 
// console.log(a+b); 
// console.log(a*b); 
// console.log(a-b); 
// console.log(a/b); 

// let nama = "Farisa"; //string 
// let usia = 21; //number 
// let tinggiBadan = 160.6; //float 
// let beratBadan; //undefined
// let pacar = null; //null 

// beratBadan = 50; 

// //if else
// if (pacar == null) { 
//     pacar = "belum punya"; 
// } else { 
//     pacar = "sudah punya"; 
// } 


// //switch case
// switch(pacar){
//     case 1:
//         pacar = "saya sudah punya pacar";
//         break;
//     case 2:
//         pacar = "saya punya 2 pacar";
//         break;
//     case 3:
//         pacar = "saya punya banyak pacar";
//         break;
//     default:
//         pacar = "saya jomblo";
//         break;
// }
// // PERBAIKAN: Mengubah tanda kutip satu (') menjadi backtick (`) di bawah ini
// alert(`nama saya ${nama}, umur saya ${usia} tahun, Tinggi badan saya ${tinggiBadan} cm, 
// dengan Berat badan ${beratBadan} kg, dan sekarang ${pacar}`);

// let saldoAwal =1000000000;
// let saldoTambahn =2000000;
// let hutang =6000000;
// let saldoAkhir = saldoAwal + saldoTambahn - hutang;

// alert(`saldo awal  saya ${saldoAwal}, dengan saldo tambahan saya ${saldoTambahn} akan tetapi saya mempunyai hutang paylatter sebesar ${hutang} jadi uang saya sekarang hanya ${saldoAkhir}`);

// for (let i = 1; i < 5; i++) {
//     console.log("sistem informasi");
// }

// let namaMhs =["Feyy", "Veyy", "Zeyy"];
// console(namaMhs);

// let namaMhs =["Feyy", "Veyy", "Zeyy"];
// namaMhs.push ("Veyy", "Feyy", "Zeyy", "Qeyy");
// namaMhs.shift();
// namaMhs.pop();
// console(namaMhs);
// alert(namaMhs);

// let mhs = [];
// mhs [0] = "Veyy";
// mhs [1] = "Feyy";
// mhs [2] = "Zeyy";
// mhs [3] = "Qeyy";
// mhs [4] = "Meyy";
// // alert(mhs);

// // console.log(mhs.length);

// for (let i=0 ; i < mhs.length; i++ ) {
//     console.log(mhs[i]);
// }

function hitungNilai() {
    let nama = document.getElementById("nama").value;
    let inputNilai = document.getElementById("nilai").value;
    let hasil;

    if (nama === "" || inputNilai === "") {
        hasil = "Nama dan nilai harus diisi";
    } else {
        let nilai = Number(inputNilai);

        if (nilai < 0 || nilai > 100) {
            hasil = "Nilai harus antara 0 sampai 100";
        } else if (nilai >= 70) {
            hasil = nama + " Dinyatakan lulus";
        } else {
            hasil = nama + " Dinyatakan tidak lulus";
        }
    }

    document.getElementById("hasil").innerHTML = hasil;
}

