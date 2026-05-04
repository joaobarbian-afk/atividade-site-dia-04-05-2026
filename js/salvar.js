import { auth } from "./FirebaseConfig.js";
import { db } from "./FirebaseConfig.js";

import { createUserWithEmailAndPassword } 
from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";

import { doc, setDoc } 
from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";

const SENHA_ADMIN= "padaria123"; // só você sabe

document.getElementById("btnCadastrar").addEventListener("click", async () => {
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const senhaAdmin = document.getElementById("senhaAdmin").value;

  try {
    // 1) cria no Auth
    const cred = await createUserWithEmailAndPassword(auth, email, senha);
    const uid = cred.user.uid;

    // 2) decide o tipo
    let tipo = "cliente";
    if (senhaAdmin === SENHA_ADMIN) {
      tipo = "admin";
    }

    // 3) salva no Firestore
    await setDoc(doc(db, "usuarios", uid), {
      email: email,
      tipo: tipo
    });

    alert("Usuário criado como " + tipo);
  } catch (erro) {
    alert(erro.message);
  }
});