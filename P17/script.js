// Fungsi untuk mengubah Light Mode dan Dark Mode
function ubahMode() {

    // Mengambil elemen body
    document.body.classList.toggle("dark-mode");

    // Mengambil tombol
    let tombol = document.getElementById("modeButton");

    // Mengecek apakah Dark Mode sedang aktif
    if (document.body.classList.contains("dark-mode")) {

        tombol.innerHTML = "☀️ Light Mode";

    } else {

        tombol.innerHTML = "🌙 Dark Mode";

    }

}