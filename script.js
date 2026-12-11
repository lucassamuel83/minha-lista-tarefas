const form = document.getElementById("form-tarefa");
const inputTexto = document.getElementById("input-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

const CHAVE_TAREFAS = "minha_lista_tarefas_v1";

let tarefas = JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];

function salvarTarefas() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}