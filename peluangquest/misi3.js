
// ======================================
// PELUANGQUEST - MISI 3
// RAHASIA PELUANG TEORETIK
// ======================================

// 1. DATA DAN PROGRES

const progres = {
    prediksi: false,
    tabel: false,
    pohon: false,
    simulasi: false,
    skala: false,
    kuis: false
};

const tabelDipelajari = new Set();
const pohonDipelajari = new Set();
const skalaDipelajari = new Set();

const simbolDadu = [
    "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"
];

const $ = id => document.getElementById(id);

function persen(nilai) {
    return (nilai * 100).toLocaleString(
        "id-ID",
        { maximumFractionDigits: 2 }
    ) + "%";
}

function desimal(nilai) {
    return nilai.toLocaleString(
        "id-ID",
        { maximumFractionDigits: 4 }
    );
}

function fpb(a, b) {

    while (b !== 0) {
        [a, b] = [b, a % b];
    }

    return a;
}

function pecahan(a, b) {

    if (b === 0) return "—";

    const pembagi = fpb(a, b);

    return `${a / pembagi}/${b / pembagi}`;
}

function rumusPeluang(a, b) {

    return "P(A) = " +
        a + "/" + b +
        " = " + pecahan(a, b) +
        " ≈ " + desimal(a / b) +
        " ≈ " + persen(a / b);
}

// 2. PERTANYAAN PEMANTIK

function jawabPrediksi(jawaban, tombol) {

    document.querySelectorAll(
        ".answer-options button"
    ).forEach(btn => {
        btn.classList.remove("correct", "wrong");
    });

    const feedback = $("predictionFeedback");

    if (jawaban === 7) {

        tombol.classList.add("correct");

        feedback.className = "feedback success";

        feedback.textContent =
            "🎉 Prediksimu tepat! Sekarang mari " +
            "buktikan menggunakan tabel ruang sampel.";

        progres.prediksi = true;

        updateProgress();

    } else {

        tombol.classList.add("wrong");

        feedback.className = "feedback error";

        feedback.textContent =
            "Coba pikirkan kembali. Berapa banyak " +
            "pasangan mata dadu yang dapat menghasilkan " +
            "jumlah 7 dan jumlah 12?";
    }
}

// 3. RUANG SAMPEL DUA DADU

const ruangDadu = [];

for (let a = 1; a <= 6; a++) {

    for (let b = 1; b <= 6; b++) {

        ruangDadu.push({
            dadu1: a,
            dadu2: b,
            jumlah: a + b
        });

    }

}

function cocokKejadian(jumlah, kejadian) {

    if (kejadian === "genap") {
        return jumlah % 2 === 0;
    }

    if (kejadian === "ganjil") {
        return jumlah % 2 !== 0;
    }

    if (kejadian === "kurang4") {
        return jumlah < 4;
    }

    if (kejadian === "bukan7") {
        return jumlah !== 7;
    }

    return jumlah === Number(kejadian);
}

// MODE TABEL

let modeLatihan = false;

function gantiModeTabel(latihan) {

    modeLatihan = latihan;

    $("sumEvent").disabled = latihan;

    $("checkMatrix").hidden = !latihan;

    $("matrixFeedback").className = "feedback";

    renderTabelDadu(false);
}

// MEMBUAT TABEL 6 X 6

function renderTabelDadu(
    interaksiSiswa = true
) {

    const kejadian = $("sumEvent").value;

    let html = `
        <thead>
            <tr>
                <th>D1 / D2</th>
    `;

    for (let i = 1; i <= 6; i++) {
        html += `<th>${i}</th>`;
    }

    html += "</tr></thead><tbody>";

    for (let a = 1; a <= 6; a++) {

        html += `<tr><th>${a}</th>`;

        for (let b = 1; b <= 6; b++) {

            const jumlah = a + b;

            const cocok = cocokKejadian(
                jumlah, kejadian
            );

            if (modeLatihan) {

                html += `
                    <td>
                        <input
                            class="matrix-input"
                            type="number"
                            min="2"
                            max="12"
                            step="1"
                            data-answer="${jumlah}"
                            aria-label="Jumlah dadu ${a} dan ${b}"
                        >
                    </td>
                `;

            } else {

                html += `
                    <td class="${cocok ? "matched" : ""}">
                        <button
                            class="matrix-cell"
                            onclick="lihatPasangan(${a}, ${b})"
                            aria-label="Dadu ${a} dan ${b}, jumlah ${jumlah}${cocok ? ", memenuhi kejadian" : ""}"
                        >
                            ${jumlah}
                        </button>
                    </td>
                `;

            }

        }

        html += "</tr>";
    }

    html += "</tbody>";

    $("diceMatrix").innerHTML = html;

    const anggota = ruangDadu.filter(item =>
        cocokKejadian(item.jumlah, kejadian)
    );

    if (modeLatihan) {

        $("matrixCount").textContent = "—";

        $("matrixProbability").textContent = "—";

        $("matrixFormula").textContent =
            "Lengkapi seluruh tabel terlebih dahulu.";

        $("cellInformation").textContent =
            "Isilah setiap sel dengan jumlah " +
            "mata dadu pertama dan kedua.";

    } else {

        $("matrixCount").textContent =
            anggota.length;

        $("matrixProbability").textContent =
            persen(anggota.length / 36);

        $("matrixFormula").textContent =
            rumusPeluang(anggota.length, 36);

        $("cellInformation").textContent =
            "Sel berwarna ungu memenuhi kejadian pilihanmu.";

        if (interaksiSiswa) {

            tabelDipelajari.add(kejadian);

            if (
                tabelDipelajari.has("7") &&
                tabelDipelajari.has("12")
            ) {
                progres.tabel = true;
            }

        }

    }

    updateProgress();
}

function lihatPasangan(a, b) {

    $("cellInformation").textContent =
        `Pasangan (${a}, ${b}) berarti ` +
        `dadu pertama menunjukkan ${a} dan ` +
        `dadu kedua menunjukkan ${b}. ` +
        `Jumlahnya adalah ${a} + ${b} = ${a + b}.`;

    tabelDipelajari.add($("sumEvent").value);

    if (
        tabelDipelajari.has("7") &&
        tabelDipelajari.has("12")
    ) {

        progres.tabel = true;

        updateProgress();

    }

}

// MEMERIKSA MODE LATIHAN

function periksaTabel() {

    const inputs = document.querySelectorAll(
        ".matrix-input"
    );

    let benar = 0;

    inputs.forEach(input => {

        const valid =
            input.value.trim() !== "" &&
            Number(input.value) ===
            Number(input.dataset.answer);

        input.classList.toggle("valid", valid);

        input.classList.toggle("invalid", !valid);

        if (valid) benar++;

    });

    const feedback = $("matrixFeedback");

    if (benar === 36) {

        feedback.className = "feedback success";

        feedback.textContent =
            "🎉 Hebat! Seluruh 36 sel sudah benar.";

    } else {

        feedback.className = "feedback error";

        feedback.textContent =
            `${benar} dari 36 sel sudah benar. ` +
            "Perbaiki sel yang masih berwarna merah.";

    }

}

// 4. DIAGRAM POHON

function cocokPohon(koin, dadu, kejadian) {

    if (kejadian === "all") return true;

    if (kejadian === "prima") {

        return koin === "A" &&
            [2, 3, 5].includes(dadu);

    }

    if (kejadian === "g6") {

        return koin === "G" &&
            dadu === 6;

    }

    if (kejadian === "kurang3") {

        return dadu < 3;

    }

    return false;
}

function renderPohon(
    interaksiSiswa = true
) {

    const kejadian = $("treeEvent").value;

    let html = "";

    const anggota = [];

    ["A", "G"].forEach((koin, cabang) => {

        const yKoin = cabang === 0 ? 100 : 300;

        html += `
            <line
                x1="55" y1="200"
                x2="175" y2="${yKoin}"
                stroke="#94a3b8"
                stroke-width="3"
            />

            <circle
                cx="195" cy="${yKoin}" r="26"
                fill="${cabang === 0 ? "#4f46e5" : "#0d9488"}"
            />

            <text
                x="195" y="${yKoin + 8}"
                text-anchor="middle"
                fill="white"
                font-size="24"
                font-weight="bold"
            >
                ${koin}
            </text>
        `;

        for (let dadu = 1; dadu <= 6; dadu++) {

            const yDadu =
                23 + cabang * 200 +
                (dadu - 1) * 30;

            const aktif = cocokPohon(
                koin, dadu, kejadian
            );

            if (aktif) {
                anggota.push(koin + dadu);
            }

            const warna = aktif
                ? "#4f46e5"
                : "#cbd5e1";

            html += `
                <g class="tree-branch">

                    <line
                        x1="221" y1="${yKoin}"
                        x2="415" y2="${yDadu}"
                        stroke="${warna}"
                        stroke-width="${aktif ? 2.5 : 1.5}"
                    />

                    <rect
                        x="415"
                        y="${yDadu - 12}"
                        width="45"
                        height="24"
                        rx="6"
                        fill="${warna}"
                    />

                    <text
                        x="437"
                        y="${yDadu + 6}"
                        text-anchor="middle"
                        font-size="16"
                        fill="${aktif ? "white" : "#475569"}"
                    >
                        ${dadu}
                    </text>

                    <text
                        x="505"
                        y="${yDadu + 6}"
                        font-size="18"
                        font-weight="bold"
                        fill="${aktif ? "#4338ca" : "#94a3b8"}"
                    >
                        ${koin}${dadu}
                    </text>

                </g>
            `;

        }

    });

    html += `
        <circle
            cx="40" cy="200" r="16"
            fill="#64748b"
        />

        <text x="195" y="405"
              text-anchor="middle"
              fill="#475569"
              font-size="13">
            Koin
        </text>

        <text x="437" y="405"
              text-anchor="middle"
              fill="#475569"
              font-size="13">
            Dadu
        </text>

        <text x="520" y="405"
              text-anchor="middle"
              fill="#475569"
              font-size="13">
            Hasil
        </text>
    `;

    $("treeDiagram").innerHTML = html;

    $("treeCount").textContent =
        anggota.length;

    $("treeProbability").textContent =
        persen(anggota.length / 12);

    $("treeFormula").textContent =
        rumusPeluang(anggota.length, 12);

    $("treeMembers").textContent =
        "Anggota kejadian: {" +
        anggota.join(", ") + "}";

    if (
        interaksiSiswa &&
        kejadian !== "all"
    ) {

        pohonDipelajari.add(kejadian);

        if (pohonDipelajari.size === 3) {
            progres.pohon = true;
        }

    }

    updateProgress();
}

// 5. SIMULASI DUA DADU

let totalSimulasi = 0;
let frekuensiJumlah = Array(13).fill(0);
let sedangSimulasi = false;

function acakDadu() {

    return Math.floor(Math.random() * 6) + 1;

}

function simulasiDadu(jumlah) {

    if (sedangSimulasi) return;

    if (
        !Number.isInteger(jumlah) ||
        jumlah < 1 ||
        jumlah > 10000
    ) return;

    sedangSimulasi = true;

    const tombol = document.querySelectorAll(
        ".simulation-buttons button, " +
        ".double-dice-stage .reset-button"
    );

    tombol.forEach(btn => {
        btn.disabled = true;
    });

    $("diceOne").classList.add("dice-rolling");

    $("diceTwo").classList.add("dice-rolling");

    $("doubleResult").textContent =
        "Sedang melakukan percobaan...";

    setTimeout(() => {

        let d1 = 1;
        let d2 = 1;

        for (let i = 0; i < jumlah; i++) {

            // Kedua dadu diacak secara independen.

            d1 = acakDadu();
            d2 = acakDadu();

            frekuensiJumlah[d1 + d2]++;

            totalSimulasi++;

        }

        $("diceOne").textContent =
            simbolDadu[d1 - 1];

        $("diceTwo").textContent =
            simbolDadu[d2 - 1];

        $("diceOne").classList.remove(
            "dice-rolling"
        );

        $("diceTwo").classList.remove(
            "dice-rolling"
        );

        $("doubleResult").textContent =
            `Hasil terakhir: ${d1} + ${d2} = ${d1 + d2}`;

        sedangSimulasi = false;

        tombol.forEach(btn => {
            btn.disabled = false;
        });

        if (totalSimulasi >= 1000) {
            progres.simulasi = true;
        }

        renderSimulasi();

        updateProgress();

    }, 600);

}

function renderSimulasi() {

    $("simulationTotal").textContent =
        totalSimulasi.toLocaleString("id-ID");

    $("empiricalSeven").textContent =
        totalSimulasi
            ? persen(frekuensiJumlah[7] / totalSimulasi)
            : "—";

    $("empiricalTwelve").textContent =
        totalSimulasi
            ? persen(frekuensiJumlah[12] / totalSimulasi)
            : "—";

    let html = "";

    for (let jumlah = 2; jumlah <= 12; jumlah++) {

        const banyakTeori = ruangDadu.filter(
            item => item.jumlah === jumlah
        ).length;

        const teori = banyakTeori / 36;

        const empirik = totalSimulasi
            ? frekuensiJumlah[jumlah] / totalSimulasi
            : 0;

        html += `
            <div class="chart-row">

                <div class="chart-row-label">
                    ${jumlah}
                </div>

                <div class="chart-bars">

                    <div class="bar-track">

                        <div class="chart-bar empirical"
                             style="width:${empirik * 100}%">
                        </div>

                        <span class="bar-value">
                            ${totalSimulasi
                                ? persen(empirik)
                                : "—"}
                        </span>

                    </div>

                    <div class="bar-track">

                        <div class="chart-bar theoretical"
                             style="width:${teori * 100}%">
                        </div>

                        <span class="bar-value">
                            ${persen(teori)}
                        </span>

                    </div>

                    <small>
                        Frekuensi aktual:
                        ${frekuensiJumlah[jumlah]}
                    </small>

                </div>

            </div>
        `;

    }

    $("doubleChart").innerHTML = html;
}

function resetSimulasi() {

    if (sedangSimulasi) return;

    totalSimulasi = 0;

    frekuensiJumlah = Array(13).fill(0);

    $("diceOne").textContent = "?";

    $("diceTwo").textContent = "?";

    $("doubleResult").textContent =
        "Siap melakukan percobaan!";

    renderSimulasi();

}

// 6. SKALA PELUANG

function updateSkala(
    interaksiSiswa = true
) {

    const nilai = Number(
        $("probabilitySlider").value
    );

    $("scaleValue").textContent =
        nilai + "%";

    $("scalePointer").style.left =
        nilai + "%";

    let kategori = "";

    if (nilai === 0) {

        kategori = "Kejadian mustahil";

    } else if (nilai === 100) {

        kategori = "Kejadian pasti";

    } else if (nilai === 50) {

        kategori =
            "Sama mungkin terjadi atau tidak terjadi";

    } else if (nilai < 50) {

        kategori =
            "Kemungkinan terjadi lebih kecil";

    } else {

        kategori =
            "Kemungkinan terjadi lebih besar";

    }

    $("scaleCategory").textContent = kategori;

    $("rainProbability").textContent =
        nilai + "%";

    $("sunProbability").textContent =
        (100 - nilai) + "%";

    $("complementFormula").textContent =
        "1 − " + desimal(nilai / 100) +
        " = " + desimal((100 - nilai) / 100);

    if (interaksiSiswa) {

        if (nilai === 0 || nilai === 100) {

            skalaDipelajari.add(nilai);

        }

        if (skalaDipelajari.size === 2) {

            progres.skala = true;

        }

    }

    updateProgress();
}

// 7. KUIS INTERAKTIF

const daftarSoal = [

    {
        soal:
            "Banyak anggota ruang sampel " +
            "pelemparan dua dadu adalah...",

        pilihan: ["6", "12", "36", "42"],

        benar: 2,

        alasan:
            "Dadu pertama memiliki 6 hasil dan " +
            "dadu kedua memiliki 6 hasil. " +
            "Jadi n(S) = 6 × 6 = 36."
    },

    {
        soal:
            "Peluang jumlah mata dua dadu 7 adalah...",

        pilihan: ["1/36", "1/6", "1/2", "7/36"],

        benar: 1,

        alasan:
            "Terdapat 6 pasangan yang berjumlah 7. " +
            "Jadi P(A) = 6/36 = 1/6."
    },

    {
        soal:
            "Peluang muncul sisi angka dan " +
            "mata dadu prima adalah...",

        pilihan: ["1/12", "1/6", "1/4", "1/2"],

        benar: 2,

        alasan:
            "Kejadian yang memenuhi adalah " +
            "A2, A3, dan A5. Jadi 3/12 = 1/4."
    },

    {
        soal:
            "Jika peluang hujan 30%, " +
            "peluang tidak hujan adalah...",

        pilihan: ["0%", "30%", "50%", "70%"],

        benar: 3,

        alasan:
            "Peluang komplemen adalah " +
            "100% − 30% = 70%."
    },

    {
        soal:
            "Peluang muncul mata dadu 7 " +
            "pada satu dadu enam sisi adalah...",

        pilihan: ["0", "1/6", "1/2", "1"],

        benar: 0,

        alasan:
            "Dadu enam sisi hanya mempunyai " +
            "mata dadu 1 sampai 6. " +
            "Mata dadu 7 merupakan kejadian mustahil."
    }

];

let soalAktif = 0;
let skor = 0;
let sudahMenjawab = false;

function renderSoal() {

    sudahMenjawab = false;

    $("nextQuestion").hidden = true;

    $("quizFeedback").className = "feedback";

    const soal = daftarSoal[soalAktif];

    $("challengeArea").innerHTML = `

        <p class="quiz-counter">
            SOAL ${soalAktif + 1}
            DARI ${daftarSoal.length}
        </p>

        <h3>${soal.soal}</h3>

        <div class="answer-options">

            ${soal.pilihan.map((item, indeks) => `

                <button
                    class="quiz-option"
                    onclick="jawabKuis(${indeks}, this)"
                >
                    ${String.fromCharCode(65 + indeks)}.
                    ${item}
                </button>

            `).join("")}

        </div>

    `;

}

function jawabKuis(indeks, tombol) {

    if (sudahMenjawab) return;

    sudahMenjawab = true;

    const soal = daftarSoal[soalAktif];

    const feedback = $("quizFeedback");

    const tombolKuis = document.querySelectorAll(
        ".quiz-option"
    );

    if (indeks === soal.benar) {

        skor++;

        tombol.classList.add("correct");

        feedback.className = "feedback success";

        feedback.textContent =
            "🎉 Benar! " + soal.alasan;

    } else {

        tombol.classList.add("wrong");

        tombolKuis[soal.benar].classList.add(
            "correct"
        );

        feedback.className = "feedback error";

        feedback.textContent =
            "Belum tepat. " + soal.alasan;
    }

    tombolKuis.forEach(btn => {
        btn.disabled = true;
    });

    $("nextQuestion").hidden = false;

    $("nextQuestion").textContent =
        soalAktif === daftarSoal.length - 1
            ? "Lihat Hasil"
            : "Soal Berikutnya →";

}

function soalBerikutnya() {

    if (!sudahMenjawab) return;

    soalAktif++;

    if (soalAktif < daftarSoal.length) {

        renderSoal();

    } else {

        tampilkanSkor();

    }

}

function tampilkanSkor() {

    const nilai =
        skor / daftarSoal.length * 100;

    $("nextQuestion").hidden = true;

    $("quizFeedback").className = "feedback";

    $("challengeArea").innerHTML = `

        <div class="quiz-score">

            <h3>
                ${nilai >= 80
                    ? "🏆 Luar biasa!"
                    : "💪 Tetap semangat!"}
            </h3>

            <strong>${nilai}</strong>

            <p>
                Jawaban benar:
                ${skor} dari ${daftarSoal.length}
            </p>

            <p>
                ${nilai >= 80
                    ? "Kamu berhasil menyelesaikan tantangan."
                    : "Pelajari kembali materi dan coba lagi."}
            </p>

            <button onclick="ulangiKuis()">
                Ulangi Tantangan
            </button>

        </div>

    `;

    if (nilai >= 80) {

        progres.kuis = true;

    }

    try {

        localStorage.setItem(
            "peluangquest_skor3",
            String(nilai)
        );

    } catch (error) {

        console.warn(
            "Skor tidak dapat disimpan."
        );

    }

    updateProgress();

}

function ulangiKuis() {

    soalAktif = 0;
    skor = 0;
    sudahMenjawab = false;

    renderSoal();

}

// 8. PROGRES DAN PENGHARGAAN

function updateProgress() {

    const selesai = Object.values(
        progres
    ).filter(Boolean).length;

    $("missionProgress").style.width =
        selesai / 6 * 100 + "%";

    $("progressText").textContent =
        selesai + " dari 6 aktivitas selesai";

    const tasks = [

        [
            "prediksi",
            "Jawab pertanyaan prediksi dengan benar"
        ],

        [
            "tabel",
            "Eksplorasi jumlah dua dadu 7 dan 12"
        ],

        [
            "pohon",
            "Eksplorasi ketiga kejadian diagram pohon"
        ],

        [
            "simulasi",
            "Lakukan minimal 1.000 percobaan dua dadu"
        ],

        [
            "skala",
            "Temukan peluang 0% dan 100%"
        ],

        [
            "kuis",
            "Dapatkan nilai kuis minimal 80"
        ]

    ];

    $("achievementTasks").innerHTML =
        tasks.map(([key, judul]) => `

            <p>
                ${progres[key] ? "✅" : "○"}
                ${judul}
            </p>

        `).join("");

    if (selesai === 6) {

        $("completionMessage").classList.add(
            "completed"
        );

        $("completionMessage").textContent =
            "🏆 Selamat! Kamu memperoleh penghargaan " +
            "AHLI PELUANG. Misi 3 telah selesai!";

        try {

            localStorage.setItem(
                "peluangquest_misi3",
                "completed"
            );

        } catch (error) {

            console.warn(
                "Progres tidak dapat disimpan."
            );

        }

    }

}

// 9. INISIALISASI HALAMAN

renderTabelDadu(false);

renderPohon(false);

renderSimulasi();

updateSkala(false);

renderSoal();

updateProgress();

console.log(
    "Misi 3 PeluangQuest berhasil dimuat."
);
