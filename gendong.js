/* ===== DATA PAKET JOKI GENDONG — INI CONTOH, ganti nama & harga sesuai tokomu ===== */
var GENDONG = [
    { g: "Gendong Berbonus", items: [
        { n: "10 Bintang Epic Bonus 2", p: 80000 },
        { n: "10 Bintang Legend Bonus 2", p: 90000 },
        { n: "10 Bintang Mythic Bonus 2", p: 120000 },
        { n: "10 Bintang Honor Bonus 2", p: 140000 }
    ]},
    { g: "Gendong Per Bintang", items: [
        { n: "Grandmaster / Bintang", p: 5000 },
        { n: "Epic / Bintang", p: 6000 },
        { n: "Legend / Bintang", p: 7000 },
        { n: "Mythic / Bintang", p: 10000 }
    ]}
];
var ROLES = ["Exp Lane", "Mid Lane", "Roam", "Jungle", "Gold Lane"];
var gSel = null, gRole = [];

function qn() { return Math.max(1, parseInt($("qty").value) || 1); }

/* Render paket */
GENDONG.forEach(function (gr) {
    var h = document.createElement("h3"); h.className = "sub"; h.textContent = gr.g; $("gPk").appendChild(h);
    var grid = document.createElement("div"); grid.className = "pk-grid";
    gr.items.forEach(function (x) {
        var d = document.createElement("div"); d.className = "pk-item";
        d.innerHTML = '<div class="pk-top"><div class="pk-title">' + x.n + '</div></div><div class="pk-bottom"><div class="pk-price">' + rp(x.p) + '</div></div>';
        d.onclick = function () {
            gSel = x;
            document.querySelectorAll("#gPk .pk-item").forEach(function (c) { c.classList.remove("on"); });
            d.classList.add("on"); upd();
        };
        grid.appendChild(d);
    });
    $("gPk").appendChild(grid);
});

/* Render role */
ROLES.forEach(function (r) {
    var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = r;
    b.onclick = function () {
        var i = gRole.indexOf(r); if (i > -1) gRole.splice(i, 1); else gRole.push(r);
        b.classList.toggle("on"); upd();
    };
    $("roles").appendChild(b);
});

/* Ringkasan & progres */
function upd() {
    var n = qn();
    $("sum").textContent = gSel ? gSel.n : "Belum dipilih";
    $("sJml").textContent = gSel ? n + "x" : "-";
    $("tot").textContent = gSel ? rp(gSel.p * n) : "Rp0";
    var d = [!!($("nick").value.trim() && $("uid").value.trim() && gRole.length), !!gSel, !!gSel, $("wa").value.trim().length >= 9, false], c = 0;
    document.querySelectorAll("#steps li").forEach(function (li, i) { li.classList.toggle("ok", d[i]); if (d[i]) c++; });
    $("roman").textContent = ["I", "II", "III", "IV", "V"][Math.min(c, 4)];
    document.querySelectorAll("#stars i").forEach(function (s, i) { s.classList.toggle("on", i < Math.max(c, 1)); });
}
["nick", "uid", "wa", "qty"].forEach(function (k) { $(k).addEventListener("input", upd); });
$("mn").onclick = function () { $("qty").value = Math.max(1, qn() - 1); upd(); };
$("pl").onclick = function () { $("qty").value = qn() + 1; upd(); };

/* Kirim pesanan ke WhatsApp */
$("go").onclick = function () {
    if (!$("nick").value.trim() || !$("uid").value.trim() || !gRole.length) { $("err").textContent = "Lengkapi nickname, User ID & Server, dan role."; return; }
    if (!gSel) { $("err").textContent = "Pilih paket terlebih dahulu."; return; }
    if ($("wa").value.trim().length < 9) { $("err").textContent = "Isi nomor WhatsApp kamu."; return; }
    $("err").textContent = "";
    var n = qn();
    var m = "*PESANAN JOKI GENDONG ML*\n\nPaket: " + gSel.n + "\nJumlah: " + n + "\nTotal: " + rp(gSel.p * n) +
        "\n\nNickname: " + $("nick").value + "\nUser ID: " + $("uid").value + "\nRole: " + gRole.join(", ") +
        "\nJam bermain: " + ($("jam").value || "-") + "\nCatatan: " + ($("note").value || "-") + "\nNo. WA: " + $("wa").value +
        "\n\nPembayaran: QRIS (mohon kirimkan QRIS)";
    window.open("https://wa.me/" + ADMIN_WA + "?text=" + encodeURIComponent(m), "_blank");
};
upd();
