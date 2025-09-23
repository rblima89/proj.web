// Seleciona os elementos
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Função para adicionar tarefa
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Digite uma tarefa antes de adicionar!");
    return;
  }

  // Cria o <li>
  const li = document.createElement("li");
  li.textContent = taskText;

  // Adiciona à lista
  taskList.appendChild(li);

  // Limpa o campo
  taskInput.value = "";
  taskInput.focus();
}

// Evento no botão
addTaskBtn.addEventListener("click", addTask);

// Permite adicionar com Enter
taskInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});