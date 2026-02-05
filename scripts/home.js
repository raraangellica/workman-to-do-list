globalThis.logout = () => {
  localStorage.removeItem("sessionActive");
  globalThis.location.href = "../index.html";
};

if (globalThis.feather) {
  feather.replace();
}

const menuBtn = document.getElementById("menuBtn");
const dropdownMenu = document.getElementById("dropdownMenu");

menuBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  dropdownMenu.classList.toggle("hidden");
});

globalThis.addEventListener("click", () => {
  dropdownMenu.classList.add("hidden");
});

const userDataNav = localStorage.getItem("userFullData");
if (userDataNav) {
  const user = JSON.parse(userDataNav);
  document.getElementById("navDisplayName").textContent = user.fullName;
}

document.addEventListener("DOMContentLoaded", () => {
  const userData = localStorage.getItem("userFullData");
  if (userData) {
    const user = JSON.parse(userData);
    document.getElementById("displayName").textContent = user.fullName;
    document.getElementById("displayJob").textContent = user.jobTitle;
  } else {
    globalThis.location.href = "../index.html";
  }

  const taskForm = document.querySelector("#taskForm");
  const taskDataKey = `allTasks_${userData?.fullName?.replaceAll(/\s/g, "") || "guest"}`;

  let allTasks = JSON.parse(localStorage.getItem(taskDataKey)) || [];

  const renderTasks = () => {
    const lists = {
      pending: document.getElementById("list-pending"),
      ongoing: document.getElementById("list-inprogress"),
      finished: document.getElementById("list-completed"),
      overdue: document.getElementById("list-overdue"),
    };

    const counts = {
      pending: allTasks.filter((t) => t.status === "pending").length,
      inprogress: allTasks.filter((t) => t.status === "ongoing").length,
      completed: allTasks.filter((t) => t.status === "finished").length,

      overdue: allTasks.filter((t) => {
        const taskDeadline = new Date(t.deadline).setHours(0, 0, 0, 0);
        const today = new Date().setHours(0, 0, 0, 0);
        return t.status !== "finished" && taskDeadline < today;
      }).length,
    };

    document.getElementById("pending-count").textContent = counts.pending;
    document.getElementById("inprogress-count").textContent = counts.inprogress;
    document.getElementById("done-count").textContent = counts.completed;
    document.getElementById("overdue-count").textContent = counts.overdue;

    Object.values(lists).forEach((ul) => (ul.innerHTML = ""));

    const today = new Date().setHours(0, 0, 0, 0);

    allTasks.forEach((task, index) => {
      const taskDeadline = new Date(task.deadline).setHours(0, 0, 0, 0);
      let status = task.status;
      let overdueWarning = "";

      if (status !== "finished" && taskDeadline < today) {
        status = "overdue";

        overdueWarning = `<p class="text-xs text-yellow-200 italic font-bold animate-bounce">Hurry up, finish it!</p>`;
      }

      const span = document.createElement("p");
      span.innerHTML = overdueWarning;

      if (lists[status]) {
        lists[status].appendChild(span);
      }

      const li = document.createElement("li");
      li.className =
        "flex justify-between items-center bg-white/20 m-2 p-2 rounded";
      li.innerHTML = `
        
        <div class="flex flex-col items-start gap-1">
          <p class="bg-slate-300 p-[3px] rounded text-xs text-center w-auto sm:text-md">${task.createAt}</p> <p class="${status === "finished" ? "line-through" : ""} text-sm overflow-x-hidden w-50 text-ellipsis sm:text-md">${task.name}</p>
          <p class="text-xs bg-purple-500 px-[3px] rounded text-center w-auto h-5 sm:text-md">${task.level}</p>
        </div>
        
        <div class="flex items-center gap-2">
        <input type="checkbox" ${status === "finished" ? "checked" : ""} 
            onclick="toggleStatus(${index})">
        <button onclick="deleteTask(${index})" class="text-xs bg-red-500 px-2  rounded sm:text-md">Delete</button>
        </div>
      `;

      if (lists[status]) {
        lists[status].appendChild(li);
      }
    });
  };

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const newTask = {
      name: document.getElementById("taskName").value,
      level: document.getElementById("level").value,
      deadline: document.getElementById("deadline").value,
      status: document.getElementById("status").value,
      createAt: new Date().toLocaleDateString("id-ID", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    allTasks.push(newTask);
    localStorage.setItem(taskDataKey, JSON.stringify(allTasks));
    renderTasks();
    taskForm.reset();
  });

  globalThis.deleteTask = (index) => {
    allTasks.splice(index, 1);
    localStorage.setItem(taskDataKey, JSON.stringify(allTasks));
    renderTasks();
  };

  globalThis.deleteAllTasks = () => {
    allTasks = [];
    localStorage.removeItem(taskDataKey);
    renderTasks();
  };

  globalThis.toggleStatus = (index) => {
    allTasks[index].status =
      allTasks[index].status === "finished" ? "pending" : "finished";
    localStorage.setItem(taskDataKey, JSON.stringify(allTasks));
    renderTasks();
  };

  renderTasks();
});
