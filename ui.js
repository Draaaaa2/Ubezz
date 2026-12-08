/* Tambahan tampilan: hero picker, progres pesanan, link WA, animasi */
var HEROES = "Aamon,Akai,Aldous,Alice,Alpha,Alucard,Angela,Argus,Arlott,Atlas,Aulus,Aurora,Badang,Balmond,Bane,Barats,Baxia,Beatrix,Belerick,Benedetta,Brody,Bruno,Carmilla,Cecilion,Chang'e,Chip,Chou,Cici,Claude,Clint,Cyclops,Diggie,Dyrroth,Edith,Esmeralda,Estes,Floryn,Fanny,Faramis,Floryn,Franco,Fredrinn,Freya,Gatotkaca,Gloo,Gord,Granger,Grock,Guinevere,Gusion,Hanabi,Hanzo,Harith,Harley,Hayabusa,Helcurt,Hilda,Hylos,Irithel,Ixia,Jawhead,Johnson,Joy,Julian,Kadita,Kagura,Kaja,Kalea,Karina,Karrie,Khaleed,Khufra,Kimmy,Lancelot,Lapu-Lapu,Layla,Leomord,Lesley,Ling,Lolita,Lukas,Lunox,Luo Yi,Lylia,Marcel,Martis,Masha,Mathilda,Melissa,Minotaur,Minsitthar,Miya,Moskov,Nana,Natalia,Natan,Nolan,Novaria,Obsidia,Odette,Paquito,Pharsa,Phoveus,Popol dan Kupa,Rafaela,Roger,Ruby,Saber,Selena,Silvanna,Sora,Sun,Suyou,Terizla,Thamuz,Tigreal,Uranus,Vale,Valentina,Valir,Vexana,Wanwan,X.Borg,Xavier,Yi Sun-shin,Yin,Yu Zhong,Yve,Zetian,Zhask,Zhuxin,Zilong".split(",");
var picked = [];

function renderSelectedHeroes() {
    var area = $("selectedHeroGrid");
    area.innerHTML = "";

    picked.forEach(function (h) {
        var d = document.createElement("div");
        d.className = "hr on";

        var namaFile = slug(h);

        d.innerHTML =
            '<span class="av">' +
                h[0] +
                '<img src="image/heroes/' + namaFile + '.png" ' +
                'data-b="image/heroes/' + namaFile + '" ' +
                'alt="' + h + '" onerror="imgNext(this)">' +
            '</span>' +
            '<small>' + h + '</small>';

        area.appendChild(d);
    });
}

/* coba .png, lalu .webp / .jpg / .jpeg; kalau tidak ada, hapus gambar (tampil huruf depan) */
function imgNext(el) { var x = ["webp", "jpg", "jpeg"], i = +el.dataset.i || 0; if (i < x.length) { el.dataset.i = i + 1; el.src = el.dataset.b + "." + x[i]; } else el.remove(); }

function slug(n) {
    var namaFile = {
        "Yi Sun-shin": "yi shun-shin"
    };

    return namaFile[n] || n.toLowerCase().replace(/[^a-z0-9]/g, "");
}


function renderHeroes(f) {
    var g = $("heroGrid"); g.innerHTML = "";
    HEROES.filter(function (h) { return h.toLowerCase().indexOf(f) > -1; }).forEach(function (h) {
        var d = document.createElement("button");
        d.type = "button"; d.className = "hr" + (picked.indexOf(h) > -1 ? " on" : "");
        d.innerHTML = '<span class="av">' + h[0] + '<img src="image/heroes/' + slug(h) + '.png" data-b="image/heroes/' + slug(h) + '" alt="" loading="lazy" onerror="imgNext(this)"></span><small>' + h + '</small>';
        

d.onclick = function () {
    var i = picked.indexOf(h);

    if (i > -1) {
        // Batalkan pilihan hero
        picked.splice(i, 1);
    } else {
        // Batasi maksimal 3 hero
        if (picked.length >= 3) {
            $("err").textContent = "Maksimal hanya boleh memilih 3 hero.";
            return;
        }

        picked.push(h);
    }

    $("err").textContent = "";
    $("hero").value = picked.join(", ");

    // Perbarui tampilan pilihan
    renderHeroes("");
    renderSelectedHeroes();

    $("heroCount").textContent = picked.length
        ? "Terpilih (" + picked.length + "/3): " + picked.join(", ")
        : "Belum ada hero dipilih";

    prog();
};


        g.appendChild(d);
    });
    if (!g.children.length) g.innerHTML = '<p class="rank-hint">Hero tidak ditemukan.</p>';
}


$("hsearch").oninput = function () {
    var teks = this.value.toLowerCase().trim();

    // Jika kolom pencarian dikosongkan, hapus semua pilihan
    if (!teks) {
        picked = [];
        $("hero").value = "";
        $("heroCount").textContent = "Belum ada hero dipilih";
        $("err").textContent = "";

        renderHeroes("");
        renderSelectedHeroes();
        prog();
        return;
    }

    var kata = teks.split(/\s+/).filter(Boolean);
    var hasil = [];
    var posisi = 0;

    while (posisi < kata.length) {
        var ditemukan = null;
        var jumlahKata = 0;

        HEROES.forEach(function (h) {
            var bagian = h.toLowerCase().split(/\s+/);

            if (bagian.length > jumlahKata &&
                bagian.every(function (k, i) {
                    return kata[posisi + i] === k;
                })) {
                ditemukan = h;
                jumlahKata = bagian.length;
            }
        });

        if (ditemukan) {
            if (hasil.indexOf(ditemukan) === -1) {
                hasil.push(ditemukan);
            }
            posisi += jumlahKata;
        } else {
            break;
        }
    }

    if (posisi === kata.length && hasil.length > 0) {
        if (hasil.length > 3) {
            picked = hasil.slice(0, 3);
            $("err").textContent = "Maksimal hanya boleh memilih 3 hero.";
        } else {
            picked = hasil;
            $("err").textContent = "";
        }

        $("hero").value = picked.join(", ");
        $("heroCount").textContent =
            "Terpilih (" + picked.length + "/3): " + picked.join(", ");

        renderHeroes("");
        renderSelectedHeroes();

    } else {
        // Nama tidak cocok, kosongkan pilihan sebelumnya
        picked = [];
        $("hero").value = "";
        $("heroCount").textContent = "Belum ada hero dipilih";

        renderHeroes(kata[kata.length - 1] || "");
        renderSelectedHeroes();
    }

    prog();
};


renderHeroes("");

function prog() {
    var d = [
        ["uid", "nick", "email"].every(function (k) { return $(k).value.trim(); }) && picked.length >= 3,
        sel >= 0 || !!selectedSubPaket,
        !!selectedSubPaket || (sel >= 0 && batasOrder >= 1 && q() >= 1),
        $("wa").value.trim().length >= 9,
        false
    ];
    var n = 0;
    document.querySelectorAll("#steps li").forEach(function (li, i) { li.classList.toggle("ok", d[i]); if (d[i]) n++; });
    $("roman").textContent = ["I", "II", "III", "IV", "V"][Math.min(n, 4)];
    document.querySelectorAll("#stars i").forEach(function (s, i) { s.classList.toggle("on", i < Math.max(n, 1)); });
    $("sJml").textContent = selectedSubPaket ? "1 paket" : (sel >= 0 ? q() + " bintang" : "-");
}
var _upd = upd; upd = function () { _upd(); prog(); };
["uid", "nick", "email", "wa"].forEach(function (k) { $(k).addEventListener("input", prog); });

var _go = $("go").onclick;
$("go").onclick = function () {
    if (picked.length < 3) { $("err").textContent = "Pilih minimal 3 hero request."; return; }
    _go();
};


prog();
