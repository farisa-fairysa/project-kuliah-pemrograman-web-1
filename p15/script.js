function hitungTotal() {

    // Mengambil input
    let nama = document.getElementById("nama").value;
    let belanja = document.getElementById("belanja").value;

    // Validasi input
    if (nama.trim() === "" || belanja === "") {
        alert("Nama dan total belanja harus diisi!");
        return;
    }

    belanja = Number(belanja);

    if (belanja <= 0) {
        alert("Total belanja harus lebih dari 0!");
        return;
    }

    // Menentukan diskon
    let diskon;

    if (belanja >= 500000) {
        diskon = 20;
    } else if (belanja >= 300000) {
        diskon = 15;
    } else if (belanja >= 100000) {
        diskon = 10;
    } else {
        diskon = 0;
    }

    // Menghitung potongan dan total bayar
    let potongan = belanja * diskon / 100;
    let totalBayar = belanja - potongan;

    // Format rupiah
    function rupiah(angka) {
        return "Rp " + angka.toLocaleString("id-ID");
    }

    // Menampilkan hasil
    document.getElementById("hasil").innerHTML =
        "Nama Pembeli: " + nama + "<br>" +
        "Total Belanja: " + rupiah(belanja) + "<br>" +
        "Diskon: " + diskon + "%<br>" +
        "Potongan: " + rupiah(potongan) + "<br>" +
        "Total Bayar: " + rupiah(totalBayar);
}