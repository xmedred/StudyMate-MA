const $ = id => document.getElementById(id);
let tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
let filter = "all";

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  render();
}

function render() {
  $("totalCount").textContent = tasks.length;
  $("doneCount").textContent = tasks.filter(t => t.done).length;
  $("leftCount").textContent = tasks.filter(t => !t.done).length;

  const shown = tasks.filter(t =>
    filter === "all" ||
    (filter === "done" ? t.done : !t.done)
  );

  $("taskList").innerHTML = "";
  $("emptyState").hidden = shown.length > 0;

  shown.forEach(task => {
    const item = document.createElement("article");
    item.className = "task" + (task.done ? " completed" : "");

    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.addEventListener("change", () => {
      task.done = check.checked;
      save();
    });

    const main = document.createElement("div");
    main.className = "task-main";

    const title = document.createElement("div");
    title.className = "task-title";
    title.textContent = task.title;

    const meta = document.createElement("div");
    meta.className = "task-meta";
    meta.textContent = task.subject + " • " + (task.date || "بدون تاريخ");

    main.append(title, meta);

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "حذف";
    del.onclick = () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
    };

    item.append(check, main, del);
    $("taskList").append(item);
  });
}

$("taskForm").addEventListener("submit", e => {
  e.preventDefault();

  const title = $("taskTitle").value.trim();
  if (!title) return;

  tasks.unshift({
    id: Date.now(),
    title,
    subject: $("subject").value,
    date: $("dueDate").value,
    done: false
  });

  $("taskForm").reset();
  save();
});

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    filter = btn.dataset.filter;
    document.querySelectorAll(".filter").forEach(b =>
      b.classList.toggle("active", b === btn)
    );
    render();
  });
});

$("clearDone").addEventListener("click", () => {
  tasks = tasks.filter(t => !t.done);
  save();
});

render();
