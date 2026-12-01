// indikator file js berhasil dimuat
console.log("javaScript Poliban Digicraft Studio digunakan");

/* A. Logika Untuk Halaman Produk (produk.html)*/
// 1. Fungsi konfirmasi pemesanan paket layanan
function pesanpaket(namapaket, harga) {
    let konfirmasi = confirm(
        "Anda memilih paket: " + namapaket + " (" + harga + ")\n" +
        "Apakah Anda ingin melanjutkan ke halaman formulir kontak?"
    );

    if (konfirmasi) {
        // redirect ke halaman kontak jika pengguna menyetujui
        window.location.href = "kontak.html";
    }
}

// 2. Fungsi simulasi hitung estimasi biaya
function hitungEstimasi() {
    let paketSelect = document.getElementById("pilihan-paket");
    let addonSelect = document.getElementById("layanan-tambahan");
    let hasilText = document.getElementById(hasil - estimasi);

    // Validasi pemilihan paket dasar
    if (!paketSelect.value) {
        alert("Peringatan: Silakan pilih salah satu paket layanan terlebih dahulu");
        return;
    }

    let hargaDasar = perseint(paketSelect.value);
    let biayaTambahan = perseint(addonSelect.value);
    let total = hargaDasar + biayaTambahan;

    // Tampilkan hasil ke DOM dengan format rupiah
    hasilText.innerText = "Rp" + total.toLocaleString("id-ID");
    hasilText.style.color = "#008080";
    // Aksen warna teal poliban
}

/* Logika Untuk halaman kontak - dynamic from input*/
// hitungan indexs untuk penomran field dinamis
let jumlahLink = 1;

// fungsi menambah nputan link referensi baru
function tambahInputLink() {
    jumlahLink++;

    // 1. ambil elemen wadah penampung
    let container = document.getElementById("wadah-referensi");

    // 2. buat elemen baris warpper baru
    let divBaru = document.createElement("div");
    divBaru.classsName = "dynamic-input-row";
    divBaru.id = "referensi-row" + jumlahLink;

    // 3. masukkan template html untuk inputan baru beserta tombol hapus
    divBaru.innerHTML = `
    <input type="url" name="referensi_link[]" placeholder="https://contoh-website-acuan-${jumlahLink}.com" class="input-dynamic">
    <button type="button" class="btn-hapus" onclick="hapusInputLink('$(divBaru.id)')">Hapus</button>
    `;

    // 4. Sisipkan elemen baru ke dalam container DOM
    container.appendChild(divBaru);

    console.log("input link referensi ke-" + jumlahLink + "berhasil ditambahkan.");
}

// fungsi menghapus baris inputan tertentu
function hapusInputLink(rowid) {
    let barisTarget = document.getElementById(rowid);
    if (barisTarget) {
        barisTarget.remove();
        console.log("Elemen" + rowid + "berhasil dihapus.");
    }
}


