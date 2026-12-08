/* =========================================================
   1. FUNGSI BANTU
========================================================= */

// Mengambil elemen berdasarkan ID
function $(id) {
    return document.getElementById(id);
}


// Format angka menjadi Rupiah
function rp(x) {
    return "Rp" + x.toLocaleString("id-ID");
}


// Membuat link WhatsApp admin
var waLink =
    "https://wa.me/" +
    ADMIN_WA +
    "?text=" +
    encodeURIComponent(
        "Halo admin Ubez Joki, saya mau tanya soal joki ML."
    );


/* =========================================================
   2. KOMPONEN HEADER DAN NAVIGASI
========================================================= */

(function () {

    var pg = document.body.dataset.page;
    var m = "";

    // Informasi berjalan pada bagian atas website
    var info = [
        "Pastikan ID game benar",
        "Proses cepat • Aman",
        "Order & bayar via WhatsApp",
        "Estimasi 12–48 jam"
    ];


    // Membuat teks berjalan
    for (var i = 0; i < 8; i++) {

        info.forEach(function (t) {
            m += "<span>" + t + "</span>";
        });

    }


    // Fungsi membuat link navigasi
    function a(h, t, k, c) {

        return '<a href="' + h + '" class="' +
            (c || "") +
            (pg === k ? " act" : "") +
            '">' + t + "</a>";

    }


    // Menampilkan header
    $("hdr").innerHTML =

        '<div class="bar">' +
            '<div class="track">' + m + '</div>' +
        '</div>' +

        '<header class="nav">' +
            '<div class="in">' +

                '<a href="index.html" class="brand" aria-label="Ubez Joki">' +
                    '<img src="image/logo-icon.png" alt="">' +
                    '<span class="bn">UBEZ<b>JOKI</b></span>' +
                '</a>' +

                '<nav>' +

                    a("index.html", "Beranda", "home", "hm") +

                    a("joki-rank.html", "Joki Rank", "rank") +

                    a("joki-gendong.html", "Joki Gendong", "gendong") +

                '</nav>' +

            '</div>' +
        '</header>';


    /* =====================================================
       3. KOMPONEN FOOTER
    ===================================================== */

    // Format nomor WhatsApp admin
    var num = ("0" + ADMIN_WA.replace(/^62/, ""))
        .replace(/(\d{4})(\d{4})(\d+)/, "$1-$2-$3");


    // Ikon Instagram SVG
    var ig =

        '<svg viewBox="0 0 24 24">' +
            '<rect x="3" y="3" width="18" height="18" rx="5" ' +
                'fill="none" stroke="currentColor" stroke-width="2"/>' +

            '<circle cx="12" cy="12" r="4" ' +
                'fill="none" stroke="currentColor" stroke-width="2"/>' +

            '<circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>' +
        '</svg>';


    // Ikon TikTok SVG
    var tt =

        '<svg viewBox="0 0 24 24">' +
            '<path fill="currentColor" d="' +
                'M19.5 7.2a6.7 6.7 0 0 1-4.1-1.4v9.1' +
                'a6 6 0 1 1-6-6c.4 0 .8 0 1.2.1v3.3' +
                'a2.8 2.8 0 1 0 1.5 2.6V1h3.4' +
                'c.2 2.5 1.9 4.5 4 4.9z"/>' +
        '</svg>';


    // Menampilkan footer
    $("ftr").innerHTML =

        '<footer class="foot">' +

            '<div class="in">' +

                '<small class="cap">CHAT KAMI, DIBALAS CEPAT</small>' +

                '<a class="yl lg" href="' + waLink + '" target="_blank" rel="noopener">' +
                    num +
                '</a>' +

                '<div class="soc">' +

                    '<a href="' + SOSMED.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' +
                        ig +
                    '</a>' +

                    '<a href="' + SOSMED.tiktok + '" target="_blank" rel="noopener" aria-label="TikTok">' +
                        tt +
                    '</a>' +

                '</div>' +

                '<div class="giant">UBEZJOKI</div>' +

                '<p class="cp">© 2026 Ubez Joki. Semua hak dilindungi.</p>' +

            '</div>' +

        '</footer>' 


    /* =====================================================
       4. INTRO ANIMATION
    ===================================================== */

    // Intro hanya muncul di halaman utama
    if (pg === "home") {

        var it = document.createElement("div");

        it.className = "intro-screen";

        it.innerHTML =

            '<div class="intro-content">' +

                '<div class="intro-glow"></div>' +

                '<img src="image/logouj.png" alt="Logo Ubez Joki" class="intro-logo">' +

                '<h2>UBEZ JOKI</h2>' +

                '<p>AMAN DAN TERPERCAYA</p>' +

            '</div>';


        document.body.appendChild(it);


        // Menghapus intro setelah 1,3 detik
        setTimeout(function () {
            it.remove();
        }, 1300);


        /* =================================================
           5. POPUP SOSIAL MEDIA
        ================================================= */

        // Fungsi membuat link sosial media
        function lk(u, t) {

            return (u && u !== "#")

                ? '<p><strong>Klik di sini</strong> untuk follow ' +
                    '<a href="' + u + '" target="_blank" rel="noopener">' +
                    t +
                    '</a> Ubez Joki</p>'

                : "";

        }


        // Menggabungkan seluruh link sosial media
        var fol =

            lk(SOSMED.instagram, "INSTAGRAM") +

            lk(SOSMED.tiktok, "TIKTOK") +

            lk(SOSMED.whatsapp, "CHANNEL WHATSAPP");


        // Membuat elemen popup
        var pp = document.createElement("div");

        pp.className = "popup-overlay";
        pp.id = "popupOverlay";


        pp.innerHTML =

            '<div class="popup-box">' +

                '<button class="popup-close" id="popupClose" aria-label="Tutup">' +
                    '&times;' +
                '</button>' +

                '<div class="popup-header">' +
                    '<span class="popup-step">1/1</span>' +
                    '<h2>Informasi & Cara Order</h2>' +
                '</div>' +

                '<div class="popup-content">' +

                    '<div class="pc-order">' +

                        '<p class="pc-t">Cara Order:</p>' +

                        '<ol>' +
                            '<li>Pilih layanan: Joki Rank atau Joki Gendong</li>' +
                            '<li>Isi data akun dengan benar</li>' +
                            '<li>Pilih paket & jumlah, lalu klik "Order sekarang"</li>' +
                            '<li>Kirim pesan otomatis ke admin WhatsApp & lakukan pembayaran (QRIS)</li>' +
                        '</ol>' +

                        '<p class="pc-est">' +
                            '*Estimasi pengerjaan 12–48 jam tergantung jumlah pesanan.' +
                        '</p>' +

                    '</div>' +

                    (
                        fol

                            ? '<p><strong>Follow Sosial Media Ubez Joki:</strong></p>' +
                                fol +
                                '<p class="pc-s">Info promo, berita, link mabar, dll ada di sini semuanya.</p>'

                            : ""
                    ) +

                    '<label class="popup-checkbox">' +
                        '<input type="checkbox" id="dontShowAgain">' +
                        ' Jangan tampilkan lagi' +
                    '</label>' +

                '</div>' +

            '</div>';


        document.body.appendChild(pp);


        /* =================================================
           6. FUNGSI TUTUP POPUP
        ================================================= */

        function tutup() {

            pp.classList.remove("show");

            try {

                if ($("dontShowAgain").checked) {

                    localStorage.setItem("hideUbezPopup", "true");

                }

            } catch (e) {}

        }


        // Tombol tutup popup
        $("popupClose").onclick = tutup;


        // Menutup popup ketika area luar diklik
        pp.onclick = function (e) {

            if (e.target === pp) {
                tutup();
            }

        };


        // Menutup popup menggunakan tombol Escape
        document.addEventListener("keydown", function (e) {

            if (e.key === "Escape") {
                tutup();
            }

        });


        /* =================================================
           7. PENGATURAN TAMPILAN POPUP
        ================================================= */

        var sembunyi = false;

        try {

            sembunyi = localStorage.getItem("hideUbezPopup");

        } catch (e) {}


        // Popup muncul jika belum memilih jangan tampilkan lagi
        if (!sembunyi) {

            setTimeout(function () {

                pp.classList.add("show");

            }, 1400);

        }

    }


    /* =====================================================
       8. ANIMASI SCROLL
    ===================================================== */

    var io = new IntersectionObserver(

        function (es) {

            es.forEach(function (e) {

                if (e.isIntersecting) {

                    e.target.classList.add("vis");

                    io.unobserve(e.target);

                }

            });

        },

        {
            threshold: 0.08
        }

    );


    // Mengaktifkan animasi untuk semua elemen rv
    document.querySelectorAll(".rv").forEach(function (el) {

        io.observe(el);

    });


})();
