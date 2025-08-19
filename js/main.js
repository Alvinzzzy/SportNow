// main.js
import { auth, db, storage } from "./firebase-config.js";
import { 
  createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import { 
  collection, addDoc, getDocs, query, orderBy 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { 
  ref, uploadBytes, getDownloadURL 
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";


// ---------------------- AUTENTICACIÓN ----------------------
const registerForm = document.getElementById("registerForm");
const loginForm = document.getElementById("loginForm");
const logoutBtn = document.getElementById("logoutBtn");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("✅ Registro exitoso");
    } catch (err) {
      alert("❌ Error en registro: " + err.message);
    }
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    try {
      await signInWithEmailAndPassword(auth, email, password);
      alert("✅ Bienvenido");
      window.location.href = "galeria.html";
    } catch (err) {
      alert("❌ Error en login: " + err.message);
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    await signOut(auth);
    alert("👋 Sesión cerrada");
    window.location.href = "index.html";
  });
}


// ---------------------- SUBIR CLIPS ----------------------
const uploadForm = document.getElementById("uploadForm");

if (uploadForm) {
  uploadForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const file = e.target.fileInput.files[0];
    const nombre = e.target.nombre.value;
    const posicion = e.target.posicion.value;
    const edad = e.target.edad.value;

    if (!file) return alert("Selecciona un archivo");

    try {
      const storageRef = ref(storage, "clips/" + file.name);
      await uploadBytes(storageRef, file);
      const url = await getDownloadURL(storageRef);

      await addDoc(collection(db, "jugadores"), {
        nombre,
        posicion,
        edad,
        clip: url,
        fecha: new Date()
      });

      alert("✅ Clip subido con éxito");
      uploadForm.reset();
    } catch (err) {
      alert("❌ Error subiendo clip: " + err.message);
    }
  });
}


// ---------------------- MOSTRAR GALERÍA ----------------------
const galeria = document.getElementById("galeria");

async function cargarJugadores() {
  if (!galeria) return;
  galeria.innerHTML = "⏳ Cargando jugadores...";

  const q = query(collection(db, "jugadores"), orderBy("fecha", "desc"));
  const querySnapshot = await getDocs(q);

  galeria.innerHTML = "";
  querySnapshot.forEach((doc) => {
    const data = doc.data();
    galeria.innerHTML += `
      <div class="card">
        <h3>${data.nombre}</h3>
        <p>Posición: ${data.posicion} | Edad: ${data.edad}</p>
        <video src="${data.clip}" controls></video>
      </div>
    `;
  });
}

cargarJugadores();


// ---------------------- NOTICIAS DE FÚTBOL ----------------------
const noticiasDiv = document.getElementById("noticias");

async function cargarNoticias() {
  if (!noticiasDiv) return;

  try {
    const res = await fetch("https://www.scorebat.com/video-api/v3/");
    const data = await res.json();

    noticiasDiv.innerHTML = "";
    data.response.slice(0, 5).forEach((noticia) => {
      noticiasDiv.innerHTML += `
        <div class="news-card">
          <h4>${noticia.title}</h4>
          <a href="${noticia.matchviewUrl}" target="_blank">Ver resumen</a>
        </div>
      `;
    });
  } catch (err) {
    noticiasDiv.innerHTML = "⚠️ Error cargando noticias";
  }
}

cargarNoticias();
