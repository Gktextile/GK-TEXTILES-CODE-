import { auth, db } from "./firebase-config.js";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";

import {
  doc,
  setDoc,
  getDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";

// LOGIN
export async function loginUser(email, password) {
  try {
    const result = await signInWithEmailAndPassword(
      auth, email, password
    );
    return { success: true, user: result.user };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// CREATE ACCOUNT
export async function createAccount(email, password) {
  try {
    const result = await createUserWithEmailAndPassword(
      auth, email, password
    );
    return { success: true, user: result.user };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// LOGOUT
export async function logoutUser() {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { success: false, message: error.message };
  }
}

// SAVE CLOUD DATA
export async function saveCloudData(collectionName, data) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login first.");
  }

  await setDoc(
    doc(db, "users", user.uid, collectionName, "main"),
    {
      ...data,
      updatedAt: serverTimestamp()
    }
  );
}

// LOAD CLOUD DATA
export async function loadCloudData(collectionName) {
  const user = auth.currentUser;

  if (!user) {
    throw new Error("Please login first.");
  }

  const snapshot = await getDoc(
    doc(db, "users", user.uid, collectionName, "main")
  );

  return snapshot.exists() ? snapshot.data() : null;
}

// AUTH STATUS
onAuthStateChanged(auth, (user) => {
  window.dispatchEvent(
    new CustomEvent("firebase-auth-changed", {
      detail: { user }
    })
  );
});
