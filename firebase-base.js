// Shared Firebase app and auth. No Firestore loaded here.
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { initializeAuth,
    browserSessionPersistence } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";
const firebaseConfig = {
  apiKey: "AIzaSyDpZ0PD-IZqeqUziKUCN6rtxKl5fuTYg84",
  authDomain: "peluangquest.firebaseapp.com",
  projectId: "peluangquest",
  storageBucket: "peluangquest.firebasestorage.app",
  messagingSenderId: "842748566995",
  appId: "1:842748566995:web:f59345e828cca6f29aa326",
  measurementId: "G-EN58GW9QF0"
};
export const app = initializeApp(firebaseConfig);

export const auth = initializeAuth(app, {
    persistence: browserSessionPersistence,
    popupRedirectResolver: undefined
});

