import { db } from "./FirebaseConfig.js";
import { ref, push, get, child } 
from "https://www.gstatic.com/firebasejs/12.12.0/firebase-database.js";

export async function salvarAluno(nome, turma, tempo) {
  await push(ref(db, "alunos"), {
    nome: nome,
    turma: turma,
    tempo: Number(tempo)
  });
}

export async function buscarAlunosOrdenados() {
  const snapshot = await get(child(ref(db), "alunos"));
  let lista = [];

  if (snapshot.exists()) {
    snapshot.forEach(item => {
      lista.push(item.val());
    });
  }

  // ordena do menor tempo para o maior
  lista.sort((a, b) => a.tempo - b.tempo);

  return lista;
}