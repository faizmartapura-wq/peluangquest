
// =====================================
// PELUANGQUEST - HALAMAN UTAMA
// =====================================

function mulaiBelajar() {

    document.getElementById("misi").scrollIntoView({
        behavior: "smooth"
    });

}

function bukaMisi(nomor) {

    const halamanMisi = {
        1: "misi1.html",
        2: "misi2.html",
        3: "misi3.html",
        4: "misi4.html"
    };

    if (halamanMisi[nomor]) {

        window.location.href =
            halamanMisi[nomor];

    }

}

console.log("PeluangQuest berhasil dijalankan!");
