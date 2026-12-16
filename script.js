
let students = JSON.parse(
  localStorage.getItem("students")
) || [];

const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const totalStudents = document.getElementById("totalStudents");
const search = document.getElementById("search");

function saveData() {
  localStorage.setItem(
    "students",
    JSON.stringify(students)
  );
}

function displayStudents(data = students) {
  studentList.innerHTML = "";

  totalStudents.textContent = students.length;

  document.getElementById("emptyMessage").style.display =
    data.length === 0 ? "block" : "none";

  data.forEach(student => {
    const row = document.createElement("tr");

    [
      student.name,
      student.roll,
      student.course,
      student.email
    ].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actionCell = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";
    editButton.addEventListener("click", () => editStudent(student.id));

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.addEventListener("click", () => deleteStudent(student.id));

    actionCell.append(editButton, deleteButton);
    row.appendChild(actionCell);

    studentList.appendChild(row);
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const id = document.getElementById("editId").value;

  const student = {
    id: id ? Number(id) : Date.now(),
    name: document.getElementById("name").value.trim(),
    roll: document.getElementById("roll").value.trim(),
    course: document.getElementById("course").value.trim(),
    email: document.getElementById("email").value.trim()
  };

  if (students.some(s =>
    s.roll.toLowerCase() === student.roll.toLowerCase() &&
    s.id !== student.id
  )) {
    alert("This roll number already exists!");
    return;
  }

  if (id) {
    students = students.map(s =>
      s.id === student.id ? student : s
    );
  } else {
    students.push(student);
  }

  saveData();
  displayStudents();
  form.reset();

  document.getElementById("editId").value = "";
  document.getElementById("formTitle").textContent =
    "Add New Student";
  document.getElementById("submitBtn").textContent =
    "Add Student";
});

function editStudent(id) {
  const student = students.find(s => s.id === id);

  if (!student) return;

  document.getElementById("editId").value = student.id;
  document.getElementById("name").value = student.name;
  document.getElementById("roll").value = student.roll;
  document.getElementById("course").value = student.course;
  document.getElementById("email").value = student.email;

  document.getElementById("formTitle").textContent =
    "Edit Student";
  document.getElementById("submitBtn").textContent =
    "Update Student";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteStudent(id) {
  if (!confirm("Are you sure you want to delete this student?")) {
    return;
  }

  students = students.filter(s => s.id !== id);

  saveData();
  displayStudents();
}

search.addEventListener("input", function() {
  const query = search.value.toLowerCase();

  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(query) ||
    student.roll.toLowerCase().includes(query) ||
    student.course.toLowerCase().includes(query)
  );

  displayStudents(filtered);
});

displayStudents();
