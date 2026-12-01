const product = [
    {
        id: 1,
        nama: "Buku Tulis",
        kategori: "Alat Tulis",
        harga: 17000,
        stok: 73,
        gambar: "assets/buku-tulis.jpg",
        deskripsi: "Buku untuk mencatat materi pelajaran dan mengerjakan tugas sekolah."
    },
    {
        id: 2,
        nama: "Kertas HVS",
        kategori: "Kertas dan Dokumen",
        harga: 65000,
        stok: 45,
        gambar: "assets/kertas-hvs.jpg",
        deskripsi: "Kertas putih yang digunakan untuk mencetak dokumen dan mengerjakan tugas."
    },
    {
        id: 3,
        nama: "Pulpen",
        kategori: "Alat Tulis",
        harga: 27000,
        stok: 13,
        gambar: "assets/pulpen.jpg",
        deskripsi: "Alat tulis untuk menulis catatan dan mengisi berbagai dokumen."
    },
    {
        id: 4,
        nama: "Gunting",
        kategori: "Alat Pemotong dan Perekat",
        harga: 10000,
        stok: 56,
        gambar: "assets/gunting.jpg",
        deskripsi: "Alat untuk memotong kertas dan berbagai bahan lainnya."
    },
    {
        id: 5,
        nama: "Pensil",
        kategori: "Alat Tulis",
        harga: 29000,
        stok: 89,
        gambar: "assets/pensil.jpg",
        deskripsi: "Alat tulis untuk menulis, menggambar, dan membuat sketsa."
    },
    {
        id: 6,
        nama: "Sticky Notes",
        kategori: "Kertas dan Dokumen",
        harga: 15000,
        stok: 23,
        gambar: "assets/sticky-notes.jpg",
        deskripsi: "Kertas catatan kecil untuk menulis pengingat dan informasi penting."
    },
    {
        id: 7,
        nama: "Penghapus",
        kategori: "Alat Tulis",
        harga: 5000,
        stok: 64,
        gambar: "assets/penghapus.jpg",
        deskripsi: "Alat untuk menghapus tulisan pensil yang salah."
    },
    {
        id: 8,
        nama: "Stapler",
        kategori: "Perlengkapan Meja",
        harga: 15000,
        stok: 52,
        gambar: "assets/stapler.jpg",
        deskripsi: "Alat untuk menyatukan beberapa lembar kertas menggunakan staples."
    },
    {
        id: 9,
        nama: "Penggaris",
        kategori: "Alat Tulis",
        harga: 16000,
        stok: 34,
        gambar: "assets/penggaris.jpg",
        deskripsi: "Alat untuk mengukur panjang dan membantu membuat garis lurus."
    },
    {
        id: 10,
        nama: "Tempat Pensil",
        kategori: "Perlengkapan Meja",
        harga: 35000,
        stok: 25,
        gambar: "assets/tempat-pensil.jpg",
        deskripsi: "Tempat untuk menyimpan pensil, pulpen, dan alat tulis lainnya."
    },
    {
        id: 11,
        nama: "Sketchbook",
        kategori: "Perlengkapan Menggambar",
        harga: 32000,
        stok: 28,
        gambar: "assets/sketchbook.jpg",
        deskripsi: "Buku khusus untuk membuat gambar, ilustrasi, dan sketsa."
    },
    {
        id: 12,
        nama: "Amplop",
        kategori: "Kertas dan Dokumen",
        harga: 5000,
        stok: 13,
        gambar: "assets/amplop.jpg",
        deskripsi: "Tempat untuk menyimpan dan mengirim surat atau dokumen."
    },
    {
        id: 13,
        nama: "Spidol Warna",
        kategori: "Perlengkapan Menggambar",
        harga: 74000,
        stok: 43,
        gambar: "assets/spidol-warna.jpg",
        deskripsi: "Spidol dengan berbagai warna untuk menggambar dan mewarnai."
    },
    {
        id: 14,
        nama: "Double Tape",
        kategori: "Alat Pemotong dan Perekat",
        harga: 9000,
        stok: 43,
        gambar: "assets/double-tape.jpg",
        deskripsi: "Perekat dua sisi untuk menempelkan kertas dan benda ringan."
    },
    {
        id: 15,
        nama: "Stabilo",
        kategori: "Alat Tulis",
        harga: 28000,
        stok: 18,
        gambar: "assets/stabilo.jpg",
        deskripsi: "Alat untuk menandai bagian penting pada buku dan catatan."
    },
    {
        id: 16,
        nama: "Binder",
        kategori: "Kertas dan Dokumen",
        harga: 38000,
        stok: 20,
        gambar: "assets/binder.jpg",
        deskripsi: "Buku dengan ring yang digunakan untuk menyimpan dan menyusun lembaran kertas."
    },
    {
        id: 17,
        nama: "Rautan",
        kategori: "Alat Tulis",
        harga: 6000,
        stok: 23,
        gambar: "assets/rautan.jpg",
        deskripsi: "Alat untuk meraut pensil agar ujungnya kembali tajam."
    },
    {
        id: 18,
        nama: "Paper Clip",
        kategori: "Perlengkapan Meja",
        harga: 5000,
        stok: 41,
        gambar: "assets/paper-clip.jpg",
        deskripsi: "Penjepit kecil untuk menyatukan beberapa lembar kertas."
    },
    {
        id: 19,
        nama: "Kertas Folio",
        kategori: "Kertas dan Dokumen",
        harga: 12000,
        stok: 19,
        gambar: "assets/kertas-folio.jpg",
        deskripsi: "Kertas untuk menulis tugas, catatan, dan keperluan dokumen."
    },
    {
        id: 20,
        nama: "Cutter",
        kategori: "Alat Pemotong dan Perekat",
        harga: 14000,
        stok: 31,
        gambar: "assets/cutter.jpg",
        deskripsi: "Alat pemotong untuk membantu memotong kertas dan bahan lainnya."
    },
    {
        id: 21,
        nama: "Isi Staples",
        kategori: "Perlengkapan Meja",
        harga: 7000,
        stok: 72,
        gambar: "assets/isi-staples.jpg",
        deskripsi: "Isi logam kecil yang digunakan bersama stapler untuk menyatukan kertas."
    },
    {
        id: 22,
        nama: "Kalender Meja",
        kategori: "Perlengkapan Meja",
        harga: 28000,
        stok: 15,
        gambar: "assets/kalender-meja.jpg",
        deskripsi: "Kalender untuk melihat tanggal dan membantu mengatur jadwal kegiatan."
    },
    {
        id: 23,
        nama: "Map Folder",
        kategori: "Kertas dan Dokumen",
        harga: 33000,
        stok: 9,
        gambar: "assets/map-folder.jpg",
        deskripsi: "Map untuk menyimpan dan merapikan dokumen atau lembaran tugas."
    },
    {
        id: 24,
        nama: "Lem Kertas",
        kategori: "Alat Pemotong dan Perekat",
        harga: 6000,
        stok: 25,
        gambar: "assets/lem-kertas.jpg",
        deskripsi: "Perekat yang digunakan untuk menempelkan kertas dan bahan ringan."
    },
    {
        id: 25,
        nama: "Tipe-x",
        kategori: "Alat Tulis",
        harga: 8000,
        stok: 51,
        gambar: "assets/tipe-x.jpg",
        deskripsi: "Alat koreksi untuk menutupi kesalahan tulisan pada kertas."
    },
    {
        id: 26,
        nama: "Jam Meja",
        kategori: "Perlengkapan Meja",
        harga: 35000,
        stok: 10,
        gambar: "assets/jam-meja.jpg",
        deskripsi: "Jam untuk membantu melihat waktu saat belajar atau bekerja."
    },
    {
        id: 27,
        nama: "Kertas Label",
        kategori: "Kertas dan Dokumen",
        harga: 18000,
        stok: 60,
        gambar: "assets/kertas-label.jpg",
        deskripsi: "Kertas khusus untuk membuat label nama dan tanda pengenal."
    },
    {
        id: 28,
        nama: "Lakban",
        kategori: "Alat Pemotong dan Perekat",
        harga: 13000,
        stok: 30,
        gambar: "assets/lakban.jpg",
        deskripsi: "Perekat berbentuk gulungan untuk merekatkan kardus dan berbagai bahan."
    },
    {
        id: 29,
        nama: "Punch Hole",
        kategori: "Perlengkapan Meja",
        harga: 21000,
        stok: 41,
        gambar: "assets/punch-hole.jpg",
        deskripsi: "Alat untuk membuat lubang pada kertas agar mudah dimasukkan ke binder."
    },
    {
        id: 30,
        nama: "Organizer Meja",
        kategori: "Perlengkapan Meja",
        harga: 23000,
        stok: 12,
        gambar: "assets/organizer-meja.jpg",
        deskripsi: "Tempat penyimpanan untuk merapikan alat tulis."
    },
    {
        id: 31,
        nama: "Penjepit Dokumen",
        kategori: "Alat Pemotong dan Perekat",
        harga: 11000,
        stok: 30,
        gambar: "assets/penjepit-dokumen.jpg",
        deskripsi: "Penjepit untuk menahan dan menyatukan beberapa lembar dokumen."
    },
    {
        id: 32,
        nama: "Map Expanding File",
        kategori: "Kertas dan Dokumen",
        harga: 65000,
        stok: 17,
        gambar: "assets/expanding-file.jpg",
        deskripsi: "Map dengan beberapa sekat untuk menyimpan dokumen berdasarkan kategori."
    },
    {
        id: 33,
        nama: "Brush Pen",
        kategori: "Perlengkapan Menggambar",
        harga: 105000,
        stok: 24,
        gambar: "assets/brush-pen.jpg",
        deskripsi: "Alat tulis dengan ujung seperti kuas untuk lettering dan ilustrasi."
    },
];

const productContainer = document.getElementById("productContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const productSummary = document.getElementById("productSummary");

class Produk {
    constructor(nama, harga, deskripsi) {
        this.nama = nama;
        this.harga = harga;
        this.deskripsi = deskripsi;
    }

    tampilkanHarga() {
        return Produk.formatRupiah(this.harga);
    }

    tampilkanInfo() {
        return this.deskripsi;
    }

    static formatRupiah(harga) {
        return "Rp " + harga.toLocaleString("id-ID");
    }
}

class ProdukAlatTulis extends Produk {
    constructor(nama, harga,deskripsi, kategori, stok, gambar, dataProduk) {
        super(nama, harga, deskripsi);
        this.kategori = kategori;
        this.stok = stok;
        this.gambar = gambar;
        this.dataProduk = dataProduk;
    }

    tampilkanInfo() {
        return `<p>${this.deskripsi}</p>
                <p>Kategori: ${this.kategori}</p>
                <p>Stok: ${this.stok}</p>`;
    }

    tambahStok() {
        this.dataProduk.stok++;
        this.stok = this.dataProduk.stok;
    }

    kurangStok() {
        if (this.dataProduk.stok > 0) {
            this.dataProduk.stok --;
            this.stok = this.dataProduk.stok;
        }
    }
}
function renderProducts(productList) {
    productContainer.innerHTML = "";

    productSummary.innerText = "Jumlah produk: " + productList.length;

    if (productList.length === 0) {
        productContainer.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
}

productList.forEach(product => {
    const card = document.createElement("article");
    card.className = "card";

    const dataProduk  = new ProdukAlatTulis(
        product.nama,
        product.harga,
        product.deskripsi,
        product.kategori,
        product.stok,
        product.gambar,
        product
    );

    card.innerHTML = `
        <img src="${dataProduk.gambar}" alt="${dataProduk.nama}">
        <span class="badge">${dataProduk.kategori.toUpperCase()}</span>
        <h3>${dataProduk.nama}</h3>
        <p class="price">${dataProduk.tampilkanHarga()}</p>
    
        <div class="detail-text" id="detail-${product.id}" style="display:none;">
        ${dataProduk.tampilkanInfo()}
        </div>

    <div class="stock-control">
    <p>Stok: ${dataProduk.stok}</p>

    <button onclick="ubahStok(${product.id}, 'kurang')">-</button>
    <button onclick="ubahStok(${product.id}, 'tambah')">+</button>
</div>

    <div class="card-actions">
            <button class="detail-btn" onclick="lihatDetail(${product.id})">
                Lihat Detail
            </button>
        </div>
    `;

    productContainer.appendChild(card);
    });
}

function lihatDetail(id) {
    const detail = document.getElementById("detail-" + id);

    if (detail.style.display === "none") {
        detail.style.display = "block";
    } else {
        detail.style.display = "none";
    }
}

function ubahStok(id, aksi) {
    const item = product.find(product => product.id === id);

    const dataProduk = new ProdukAlatTulis(
        item.nama,
        item.harga,
        item.deskripsi,
        item.kategori,
        item.stok,
        item.gambar,
        item
    );

    if (aksi === "tambah") {
        dataProduk.tambahStok();
    } else {
        dataProduk.kurangStok();
    }

    filterProducts();
}
function filterProducts() {
    const searchTerm = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value.toLowerCase();

    const filtered = product.filter(product => {
        const matchName = product.nama.toLowerCase().includes(searchTerm);

        const matchCategory =
            selectedCategory === "all" ||
            product.kategori.toLowerCase() === selectedCategory;

        return matchName && matchCategory;
    });

    renderProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);

class Penghitung {
    #angka = 0;

    constructor() {
        this.#angka = 0;
    }

    tambah() {
        this.#angka++;
        return this.#angka;
    }
    
    kurang(){
        if (this.#angka > 0) {
            this.#angka--;
        }

        return this.#angka;
    }
}

const penghitung = new Penghitung();

const angka = document.getElementById("angka");
const tombolTambah = document.getElementById("tambah");
const tombolKurang = document.getElementById("kurang");

tombolTambah.addEventListener("click", function() {
    angka.innerText = penghitung.tambah();
});


tombolKurang.addEventListener("click", function() {
    angka.innerText = penghitung.kurang();
});
renderProducts(product);