/* KONFIGURASI ADMIN & PAKET */
/* ADMIN_WA ada di config.js */

/* Data Paket Per Bintang (Seperti Gambar 1) */
var PAKET = [
    { n: "Master / Bintang", p: 3000, disc: "10%" },
    { n: "Grandmaster / Bintang", p: 4000, disc: "15%" },
    { n: "Epic / Bintang", p: 4000, disc: "20%" },
    { n: "Legend / Bintang", p: 5000, disc: "25%" },
    { n: "Mythic / Bintang", p: 8000, disc: "30%" },
    { n: "Mythic Honor / Bintang", p: 8000, disc: "30%" },
    { n: "Mythic Glory / Bintang", p: 13000, disc: "35%" },
    { n: "Mythic Immortal / Bintang", p: 18000, disc: "40%" }
];

var rankImages = [
    "image/master.png", "image/grandmaster.png", "image/epic.png", "image/legend.png",
    "image/mythic.png", "image/mythic-honor.png", "image/mythic-glory.png", "image/mythic-immortal.png"
];

/* Data Kategori Paket Rank (Tombol Besar) */
var PAKET_RANK = [
    { n: "Paket Master", img: "image/master.png" },
    { n: "Paket Grandmaster", img: "image/grandmaster.png" },
    { n: "Paket Epic", img: "image/epic.png" },
    { n: "Paket Legend", img: "image/legend.png" },
    { n: "Paket Mythic", img: "image/mythic.png" }
];

/* Data Sub-Paket (Harga Spesifik per Rank - Sesuai Gambar 2,3,4,5) */
var SUB_PAKET = {
    "Paket Master": [
        { n: "Master V - Master I", p: 50000 },
        { n: "Master V - GM V", p: 100000 }
    ],
    "Paket Grandmaster": [
        { n: "GM V - Epic V", p: 125000 },
        { n: "GM V - Legend V", p: 275089 },
        { n: "GM I - Mythic", p: 350089 },
        { n: "GM II - Mythic", p: 375089 },
        { n: "GM III - Mythic", p: 400089 },
        { n: "GM IV - Mythic", p: 425089 },
        { n: "GM V - Mythic", p: 450089 }
    ],
    "Paket Epic": [
        { n: "Epic V - Legend V", p: 150089 },
        { n: "Epic I - Mythic", p: 205089 },
        { n: "Epic II - Mythic", p: 235089 },
        { n: "Epic III - Mythic", p: 265089 },
        { n: "Epic IV - Mythic", p: 295089 },
        { n: "Epic V - Mythic", p: 325089 }
    ],
    "Paket Legend": [
        { n: "Legend V - Mythic", p: 175089 },
        { n: "Legend V - Mythic Honor", p: 395089 },
        { n: "Legend V - Mythic Glory", p: 720089 },
        { n: "Legend V - Mythic Immortal", p: 1620089 }
    ],
    "Paket Mythic": [
        { n: "Open Grading (Auto Star 15)", p: 110089 },
        { n: "Mythic Grading - Mythic Honor (25)", p: 220089 },
        { n: "Mythic Grading - Mythic Glory (50)", p: 545089 },
        { n: "Mythic Grading - Mythic Immortal (100)", p: 1445089 }
    ]
};

var sel = -1;
var selectedSubPaket = null; // Menyimpan paket rank yang dipilih dari sub-menu
var rankAwal = 0;
var batasOrder = 0;
var totalAwal = 0;

function $(id) { return document.getElementById(id); }
function rp(x) { return "Rp" + x.toLocaleString("id-ID"); }

/* ==========================================
   1. LOGIKA POP-UP & CAROUSEL
========================================== */
document.addEventListener("DOMContentLoaded", function() {
    // Pop Up
    const popup = document.getElementById("popupOverlay");
    const closeBtn = document.getElementById("popupClose");
    const dontShowAgain = document.getElementById("dontShowAgain");
    const isHidden = localStorage.getItem("hideUbezPopup");

    if (!isHidden && popup) { setTimeout(() => { popup.classList.add("show"); }, 1000); }
    if(closeBtn) {
        closeBtn.addEventListener("click", function() {
            popup.classList.remove("show");
            if (dontShowAgain && dontShowAgain.checked) { localStorage.setItem("hideUbezPopup", "true"); }
        });
    }

    // Carousel
    const carousel = document.getElementById("bannerCarousel");
    const slides = document.querySelectorAll(".carousel-slide");
    const dotsContainer = document.getElementById("carouselDots");
    const btnPrev = document.getElementById("btnPrev");
    const btnNext = document.getElementById("btnNext");

    if (slides.length > 1 && carousel) {
        let currentIndex = 0, autoPlayInterval;
        slides.forEach((_, index) => {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            if (index === 0) dot.classList.add("active");
            dot.addEventListener("click", () => goToSlide(index));
            dotsContainer.appendChild(dot);
        });
        const dots = document.querySelectorAll(".dot");
        function updateCarousel() {
            carousel.style.transform = `translateX(-${currentIndex * 100}%)`;
            dots.forEach((dot, index) => { dot.classList.toggle("active", index === currentIndex); });
        }
        function goToSlide(index) {
            currentIndex = index;
            if (currentIndex >= slides.length) currentIndex = 0;
            if (currentIndex < 0) currentIndex = slides.length - 1;
            updateCarousel(); resetAutoPlay();
        }
        function nextSlide() { goToSlide(currentIndex + 1); }
        function prevSlide() { goToSlide(currentIndex - 1); }
        if(btnNext) btnNext.addEventListener("click", nextSlide);
        if(btnPrev) btnPrev.addEventListener("click", prevSlide);
        function startAutoPlay() { autoPlayInterval = setInterval(nextSlide, 4000); }
        function resetAutoPlay() { clearInterval(autoPlayInterval); startAutoPlay(); }
        startAutoPlay();

        let touchStartX = 0, touchEndX = 0;
        carousel.addEventListener("touchstart", (e) => { touchStartX = e.changedTouches[0].screenX; clearInterval(autoPlayInterval); }, { passive: true });
        carousel.addEventListener("touchend", (e) => { touchEndX = e.changedTouches[0].screenX; handleSwipe(); startAutoPlay(); }, { passive: true });
        function handleSwipe() {
            const swipeThreshold = 50;
            if (touchEndX < touchStartX - swipeThreshold) { nextSlide(); }
            if (touchEndX > touchStartX + swipeThreshold) { prevSlide(); }
        }
    }
});

/* ==========================================
   2. RENDER KARTU PAKET JOKI
========================================== */
function renderPaket(data, containerId, isRank = false) {
    var container = $(containerId);
    if(!container) return;
    container.innerHTML = ""; // Bersihkan container

    data.forEach(function (x, i) {
        var div = document.createElement("div");
        div.className = "pk-item";

        // HTML di dalam kartu
        var htm = `
            <div class="pk-top">
                <div class="pk-title">${x.n}</div>
                <img src="${isRank ? x.img : rankImages[i]}" class="pk-img" alt="Rank" onerror="this.style.display='none'">
            </div>
            <div class="pk-bottom">
                ${!isRank ? `<div class="pk-price">${rp(x.p)} <span>${rp(Math.round(x.p/(1-parseInt(x.disc)/100)/100)*100)}</span></div>` : ''}
                <div class="pk-badge-instan">INSTAN</div>
                ${!isRank ? `<div class="pk-badge-disc">Disc ${x.disc}</div>` : ''}
            </div>
        `;
        div.innerHTML = htm;

        
// Event Klik
div.onclick = function () {
    if (isRank) {
        // Batalkan semua pilihan Per Bintang
        sel = -1;
        [].forEach.call($("pk").children, function (c) {
            c.classList.remove("on");
        });

        // Pilih kategori Paket Rank
        [].forEach.call(container.children, function (c, j) {
            c.classList.toggle("on", j === i);
        });

        // Tampilkan Sub Menu Paket Rank
        $("rankSubOptions").style.display = "block";
        $("rankSubTitle").textContent = "Pilihan " + x.n;
        renderSubPaket(x.n);

        // Reset pilihan paket sebelumnya
        selectedSubPaket = null;
        rankAwal = 0;
        totalAwal = 0;
        batasOrder = 0;

        $("qty").disabled = true;
        $("qty").value = 1;
        $("rankResult").style.display = "none";

        upd();

    } else {
        // Batalkan semua pilihan Paket Rank
        selectedSubPaket = null;

        [].forEach.call($("rankPk").children, function (c) {
            c.classList.remove("on");
        });

        // Sembunyikan Sub Menu Paket Rank
        $("rankSubOptions").style.display = "none";

        // Pilih paket Per Bintang
        sel = i;

        [].forEach.call(container.children, function (c, j) {
            c.classList.toggle("on", j === i);
        });

        totalAwal = 0;
        rankAwal = 0;
        batasOrder = 0;

        $("qty").value = 1;
        $("qty").disabled = true;
        $("err").textContent = "";

        tampilRankAwal();
        upd();
    }
};

        container.appendChild(div);
    });
}

/* Render Sub-Paket (Saat Kategori diklik) */
function renderSubPaket(kategoriName) {
    var container = $("rankSubGrid");
    container.innerHTML = ""; // Bersihkan
    var data = SUB_PAKET[kategoriName] || [];

    data.forEach(function (x, i) {
        var div = document.createElement("div");
        div.className = "pk-item";
        
        // Desain kartu sub-paket (Teks Kiri, Harga Bawah, Instan)
        var htm = `
            <div class="pk-top" style="flex-direction: column;">
                <div class="pk-title" style="width: 100%;">${x.n}</div>
            </div>
            <div class="pk-bottom">
                <div class="pk-price">${rp(x.p)}</div>
                <div class="pk-badge-instan">INSTAN</div>
            </div>
        `;
        div.innerHTML = htm;

        div.onclick = function () {
            // Simpan pilihan sub-paket
            selectedSubPaket = x;
            
            // Highlight
            [].forEach.call(container.children, function (c, j) { c.classList.toggle("on", j === i); });
            
            // Paket Rank menggunakan jumlah tetap
sel = 99;
batasOrder = 1;
$("qty").value = 1;
$("qty").disabled = true;
$("rankResult").style.display = "none";

// Perbarui tampilan Rank Awal & Jumlah
tampilRankAwal();

upd();
        };
        container.appendChild(div);
    });
}

// Jalankan Render
renderPaket(PAKET, "pk", false);
renderPaket(PAKET_RANK, "rankPk", true);


/* ==========================================
   3. LOGIKA FORM JOKI
========================================== */
function batas() {
    if (sel === 0) return 16;
    if (sel >= 1 && sel <= 5) return 25;
    if (sel === 6) return 50;
    if (sel === 7) return Infinity;
    return 0;
}


function tampilRankAwal() {
    var area = $("rankAwal");
    area.innerHTML = "";
    $("rankResult").style.display = "none";

    // Jika Paket Rank dipilih, sembunyikan input rank awal
    if (selectedSubPaket) {
        area.innerHTML = '<p class="rank-hint">Paket rank sudah memiliki tujuan rank tetap.</p>';

        $("qty").value = 1;
        $("qty").disabled = true;
        $("qtyHint").textContent = "Jumlah order ditetapkan 1 paket.";

        return;
    }

    if (sel < 0) {
        area.innerHTML = '<p class="rank-hint">Pilih variasi per bintang terlebih dahulu untuk mengisi rank awal.</p>';
        $("qty").value = 1;
        $("qty").disabled = true;
        $("qtyHint").textContent = "Pilih variasi per bintang terlebih dahulu.";
        return;
    }

    var judul = document.createElement("p");
    judul.className = "rank-hint";
    judul.textContent = "Masukkan posisi rank kamu saat ini.";
    area.appendChild(judul);

    if (sel >= 0 && sel <= 3) {
        var tingkat = document.createElement("div");
        var labelTingkat = document.createElement("label");
        labelTingkat.textContent = "Pilih Tingkatan Rank";
        var pilihTingkat = document.createElement("select");
        pilihTingkat.id = "tingkat";

        var daftar = sel === 0 ? ["IV", "III", "II", "I"] : ["V", "IV", "III", "II", "I"];

        daftar.forEach(function (t) {
            var option = document.createElement("option");
            option.value = t;
            option.textContent = "Rank " + t;
            pilihTingkat.appendChild(option);
        });

        tingkat.appendChild(labelTingkat);
        tingkat.appendChild(pilihTingkat);
        area.appendChild(tingkat);

        var bintang = document.createElement("div");
        var labelBintang = document.createElement("label");
        labelBintang.textContent = "Jumlah Bintang Saat Ini";
        var inputBintang = document.createElement("input");
        inputBintang.type = "number";
        inputBintang.id = "awal";
        inputBintang.min = 0;
        inputBintang.value = 0;

        bintang.appendChild(labelBintang);
        bintang.appendChild(inputBintang);
        area.appendChild(bintang);

        pilihTingkat.onchange = hitungRankAwal;

        inputBintang.oninput = function () {
            var max = sel === 0 ? 4 : 5;
            if (this.value !== "") {
                this.value = Math.min(max, Math.max(0, parseInt(this.value) || 0));
            }
            hitungRankAwal();
        };

    } else {
        var label = document.createElement("label");
        label.textContent = "Jumlah Bintang Saat Ini";

        var input = document.createElement("input");
        input.type = "number";
        input.id = "awal";
        input.min = 0;
        input.value = 0;
        input.placeholder = "Masukkan jumlah bintang";

        area.appendChild(label);
        area.appendChild(input);
        input.oninput = hitungRankAwal;
    }

    hitungRankAwal();
}


function hitungRankAwal() {
    if (sel < 0) return;
    var awal = parseInt($("awal").value) || 0;
    awal = Math.max(0, awal);
    var batasRank = batas();

    if (sel === 0) {
        var urutan = { "IV": 0, "III": 1, "II": 2, "I": 3 };
        totalAwal = (urutan[$("tingkat").value] * 4) + awal;
    } else if (sel >= 1 && sel <= 3) {
        var urutan = { "V": 0, "IV": 1, "III": 2, "II": 3, "I": 4 };
        totalAwal = (urutan[$("tingkat").value] * 5) + awal;
    } else {
        totalAwal = awal;
    }

    if (totalAwal > batasRank) {
        $("awal").value = batasRank;
        totalAwal = batasRank;
    }

    $("err").textContent = "";
    rankAwal = totalAwal;

    batasOrder = batasRank === Infinity ? Infinity : Math.max(0, batasRank - totalAwal);
    tampilHasilRank();
}

function tampilHasilRank() {
    $("rankResult").style.display = "block";
    $("bintangAwal").textContent = totalAwal + " bintang";
    $("batasRank").textContent = batas() === Infinity ? "Tidak terbatas" : batas() + " bintang";
    $("sisaBintang").textContent = batasOrder === Infinity ? "Tidak terbatas" : batasOrder + " bintang";
    $("qty").disabled = batasOrder < 1;
    $("qty").max = batasOrder === Infinity ? "" : batasOrder;

    if (batasOrder < 1) {
        $("qty").value = 0;
        $("qtyHint").textContent = "Batas maksimal bintang sudah tercapai.";
    } else {
        var jumlah = parseInt($("qty").value) || 1;
        jumlah = Math.min(Math.max(1, jumlah), batasOrder);
        $("qty").value = jumlah;
        $("qtyHint").textContent = batasOrder === Infinity ? "Jumlah order tidak dibatasi." : "Kamu masih bisa memesan maksimal " + batasOrder + " bintang.";
    }
    upd();
}

function q() {
    var jumlah = parseInt($("qty").value) || 0;
    jumlah = Math.max(0, jumlah);
    if (batasOrder !== Infinity) jumlah = Math.min(jumlah, batasOrder);
    return jumlah;
}

function upd() {
    if (sel < 0 && !selectedSubPaket) {
        $("sum").textContent = "Belum ada paket dipilih";
        $("tot").textContent = "Rp0";
        return;
    }
    
    // Jika yang dipilih adalah sub paket (Paket Rank fix)
    if (selectedSubPaket) {
        $("sum").textContent = selectedSubPaket.n;
        $("tot").textContent = rp(selectedSubPaket.p);
        return;
    }

    // Jika yang dipilih per bintang
    var jumlah = q();
    $("sum").textContent = PAKET[sel].n + " × " + jumlah + " bintang";
    $("tot").textContent = rp(PAKET[sel].p * jumlah);
}

$("qty").oninput = function () {
    var jumlah = parseInt(this.value) || 0;
    jumlah = Math.max(0, jumlah);
    if (batasOrder !== Infinity) jumlah = Math.min(jumlah, batasOrder);
    this.value = jumlah;
    upd();
};

$("mn").onclick = function () {
    if (sel < 0 || batasOrder < 1) return;
    $("qty").value = Math.max(1, q() - 1);
    upd();
};

$("pl").onclick = function () {
    if (sel < 0 || batasOrder < 1) return;
    var jumlah = q() + 1;
    if (batasOrder !== Infinity) jumlah = Math.min(jumlah, batasOrder);
    $("qty").value = jumlah;
    upd();
};

$("go").onclick = function () {
    var f = ["uid", "nick", "email", "hero", "wa"];
    var miss = f.some(function (k) { return !$(k).value.trim(); });
    
    if (miss || (sel < 0 && !selectedSubPaket)) {
        $("err").textContent = !selectedSubPaket && sel < 0 ? "Pilih paket terlebih dahulu." : "Lengkapi semua data wajib dan pilih paket.";
        return;
    }

    var m = "*PESANAN JOKI RANK ML*\n\n";

    if (selectedSubPaket) {
        // Jika pesan Paket Rank Fix
        m += "Paket: " + selectedSubPaket.n + "\n" +
             "Total: " + rp(selectedSubPaket.p) + "\n\n";
    } else {
        // Jika pesan Per Bintang
        if (!$("awal") || $("awal").value === "") {
            $("err").textContent = "Masukkan jumlah bintang awal terlebih dahulu.";
            return;
        }
        if (sel <= 3 && !$("tingkat").value) {
            $("err").textContent = "Pilih tingkatan rank terlebih dahulu.";
            return;
        }
        var jumlah = q();
        if (jumlah < 1 || jumlah > batasOrder) {
            $("err").textContent = "Jumlah order tidak sesuai dengan batas bintang yang tersedia.";
            return;
        }
        var informasiRank = sel <= 3 ? "Tingkatan awal: " + $("tingkat").value + "\n" : "";
        m += "Paket: " + PAKET[sel].n + "\n" +
             "Rank awal: " + PAKET[sel].n.split(" /")[0] + "\n" +
             informasiRank +
             "Bintang awal: " + totalAwal + "\n" +
             "Jumlah order: " + jumlah + " bintang\n" +
             "Sisa batas order: " + (batasOrder === Infinity ? "Tidak terbatas" : batasOrder) + "\n" +
             "Total: " + rp(PAKET[sel].p * jumlah) + "\n\n";
    }

    m += "Pembayaran: QRIS (mohon kirimkan QRIS)\n\n";
    m += "Login via: " + $("login").value + "\n" +
         "User ID: " + $("uid").value + "\n" +
         "Nickname: " + $("nick").value + "\n" +
         "Email/HP/ID: " + $("email").value + "\n" +
         "Hero request: " + $("hero").value + "\n" +
         "Catatan: " + ($("note").value || "-") + "\n" +
         "WA pemesan: " + $("wa").value;

    $("err").textContent = "";
    window.open("https://wa.me/" + ADMIN_WA + "?text=" + encodeURIComponent(m), "_blank");
};