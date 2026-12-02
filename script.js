// ===== 1. VARIABEL =====
const KUNCI = "dataSiswa";
let siswa = [];

// Mengambil elemen dari HTML dan menyimpannya di variabel
const form = document.querySelector(".form");
const tbody = document.getElementById("pendataan-body");
const notif = document.getElementById("notif");

// ===== 5. JSON: simpan & muat =====
function simpan() {
    localStorage.setItem(KUNCI, JSON.stringify(siswa)); // array -> teks
}

function muat() {
    const data = localStorage.getItem(KUNCI);
    if (data) {
        siswa = JSON.parse(data); // teks -> array
    }
}

// ===== 7. SISTEM NOTIFIKASI =====
function notifikasi(pesan) {
    notif.textContent = pesan;
    setTimeout(() => {
        notif.textContent = "";
    }, 2000); // hilang setelah 2 detik
}

// ===== 4. FUNGSI + 2. OBJEK + 3. ARRAY: tambah data =====
function tambahSiswa(event) {
    event.preventDefault(); // cegah halaman reload saat submit

    const nama = document.getElementById("name").value.trim();
    const pilihanKelas = document.getElementById("kelas");
    const kelas = pilihanKelas.options[pilihanKelas.selectedIndex].text;
    const nilai = Number(document.getElementById("nilai").value);

    // Validasi
    if (pilihanKelas.value === "") {
        notifikasi("Kelas belum dipilih!");
        return;
    }
    if (nilai < 0 || nilai > 100) {
        notifikasi("Nilai harus antara 0 sampai 100!");
        return;
    }

    // Membuat OBJEK
    const siswaBaru = {
        id: Date.now(),
        nama: nama,
        kelas: kelas,
        nilai: nilai
    };

    siswa.push(siswaBaru); // masukkan ke ARRAY

    simpan();
    tampilkan();
    form.reset(); // kosongkan form
    notifikasi("Data berhasil ditambahkan");
}

// ===== 6. KONFIRMASI + 8. MANAJEMEN & PENGHAPUSAN DATA =====
function hapusSiswa(id) {
    if (confirm("Yakin ingin menghapus data ini?")) {
        siswa = siswa.filter(s => s.id !== id); // ambil semua kecuali id ini
        simpan();
        tampilkan();
        notifikasi("Data berhasil dihapus");
    }
}

// ===== Menampilkan data ke tabel =====
function tampilkan() {
    tbody.innerHTML = ""; // kosongkan dulu

    siswa.forEach(function (s) {
        const tr = document.createElement("tr");

        // Kolom nama, kelas, nilai
        [s.nama, s.kelas, s.nilai].forEach(function (isi) {
            const td = document.createElement("td");
            td.textContent = isi;
            tr.appendChild(td);
        });

        // Kolom aksi (tombol hapus)
        const tdAksi = document.createElement("td");
        const tombol = document.createElement("button");
        tombol.textContent = "Hapus";
        tombol.className = "hapus-button"; // pakai class dari CSS-mu
        tombol.onclick = () => hapusSiswa(s.id);

        tdAksi.appendChild(tombol);
        tr.appendChild(tdAksi);
        tbody.appendChild(tr);
    });
}

// ===== Program mulai di sini =====
form.addEventListener("submit", tambahSiswa); // saat form disubmit, jalankan tambahSiswa
muat();
tampilkan();