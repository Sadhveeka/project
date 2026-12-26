const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty-message");
const remaining = document.querySelector("#remaining");

let tasks = [];

function renderTasks() {
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    if (task.done) item.classList.add("done");

    const label = document.createElement("span");
    label.className = "task-text";
    label.textContent = task.text;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const doneButton = document.createElement("button");
    doneButton.textContent = task.done ? "Undo" : "Done";
    doneButton.addEventListener("click", () => {
      tasks[index].done = !tasks[index].done;
      renderTasks();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete";
    deleteButton.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    actions.append(doneButton, deleteButton);
    item.append(label, actions);
    list.append(item);
  });

  emptyMessage.hidden = tasks.length > 0;
  remaining.textContent = tasks.filter(task => !task.done).length;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  tasks.push({ text, done: false });
  input.value = "";
  renderTasks();
});

renderTasks();
