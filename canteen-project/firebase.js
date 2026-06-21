import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyCk8KOrCMx9-CG_cKNOfHobjZlphwSt8Xw",
  authDomain: "queuefreecanteen-237cb.firebaseapp.com",
  projectId: "queuefreecanteen-237cb",
  storageBucket: "queuefreecanteen-237cb.firebasestorage.app",
  messagingSenderId: "447605239012",
  appId: "1:447605239012:web:f8b8a2fd29835dc59810f1",
  measurementId: "G-YM9J548D6Z"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export {
  doc,
  getDoc,
  setDoc,
  collection,
  addDoc,
  getDocs
};