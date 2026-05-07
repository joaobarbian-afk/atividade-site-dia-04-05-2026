import { auth, db } from "../js/FirebaseConfig.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js";

import { ref, set, get, child }
from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";

const SENHA_ADMIN = "TurmaDeDesenvolvimento";

const email = document.getElementById("Email");
const senha = document.getElementById("Senha");
const senhaAdm = document.getElementById("SenhaAdm");

const btnCadastrar = document.getElementById("btnCadastrar");
const btnLogin = document.getElementById("btnLogin");

// CADASTRAR
btnCadastrar.onclick = async () => {
  try {
    const cred = await createUserWithEmailAndPassword(
      auth,
      email.value,
      senha.value
    );

    const tipo = senhaAdm.value === SENHA_ADMIN ? "admin" : "cliente";

    await set(ref(db, "usuarios/" + cred.user.uid), {
      email: email.value,
      tipo: tipo
    });

    alert("Cadastrado como " + tipo);
    location.href = "login.html";

  } catch (e) {
    alert(e.message);
  }
};

// LOGIN
btnLogin.onclick = async () => {
  try {
    const cred = await signInWithEmailAndPassword(
      auth,
      email.value,
      senha.value
    );

    const snap = await get(child(ref(db), "usuarios/" + cred.user.uid));
    const dados = snap.val();

    if (dados.tipo === "admin") {
      location.href = "admin.html";
    } else {
      location.href = "grafico.html";
    }

  } catch (e) {
    alert(e.message);
  }
};