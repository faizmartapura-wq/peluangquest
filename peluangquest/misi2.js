
// ======================================
// PELUANGQUEST - MISI 2
// VIRTUAL PROBABILITY LABORATORY
// ======================================

// 1. DATA EKSPERIMEN

let modeLab = "coin";
let sedangMelempar = false;

const dataLab = {

    coin: {
        hasil: ["A", "G"],
        frekuensi: [0, 0],
        riwayat: [],
        total: 0,
        terakhir: null,
        kejadian: "angka"
    },

    dice: {
        hasil: [1, 2, 3, 4, 5, 6],
        frekuensi: [0, 0, 0, 0, 0, 0],
        riwayat: [],
        total: 0,
        terakhir: null,
        kejadian: "genap"
    }

};

const progres = {
    coin: false,
    dice: false,
    refleksi: false
};

const simbolDadu = [
    "⚀", "⚁", "⚂", "⚃", "⚄", "⚅"
];

const pilihanKejadian = {

    coin: [
        ["angka", "Muncul sisi Angka (A)"],
        ["gambar", "Muncul sisi Gambar (G)"]
    ],

    dice: [
        ["genap", "Muncul mata dadu genap"],
        ["ganjil", "Muncul mata dadu ganjil"],
        ["prima", "Muncul mata dadu prima"],
        ["enam", "Muncul mata dadu 6"],
        ["kurang3", "Mata dadu kurang dari 3"]
    ]

};

const anggotaKejadian = {
    angka: ["A"],
    gambar: ["G"],
    genap: [2, 4, 6],
    ganjil: [1, 3, 5],
    prima: [2, 3, 5],
    enam: [6],
    kurang3: [1, 2]
};

// FUNGSI FORMAT ANGKA

function formatAngka(angka) {
    return angka.toLocaleString("id-ID");
}

function formatPersen(nilai) {

    return (nilai * 100).toLocaleString(
        "id-ID",
        {
            maximumFractionDigits: 2
        }
    ) + "%";
}

function formatDesimal(nilai) {

    return nilai.toLocaleString(
        "id-ID",
        {
            maximumFractionDigits: 4
        }
    );
}

function fpb(a, b) {

    while (b !== 0) {
        const sementara = b;
        b = a % b;
        a = sementara;
    }

    return a;
}

function pecahanSederhana(a, b) {

    if (b === 0) {
        return "—";
    }

    const pembagi = fpb(a, b);

    return (
        a / pembagi + "/" + b / pembagi
    );
}

// 2. PERTANYAAN PREDIKSI

function jawabPrediksi(jawaban) {

    const feedback = document.getElementById(
        "predictionFeedback"
    );

    if (jawaban === false) {

        feedback.className = "feedback success";

        feedback.textContent =
            "🎉 Tepat! Koin dapat menghasilkan " +
            "jumlah angka dan gambar yang berbeda. " +
            "Mari buktikan melalui eksperimen.";

    } else {

        feedback.className = "feedback error";

        feedback.textContent =
            "Belum tepat. Hasil percobaan acak " +
            "tidak dapat dipastikan. Coba " +
            "buktikan dengan melempar koin.";
    }
}

// 3. MENGGANTI LABORATORIUM

function gantiLab(mode) {

    if (sedangMelempar) {
        return;
    }

    modeLab = mode;

    document.getElementById(
        "coinTab"
    ).classList.toggle(
        "active", mode === "coin"
    );

    document.getElementById(
        "diceTab"
    ).classList.toggle(
        "active", mode === "dice"
    );

    document.getElementById(
        "standardButton"
    ).textContent =
        mode === "coin"
            ? "Lempar 40×"
            : "Lempar 30×";

    const select = document.getElementById(
        "eventSelect"
    );

    select.innerHTML = "";

    pilihanKejadian[mode].forEach(item => {

        const option =
            document.createElement("option");

        option.value = item[0];
        option.textContent = item[1];

        select.appendChild(option);

    });

    select.value = dataLab[mode].kejadian;

    document.getElementById(
        "inputError"
    ).textContent = "";

    renderObjek();
    renderLab();
}

// 4. MENAMPILKAN KOIN ATAU DADU

function renderObjek() {

    const data = dataLab[modeLab];

    const objek = document.getElementById(
        "experimentObject"
    );

    const label = document.getElementById(
        "lastResult"
    );

    objek.className =
        modeLab === "coin"
            ? "virtual-coin"
            : "virtual-dice";

    if (data.terakhir === null) {

        objek.textContent = "?";

        label.textContent =
            "Siap melakukan eksperimen!";

        return;
    }

    if (modeLab === "coin") {

        objek.textContent = data.terakhir;

        label.textContent =
            "Hasil terakhir: " +
            (data.terakhir === "A"
                ? "Angka (A)"
                : "Gambar (G)");

    } else {

        objek.textContent =
            simbolDadu[data.terakhir - 1];

        label.textContent =
            "Hasil terakhir: " + data.terakhir;
    }
}

// 5. SIMULASI PERCOBAAN ACAK

function lempar(jumlah) {

    if (sedangMelempar) {
        return;
    }

    if (
        !Number.isInteger(jumlah) ||
        jumlah < 1 ||
        jumlah > 10000
    ) {

        document.getElementById(
            "inputError"
        ).textContent =
            "Masukkan bilangan bulat " +
            "antara 1 sampai 10.000.";

        return;
    }

    document.getElementById(
        "inputError"
    ).textContent = "";

    sedangMelempar = true;

    const data = dataLab[modeLab];

    const objek = document.getElementById(
        "experimentObject"
    );

    const animasi =
        modeLab === "coin"
            ? "coin-tossing"
            : "dice-rolling";

    const tombol =
        document.querySelectorAll(
            ".experiment-stage button, .lab-tabs button"
        );

    tombol.forEach(btn => {
        btn.disabled = true;
    });

    objek.classList.add(animasi);

    document.getElementById(
        "lastResult"
    ).textContent =
        "Eksperimen sedang berlangsung...";

    setTimeout(() => {

        // Setiap lemparan dilakukan secara acak.

        for (let i = 0; i < jumlah; i++) {

            const indeks = Math.floor(
                Math.random() * data.hasil.length
            );

            const hasil = data.hasil[indeks];

            data.frekuensi[indeks]++;

            data.total++;

            data.terakhir = hasil;

            data.riwayat.push(hasil);

            // Simpan maksimal 20 hasil terakhir.

            if (data.riwayat.length > 20) {
                data.riwayat.shift();
            }
        }

        if (modeLab === "coin" && data.total >= 40) {
            progres.coin = true;
        }

        if (modeLab === "dice" && data.total >= 30) {
            progres.dice = true;
        }

        sedangMelempar = false;

        tombol.forEach(btn => {
            btn.disabled = false;
        });

        renderObjek();
        renderLab();
        updateProgress();

    }, 600);

}

// LEMPARAN SESUAI LKPD

function lemparStandar() {

    lempar(
        modeLab === "coin" ? 40 : 30
    );
}

// JUMLAH PERCOBAAN KHUSUS

function lemparKhusus() {

    const input = document.getElementById(
        "customCount"
    );

    lempar(Number(input.value));

}

// 6. RESET PERCOBAAN

function resetLab() {

    if (sedangMelempar) {
        return;
    }

    const data = dataLab[modeLab];

    data.frekuensi =
        Array(data.hasil.length).fill(0);

    data.total = 0;
    data.riwayat = [];
    data.terakhir = null;

    document.getElementById(
        "inputError"
    ).textContent = "";

    renderObjek();
    renderLab();

}

// 7. PEMBARUAN DATA LABORATORIUM

function renderLab() {

    const data = dataLab[modeLab];

    const kejadian =
        document.getElementById(
            "eventSelect"
        ).value;

    data.kejadian = kejadian;

    const anggota =
        anggotaKejadian[kejadian] || [];

    const frekuensi =
        data.hasil.reduce(
            (jumlah, hasil, indeks) => {

                if (anggota.includes(hasil)) {

                    return jumlah +
                        data.frekuensi[indeks];

                }

                return jumlah;

            }, 0
        );

    const empirik = data.total > 0
        ? frekuensi / data.total
        : null;

    const teoretik =
        anggota.length / data.hasil.length;

    document.getElementById(
        "totalTrials"
    ).textContent =
        formatAngka(data.total);

    document.getElementById(
        "eventFrequency"
    ).textContent =
        formatAngka(frekuensi);

    document.getElementById(
        "empiricalValue"
    ).textContent =
        empirik === null
            ? "—"
            : formatPersen(empirik);

    document.getElementById(
        "theoreticalValue"
    ).textContent =
        formatPersen(teoretik);

    renderRiwayat();
    renderTabel();
    renderGrafik();

    renderPerhitungan(
        frekuensi,
        data.total,
        empirik,
        teoretik
    );

}

// 8. RIWAYAT PERCOBAAN

function renderRiwayat() {

    const data = dataLab[modeLab];

    const container = document.getElementById(
        "historyList"
    );

    if (data.riwayat.length === 0) {

        container.textContent =
            "Belum ada percobaan.";

        return;
    }

    container.innerHTML =
        data.riwayat.map(hasil => `

            <span class="history-chip">
                ${hasil}
            </span>

        `).join("");

}

// 9. MEMBUAT TURUS

function buatTurus(jumlah) {

    if (jumlah === 0) {
        return "—";
    }

    // Kelompok lima turus ditampilkan sebagai
    // empat garis dengan satu garis miring.

    const maksimal = Math.min(jumlah, 30);

    const kelompokLima =
        Math.floor(maksimal / 5);

    const sisa = maksimal % 5;

    let turus =
        "||||/ ".repeat(kelompokLima) +
        "|".repeat(sisa);

    if (jumlah > 30) {

        turus +=
            " ... (total " +
            formatAngka(jumlah) + ")";

    }

    return turus;

}

// 10. TABEL FREKUENSI OTOMATIS

function renderTabel() {

    const data = dataLab[modeLab];

    const tbody = document.getElementById(
        "frequencyBody"
    );

    tbody.innerHTML = "";

    data.hasil.forEach((hasil, i) => {

        const frekuensi = data.frekuensi[i];

        const relatif = data.total > 0
            ? formatPersen(
                frekuensi / data.total
            )
            : "—";

        tbody.innerHTML += `

            <tr>

                <td>${hasil}</td>

                <td class="tally">
                    ${buatTurus(frekuensi)}
                </td>

                <td>
                    ${formatAngka(frekuensi)}
                </td>

                <td>${relatif}</td>

            </tr>

        `;

    });

    tbody.innerHTML += `

        <tr class="total-row">

            <td>Jumlah</td>

            <td>—</td>

            <td>
                ${formatAngka(data.total)}
            </td>

            <td>
                ${data.total > 0 ? "100%" : "—"}
            </td>

        </tr>

    `;

}

// 11. GRAFIK DINAMIS

function renderGrafik() {

    const data = dataLab[modeLab];

    const grafik = document.getElementById(
        "barChart"
    );

    const teori = 1 / data.hasil.length;

    grafik.innerHTML = "";

    data.hasil.forEach((hasil, i) => {

        const empirik = data.total > 0
            ? data.frekuensi[i] / data.total
            : 0;

        grafik.innerHTML += `

            <div class="chart-row">

                <div class="chart-row-label">
                    ${hasil}
                </div>

                <div class="chart-bars">

                    <div class="bar-track">

                        <div
                            class="chart-bar empirical"
                            style="width:${empirik * 100}%">
                        </div>

                        <span class="bar-value">
                            ${data.total > 0
                                ? formatPersen(empirik)
                                : "—"}
                        </span>

                    </div>

                    <div class="bar-track">

                        <div
                            class="chart-bar theoretical"
                            style="width:${teori * 100}%">
                        </div>

                        <span class="bar-value">
                            ${formatPersen(teori)}
                        </span>

                    </div>

                </div>

            </div>

        `;

    });

}

// 12. PERHITUNGAN PELUANG

function renderPerhitungan(
    frekuensi,
    total,
    empirik,
    teoretik
) {

    const kalkulasi =
        document.getElementById(
            "calculationResult"
        );

    const selisih =
        document.getElementById(
            "differenceValue"
        );

    const analisis =
        document.getElementById(
            "analysisMessage"
        );

    document.getElementById(
        "compareTheoretical"
    ).textContent =
        formatPersen(teoretik);

    if (empirik === null) {

        kalkulasi.textContent =
            "Lakukan percobaan terlebih dahulu.";

        document.getElementById(
            "compareEmpirical"
        ).textContent = "—";

        selisih.textContent = "—";

        analisis.textContent =
            "Lakukan eksperimen untuk melihat " +
            "perbandingan peluang.";

        return;
    }

    kalkulasi.textContent =
        frekuensi + "/" + total +
        " = " +
        pecahanSederhana(frekuensi, total) +
        " ≈ " +
        formatDesimal(empirik) +
        " ≈ " +
        formatPersen(empirik);

    document.getElementById(
        "compareEmpirical"
    ).textContent =
        formatPersen(empirik);

    const beda = Math.abs(
        empirik - teoretik
    );

    selisih.textContent =
        formatDesimal(beda * 100) +
        " pp";

    if (beda < 0.000000001) {

        analisis.textContent =
            "Pada percobaan ini, peluang empirik " +
            "sama dengan peluang teoretik. " +
            "Namun, percobaan berikutnya dapat berbeda.";

    } else {

        analisis.textContent =
            "Peluang empirik saat ini " +
            formatPersen(empirik) +
            ", sedangkan peluang teoretik " +
            formatPersen(teoretik) +
            ". Selisihnya " +
            formatDesimal(beda * 100) +
            " poin persentase. " +
            "Cobalah menambah jumlah percobaan " +
            "dan amati perubahannya.";

    }

}

// 13. PERTANYAAN REFLEKSI

function jawabRefleksi(jawaban, tombol) {

    const feedback = document.getElementById(
        "reflectionFeedback"
    );

    document.querySelectorAll(
        ".reflection-options button"
    ).forEach(btn => {
        btn.classList.remove("correct", "wrong");
    });

    if (jawaban === 1) {

        tombol.classList.add("correct");

        feedback.className = "feedback success";

        feedback.textContent =
            "🎉 Hebat! Semakin banyak percobaan, " +
            "peluang empirik cenderung mendekati " +
            "peluang teoretik. Namun, selisihnya " +
            "tidak harus selalu mengecil pada " +
            "setiap penambahan percobaan.";

        progres.refleksi = true;

        updateProgress();

    } else {

        tombol.classList.add("wrong");

        feedback.className = "feedback error";

        feedback.textContent =
            "Belum tepat. Amati kembali hasil " +
            "eksperimen dan grafik perbandingannya.";

    }

}

// 14. SIMPAN REFLEKSI

function simpanRefleksi() {

    const jawaban = document.getElementById(
        "reflectionText"
    ).value.trim();

    const pesan = document.getElementById(
        "saveMessage"
    );

    if (jawaban.length === 0) {

        pesan.textContent =
            "Tuliskan kesimpulanmu terlebih dahulu.";

        return;
    }

    try {

        localStorage.setItem(
            "peluangquest_refleksi2",
            jawaban
        );

        pesan.textContent =
            "✓ Refleksi berhasil disimpan.";

    } catch (error) {

        pesan.textContent =
            "Penyimpanan tidak tersedia. " +
            "Salin kesimpulanmu secara manual.";

    }

}

// 15. PROGRES DAN PENGHARGAAN

function updateProgress() {

    const selesai =
        Object.values(progres)
            .filter(Boolean).length;

    document.getElementById(
        "missionProgress"
    ).style.width =
        selesai / 3 * 100 + "%";

    document.getElementById(
        "progressText"
    ).textContent =
        selesai + " dari 3 aktivitas selesai";

    document.getElementById(
        "taskCoin"
    ).textContent =
        (progres.coin ? "✓ " : "○ ") +
        "Lakukan minimal 40 lemparan koin";

    document.getElementById(
        "taskDice"
    ).textContent =
        (progres.dice ? "✓ " : "○ ") +
        "Lakukan minimal 30 lemparan dadu";

    document.getElementById(
        "taskReflection"
    ).textContent =
        (progres.refleksi ? "✓ " : "○ ") +
        "Jawab pertanyaan refleksi dengan benar";

    if (selesai === 3) {

        const message =
            document.getElementById(
                "completionMessage"
            );

        message.classList.add("completed");

        message.textContent =
            "🏆 Selamat! Kamu berhasil mendapatkan " +
            "penghargaan MASTER EKSPERIMEN! " +
            "Misi 2 telah selesai.";

        try {

            localStorage.setItem(
                "peluangquest_misi2",
                "completed"
            );

        } catch (error) {

            console.warn(
                "Progres tidak dapat disimpan."
            );

        }

    }

}

// 16. INISIALISASI HALAMAN

try {

    const refleksiTersimpan =
        localStorage.getItem(
            "peluangquest_refleksi2"
        );

    if (refleksiTersimpan) {

        document.getElementById(
            "reflectionText"
        ).value = refleksiTersimpan;

    }

} catch (error) {

    console.warn(
        "Penyimpanan lokal tidak tersedia."
    );

}

gantiLab("coin");
updateProgress();

console.log(
    "Virtual Probability Laboratory berhasil dimuat."
);
