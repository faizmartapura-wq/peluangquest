
// ================================
// MISI 1 - MENGENAL PELUANG
// ================================

const aktivitasSelesai = {
    cuaca: false,
    eksplorasi: false,
    tantangan: false
};

const objekDipelajari = new Set();
const tantanganSelesai = new Set();

let daduDipilih = [];

// PROGRESS PEMBELAJARAN

function updateProgress() {

    const jumlah = Object.values(
        aktivitasSelesai
    ).filter(Boolean).length;

    const persen = jumlah / 3 * 100;

    document.getElementById(
        "missionProgress"
    ).style.width = persen + "%";

    document.getElementById(
        "progressText"
    ).textContent =
        jumlah + " dari 3 aktivitas selesai";

    if (jumlah === 3) {

        const message = document.getElementById(
            "completionMessage"
        );

        message.classList.add("completed");

        message.textContent =
            "🏆 Selamat! Kamu mendapatkan penghargaan " +
            "Penjelajah Ruang Sampel. Misi 1 selesai!";

        try {
            localStorage.setItem(
                "peluangquest_misi1",
                "completed"
            );
        } catch (error) {
            console.warn("Progres tidak dapat disimpan.");
        }
    }
}

// AKTIVITAS 1 - PERTANYAAN CUACA

function jawabCuaca(jawaban, tombol) {

    const feedback = document.getElementById(
        "weatherFeedback"
    );

    document.querySelectorAll(
        ".answer-options button"
    ).forEach(button => {
        button.classList.remove("correct", "wrong");
    });

    if (jawaban === 1) {

        tombol.classList.add("correct");

        feedback.className = "feedback success";

        feedback.textContent =
            "🎉 Tepat sekali! Peluang hujan 70% " +
            "berarti hujan lebih mungkin terjadi, " +
            "tetapi belum tentu pasti hujan.";

        aktivitasSelesai.cuaca = true;

        updateProgress();

    } else {

        tombol.classList.add("wrong");

        feedback.className = "feedback error";

        feedback.textContent =
            "Belum tepat. Peluang 70% bukan berarti " +
            "suatu kejadian pasti terjadi. " +
            "Silakan coba kembali!";
    }
}

// AKTIVITAS 2 - RUANG SAMPEL

function pilihObjek(objek, tombol) {

    const visual = document.getElementById(
        "sampleVisual"
    );

    const ruang = document.getElementById(
        "sampleSpace"
    );

    const jumlah = document.getElementById(
        "sampleCount"
    );

    const penjelasan = document.getElementById(
        "sampleExplanation"
    );

    document.querySelectorAll(
        ".object-buttons button"
    ).forEach(button => {
        button.classList.remove("active");
    });

    tombol.classList.add("active");

    if (objek === "koin") {

        visual.innerHTML = `
            <div class="sample-coin">A</div>
            <div class="sample-coin">G</div>
        `;

        ruang.textContent = "S = {A, G}";
        jumlah.textContent = "n(S) = 2";

        penjelasan.textContent =
            "Satu koin memiliki dua kemungkinan hasil, " +
            "yaitu sisi Angka (A) dan Gambar (G).";

    } else if (objek === "dadu") {

        visual.innerHTML = `
            <span class="sample-dice">⚀</span>
            <span class="sample-dice">⚁</span>
            <span class="sample-dice">⚂</span>
            <span class="sample-dice">⚃</span>
            <span class="sample-dice">⚄</span>
            <span class="sample-dice">⚅</span>
        `;

        ruang.textContent =
            "S = {1, 2, 3, 4, 5, 6}";

        jumlah.textContent = "n(S) = 6";

        penjelasan.textContent =
            "Satu dadu memiliki enam titik sampel, " +
            "yaitu angka 1 sampai 6.";

    } else if (objek === "dua-koin") {

        const pasangan = ["AA", "AG", "GA", "GG"];

        visual.innerHTML = pasangan.map(pair => `
            <div class="coin-pair">
                <div class="sample-coin">
                    ${pair[0]}
                </div>
                <div class="sample-coin">
                    ${pair[1]}
                </div>
            </div>
        `).join("");

        ruang.textContent =
            "S = {AA, AG, GA, GG}";

        jumlah.textContent = "n(S) = 4";

        penjelasan.textContent =
            "Dua koin memiliki empat kemungkinan hasil. " +
            "AG dan GA merupakan hasil yang berbeda " +
            "karena urutan koin pertama dan kedua berbeda.";
    }

    objekDipelajari.add(objek);

    if (objekDipelajari.size === 3) {
        aktivitasSelesai.eksplorasi = true;
    }

    updateProgress();
}

// AKTIVITAS 3 - TANTANGAN DADU

function pilihDadu(angka, tombol) {

    if (daduDipilih.includes(angka)) {

        daduDipilih = daduDipilih.filter(
            nomor => nomor !== angka
        );

        tombol.classList.remove("selected");

    } else {

        daduDipilih.push(angka);

        tombol.classList.add("selected");
    }

    daduDipilih.sort((a, b) => a - b);

    document.getElementById(
        "selectedText"
    ).textContent =
        "Mata dadu dipilih: " +
        (daduDipilih.length
            ? daduDipilih.join(", ")
            : "belum ada");

    document.getElementById(
        "challengeFeedback"
    ).className = "feedback";
}

function gantiTantangan() {

    daduDipilih = [];

    document.querySelectorAll(
        ".dice-selection button"
    ).forEach(button => {
        button.classList.remove("selected");
    });

    document.getElementById(
        "selectedText"
    ).textContent =
        "Mata dadu dipilih: belum ada";

    document.getElementById(
        "challengeFeedback"
    ).className = "feedback";
}

function periksaTantangan() {

    const kejadian = document.getElementById(
        "eventSelect"
    ).value;

    const feedback = document.getElementById(
        "challengeFeedback"
    );

    const kunci = {
        genap: [2, 4, 6],
        prima: [2, 3, 5],
        mustahil: []
    };

    const penjelasan = {
        genap:
            "Mata dadu genap adalah 2, 4, dan 6.",
        prima:
            "Mata dadu prima adalah 2, 3, dan 5. " +
            "Angka 1 bukan bilangan prima.",
        mustahil:
            "Tidak ada mata dadu lebih dari 6. " +
            "Kejadian ini disebut kejadian mustahil."
    };

    const jawabanBenar = kunci[kejadian];

    const benar =
        daduDipilih.length === jawabanBenar.length &&
        jawabanBenar.every(
            angka => daduDipilih.includes(angka)
        );

    if (benar) {

        feedback.className = "feedback success";

        tantanganSelesai.add(kejadian);

        feedback.textContent =
            "🎉 Hebat! " +
            penjelasan[kejadian] +
            " Tantangan selesai: " +
            tantanganSelesai.size + "/3.";

        if (tantanganSelesai.size === 3) {
            aktivitasSelesai.tantangan = true;
        }

        updateProgress();

    } else {

        feedback.className = "feedback error";

        feedback.textContent =
            "Jawaban belum tepat. " +
            "Periksa kembali mata dadu yang dipilih.";
    }
}

updateProgress();
