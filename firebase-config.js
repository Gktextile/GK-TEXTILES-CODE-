import { initializeApp } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";

import { getAuth } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import { getFirestore } from
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

const firebaseConfig = {
  apiKey:  "AIzaSyC0BUdPxiQtEU0meOTy4rNpeU6MOGIrvGo",
  authDomain: "gk-textiles-database.firebaseapp.com",
  projectId: "gk-textiles-database",
  storageBucket: "gk-textiles-database.firebasestorage.app",
  messagingSenderId: "360313540618",
  appId: "1:360313540618:web:1a357bd215350cc62e4ff3",
  measurementId: "G-8LGE728EDD"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
