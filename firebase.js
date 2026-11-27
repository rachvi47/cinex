import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, setPersistence, browserLocalPersistence } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const app = initializeApp({
  apiKey: "AIzaSyAt8Iz8oMLMv47zy8qdmzEbQ8X8-TFkEV0",
  authDomain: "cinex-pmb.firebaseapp.com",
  projectId: "cinex-pmb",
  storageBucket: "cinex-pmb.firebasestorage.app",
  messagingSenderId: "674668619386",
  appId: "1:674668619386:web:0042157998e5db0feefdc3"
});
export const auth = getAuth(app);

// Keep the user signed in on this device until they press Logout.
// Every page waits for this, so the saved session is always used.
export const ready = setPersistence(auth, browserLocalPersistence)
  .catch(() => {})
  .then(() => auth.authStateReady());
