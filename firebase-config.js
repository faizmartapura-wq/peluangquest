// Compatibility entry point for existing dashboards and accounts.
import { app, auth } from "./firebase-base.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
export { auth };
export const db = getFirestore(app);
