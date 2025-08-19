import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";


const firebaseConfig = {
  apiKey: "AIzaSyCRemmUI-opKqyDuhBT0kE12TWZjcKty_I",
  authDomain: "sportnow-7e7a3.firebaseapp.com",
  projectId: "sportnow-7e7a3",
  storageBucket: "sportnow-7e7a3.firebasestorage.app",
  messagingSenderId: "186759890147",
  appId: "1:186759890147:web:1c4cdbaecfbcabd59731d6",
  measurementId: "G-S4DPQWSKCV"
};


const app = initializeApp(firebaseConfig);


export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
