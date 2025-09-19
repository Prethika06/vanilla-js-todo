// Select elements from the DOM
const form = document.getElementById("taskForm");
const input = document.getElementById("tasks");
const ul = document.getElementById("addTask");
const addBtn = document.getElementById("addBtn");

// Add styling class to the Add button
addBtn.classList.add("buttonGroup");

// Listen for form submission to add new task
form.addEventListener("submit", function (e) {
  e.preventDefault(); // Prevent page reload on form submit

  // Validate input: prevent adding empty tasks
  if (input.value.trim() === "") {
    alert("Please enter your task");
    return;
  }

  // Create a new list item for the task
  const li = document.createElement("li");
  li.setAttribute("role", "listitem");
  li.style.listStyle = "none";

  // Create a span to hold the task text
  const taskSpan = document.createElement("span");
  taskSpan.textContent = input.value;

  // Make the task span focusable for keyboard users
  taskSpan.tabIndex = 0;
  taskSpan.setAttribute("role", "textbox");
  taskSpan.setAttribute("aria-label", "Task: " + input.value);

  li.appendChild(taskSpan);

  // Create Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("buttonGroup");
  deleteBtn.setAttribute("aria-label", "Delete task: " + input.value);
  deleteBtn.addEventListener("click", () => li.remove());

  // Create Mark as Completed button
  const markBtn = document.createElement("button");
  markBtn.textContent = "Mark As Completed";
  markBtn.classList.add("buttonGroup");
  markBtn.setAttribute("aria-label", "Mark task completed: " + input.value);
  markBtn.addEventListener("click", () => {
    taskSpan.classList.add("completed");
    markBtn.style.display = "none";

    // Update aria-label to reflect completed status
    taskSpan.setAttribute(
      "aria-label",
      "Completed task: " + taskSpan.textContent
    );
  });

  // Create Edit button
  const editBtn = document.createElement("button");
  editBtn.textContent = "Edit";
  editBtn.classList.add("buttonGroup");
  editBtn.setAttribute("aria-label", "Edit task: " + input.value);
  editBtn.addEventListener("click", () => {
    // Create input field for editing
    const newInput = document.createElement("input");
    newInput.value = taskSpan.textContent;
    newInput.setAttribute("aria-label", "Edit task input");

    // Create Save button for editing
    const saveBtn = document.createElement("button");
    saveBtn.textContent = "Save";
    saveBtn.classList.add("buttonGroup");
    saveBtn.setAttribute("aria-label", "Save edited task");

    // Allow saving by pressing Enter key inside edit input
    newInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") saveBtn.click();
    });

    // Replace current task item content with input and save button
    li.innerHTML = "";
    li.appendChild(newInput);
    li.appendChild(saveBtn);

    // Save the edited task on clicking Save
    saveBtn.addEventListener("click", () => {
      if (newInput.value.trim() === "") {
        alert("Task cannot be empty");
        return;
      }

      // Update task text and restore buttons
      taskSpan.textContent = newInput.value;
      taskSpan.setAttribute("aria-label", "Task: " + newInput.value);
      li.innerHTML = "";
      li.appendChild(taskSpan);
      li.appendChild(deleteBtn);
      li.appendChild(markBtn);
      li.appendChild(editBtn);

      // If task was marked completed before editing, keep completed styles
      if (taskSpan.classList.contains("completed")) {
        markBtn.style.display = "none";
        taskSpan.setAttribute(
          "aria-label",
          "Completed task: " + newInput.value
        );
      } else {
        markBtn.style.display = "inline-block";
      }
    });
  });

  // Append all buttons to the task item
  li.appendChild(deleteBtn);
  li.appendChild(markBtn);
  li.appendChild(editBtn);

  // Add task item to the list
  ul.appendChild(li);

  // Clear input after adding task
  input.value = "";
});

// Filter functionality: show tasks based on filter dropdown
const filter = document.getElementById("filter");

filter.addEventListener("change", () => {
  const allTasks = ul.querySelectorAll("li");

  allTasks.forEach((task) => {
    const isCompleted = task
      .querySelector("span")
      .classList.contains("completed");

    // Show/hide tasks based on filter value and task completion status
    if (filter.value === "all") {
      task.style.display = "flex";
    } else if (filter.value === "completed" && isCompleted) {
      task.style.display = "flex";
    } else if (filter.value === "pending" && !isCompleted) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
});
