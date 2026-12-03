
import { recordActivity } from "./activity-log.js";

import { auth, db } from "./firebase-config.js";

import {
    signInWithEmailAndPassword,
    signOut,
    setPersistence,
    browserSessionPersistence
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    doc,
    getDocFromServer
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

// MASUK SEBAGAI MURID

document.getElementById("studentLogin")
    .addEventListener("click", async () => {

        try {

            await signOut(auth);

            window.location.href = "student-account.html";
        } catch (error) {

            document.getElementById(
                "loginMessage"
            ).textContent =
                "Gagal berpindah peran. Coba kembali.";

        }

    });

// MASUK SEBAGAI GURU

const form = document.getElementById("teacherForm");

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const email = document.getElementById(
        "email"
    ).value.trim();

    const password = document.getElementById(
        "password"
    ).value;

    const message = document.getElementById(
        "loginMessage"
    );

    const button = form.querySelector("button");

    button.disabled = true;

    message.textContent = "Memeriksa akun...";

    try {

        await setPersistence(
            auth,
            browserSessionPersistence
        );

        const credential =
            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

        const teacher = await getDocFromServer(
            doc(db, "teachers", credential.user.uid)
        );

        if (!teacher.exists()) {

            await signOut(auth);

            message.textContent =
                "Akun ini tidak memiliki akses guru.";

            return;

        }

        await recordActivity("login");

        window.location.replace("dashboard.html");

    } catch (error) {

        await signOut(auth).catch(() => {});

        message.textContent =
            "Login gagal. Periksa akun, password, " +
            "dan koneksi internet.";

    } finally {

        button.disabled = false;

    }

});
