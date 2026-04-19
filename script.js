class HistoryNode {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  prepend(value) {
    const node = new HistoryNode(value);
    node.next = this.head;
    this.head = node;
    this.size += 1;
  }

  toArray(limit = 6) {
    const items = [];
    let current = this.head;

    while (current && items.length < limit) {
      items.push(current.value);
      current = current.next;
    }

    return items;
  }
}

class Queue {
  constructor() {
    this.items = [];
  }

  enqueue(item) {
    this.items.push(item);
  }

  dequeue() {
    return this.items.shift();
  }

  toArray() {
    return [...this.items];
  }
}

const students = [
  { id: 1, name: "Aarav", status: "Not Marked" },
  { id: 2, name: "Diya", status: "Not Marked" },
  { id: 3, name: "Kabir", status: "Not Marked" },
  { id: 4, name: "Meera", status: "Not Marked" }
];

const undoStack = [];
const attendanceQueue = new Queue();
const historyList = new LinkedList();
let nextStudentId = students.length + 1;

const studentForm = document.getElementById("student-form");
const studentNameInput = document.getElementById("student-name");
const studentList = document.getElementById("student-list");
const totalCount = document.getElementById("total-count");
const presentCount = document.getElementById("present-count");
const absentCount = document.getElementById("absent-count");
const queueList = document.getElementById("queue-list");
const historyListElement = document.getElementById("history-list");
const undoBtn = document.getElementById("undo-btn");
const markAllPresentBtn = document.getElementById("mark-all-present");
const clearAttendanceBtn = document.getElementById("clear-attendance");

function sortStudentsByName(studentArray) {
  return [...studentArray].sort((first, second) => first.name.localeCompare(second.name));
}

function findStudentById(studentId) {
  return students.find((student) => student.id === studentId);
}

function pushHistory(text) {
  historyList.prepend(text);
}

function recordUndoAction(action) {
  undoStack.push(action);
}

function applyStatus(studentId, newStatus, options = {}) {
  const student = findStudentById(studentId);

  if (!student) {
    return;
  }

  const previousStatus = student.status;
  student.status = newStatus;

  if (!options.skipUndo) {
    recordUndoAction({
      type: "status-change",
      studentId,
      previousStatus
    });
  }

  if (!options.skipHistory) {
    pushHistory(`${student.name} marked ${newStatus}`);
  }
}

function processQueue() {
  let queuedAction = attendanceQueue.dequeue();

  while (queuedAction) {
    if (queuedAction.type === "attendance") {
      applyStatus(queuedAction.studentId, queuedAction.status);
    }

    queuedAction = attendanceQueue.dequeue();
  }
}

function queueAttendance(studentId, status) {
  attendanceQueue.enqueue({
    type: "attendance",
    studentId,
    status
  });
  processQueue();
  render();
}

function addStudent(name) {
  students.push({
    id: nextStudentId,
    name,
    status: "Not Marked"
  });

  recordUndoAction({
    type: "add-student",
    studentId: nextStudentId
  });

  pushHistory(`${name} added to the class`);
  nextStudentId += 1;
  render();
}

function removeStudent(studentId) {
  const index = students.findIndex((student) => student.id === studentId);

  if (index >= 0) {
    students.splice(index, 1);
  }
}

function undoLastAction() {
  const lastAction = undoStack.pop();

  if (!lastAction) {
    pushHistory("Undo requested but no action was available");
    render();
    return;
  }

  if (lastAction.type === "status-change") {
    applyStatus(lastAction.studentId, lastAction.previousStatus, {
      skipUndo: true,
      skipHistory: true
    });

    const student = findStudentById(lastAction.studentId);
    if (student) {
      pushHistory(`Undo restored ${student.name} to ${student.status}`);
    }
  }

  if (lastAction.type === "add-student") {
    const student = findStudentById(lastAction.studentId);
    if (student) {
      pushHistory(`Undo removed ${student.name} from the class`);
    }
    removeStudent(lastAction.studentId);
  }

  render();
}

function markAllPresent() {
  const sortedStudents = sortStudentsByName(students);

  sortedStudents.forEach((student) => {
    attendanceQueue.enqueue({
      type: "attendance",
      studentId: student.id,
      status: "Present"
    });
  });

  processQueue();
  pushHistory("All students marked Present");
  render();
}

function resetAttendance() {
  students.forEach((student) => {
    recordUndoAction({
      type: "status-change",
      studentId: student.id,
      previousStatus: student.status
    });
    student.status = "Not Marked";
  });

  pushHistory("Attendance reset for every student");
  render();
}

function getStatusClass(status) {
  if (status === "Present") {
    return "status-present";
  }

  if (status === "Absent") {
    return "status-absent";
  }

  return "status-not-marked";
}

function updateCounts() {
  const present = students.filter((student) => student.status === "Present").length;
  const absent = students.filter((student) => student.status === "Absent").length;

  totalCount.textContent = students.length;
  presentCount.textContent = present;
  absentCount.textContent = absent;
}

function renderStudents() {
  const sortedStudents = sortStudentsByName(students);

  if (sortedStudents.length === 0) {
    studentList.innerHTML = '<p class="empty">No students added yet.</p>';
    return;
  }

  studentList.innerHTML = sortedStudents.map((student) => `
    <article class="student-card">
      <div class="student-info">
        <strong>${student.name}</strong>
        <span class="${getStatusClass(student.status)}">Status: ${student.status}</span>
      </div>
      <div class="student-actions">
        <button type="button" data-id="${student.id}" data-status="Present">Present</button>
        <button type="button" data-id="${student.id}" data-status="Absent" class="secondary-btn">Absent</button>
      </div>
    </article>
  `).join("");
}

function renderQueue() {
  const pendingItems = attendanceQueue.toArray();

  if (pendingItems.length === 0) {
    queueList.innerHTML = '<li class="empty">Queue is empty.</li>';
    return;
  }

  queueList.innerHTML = pendingItems.map((item) => {
    const student = findStudentById(item.studentId);
    return `<li>${student ? student.name : "Unknown"} waiting for ${item.status}</li>`;
  }).join("");
}

function renderHistory() {
  const historyItems = historyList.toArray();

  if (historyItems.length === 0) {
    historyListElement.innerHTML = '<li class="empty">No actions recorded yet.</li>';
    return;
  }

  historyListElement.innerHTML = historyItems.map((item) => `<li>${item}</li>`).join("");
}

function render() {
  updateCounts();
  renderStudents();
  renderQueue();
  renderHistory();
}

studentForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = studentNameInput.value.trim();

  if (!name) {
    return;
  }

  addStudent(name);
  studentNameInput.value = "";
});

studentList.addEventListener("click", (event) => {
  const target = event.target;

  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const studentId = Number(target.dataset.id);
  const status = target.dataset.status;

  if (!studentId || !status) {
    return;
  }

  queueAttendance(studentId, status);
});

undoBtn.addEventListener("click", undoLastAction);
markAllPresentBtn.addEventListener("click", markAllPresent);
clearAttendanceBtn.addEventListener("click", resetAttendance);

render();
