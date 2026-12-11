// 1. Referências do DOM (ajuste os IDs se você usou outros no index.html)
const form = document.getElementById("form-tarefa");
const inputTexto = document.getElementById("input-tarefa");
const listaTarefas = document.getElementById("lista-tarefas");

// 2. Chave única do localStorage
const CHAVE_TAREFAS = "minha_lista_tarefas_v1";

// 3. Array de estado inicial carregado do localStorage
let tarefas = JSON.parse(localStorage.getItem(CHAVE_TAREFAS)) || [];

// Função 1: converte o array para JSON e salva no localStorage
function salvarTarefas() {
  localStorage.setItem(CHAVE_TAREFAS, JSON.stringify(tarefas));
}


// Função 2: cria o objeto, adiciona ao array, salva e atualiza a tela
function adicionarTarefa(texto) {
  const novaTarefa = {
    id: Date.now(),
    texto: texto.trim(),
    concluida: false
  };

  tarefas.push(novaTarefa);
  salvarTarefas();
  renderizarTarefas();
}

// Função 3: inverte "concluida" apenas na tarefa com o id informado
function alternarTarefa(id) {
  tarefas = tarefas.map((tarefa) => {
    if (tarefa.id === id) {
      return { ...tarefa, concluida: !tarefa.concluida };
    }
    return tarefa;
  });

  salvarTarefas();
  renderizarTarefas();
}

// Função 4: remove a tarefa com o id informado usando .filter()
function removerTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
  renderizarTarefas();
}