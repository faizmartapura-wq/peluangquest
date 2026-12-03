
import { recordActivity } from "./activity-log.js";

import { auth, db } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

import {
    doc,
    getDocFromServer
} from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

onAuthStateChanged(auth, async (user) => {

    document.body.hidden = true;

    if (!user) {

        window.location.replace("login.html");

        return;

    }

    try {

        const teacher = await getDocFromServer(
            doc(db, "teachers", user.uid)
        );

        if (!teacher.exists()) {

            await recordActivity("logout");
            
            await signOut(auth);

            window.location.replace("login.html");

            return;

        }

        document.body.hidden = false;

    } catch (error) {

        await signOut(auth).catch(() => {});

        window.location.replace("login.html");

    }

});

document.getElementById("logoutButton")
    ?.addEventListener("click", async () => {

        document.body.hidden = true;

        await signOut(auth);

        window.location.replace("login.html");

    });
