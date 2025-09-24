const backend = "../backend/";

function login() {
  let username = document.getElementById("username").value;
  let password = document.getElementById("password").value;

  fetch(backend + "login.php", {
    method: "POST",
    body: new URLSearchParams({ username, password })
  })
  .then(res => res.text())
  .then(data => {
    if (data === "success") {
      window.location.href = "dashboard.html";
    } else {
      document.getElementById("msg").innerText = "Invalid Login";
    }
  });
}

function logout() {
  fetch(backend + "logout.php")
  .then(() => window.location.href = "login.html");
}

function addEmployee() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let position = document.getElementById("position").value;
  let salary = document.getElementById("salary").value;

  fetch(backend + "create.php", {
    method: "POST",
    body: new URLSearchParams({ name, email, position, salary })
  })
  .then(res => res.text())
  .then(data => {
    if (data === "employee_created") {
      loadEmployees();
    }
  });
}

function loadEmployees() {
  fetch(backend + "read.php")
  .then(res => res.json())
  .then(data => {
    let table = "<tr><th>ID</th><th>Name</th><th>Email</th><th>Position</th><th>Salary</th><th>Action</th></tr>";
    data.forEach(emp => {
      table += `<tr>
        <td>${emp.id}</td>
        <td>${emp.name}</td>
        <td>${emp.email}</td>
        <td>${emp.position}</td>
        <td>${emp.salary}</td>
        <td>
          <button onclick="deleteEmployee(${emp.id})">Delete</button>
        </td>
      </tr>`;
    });
    document.getElementById("employeeTable").innerHTML = table;
  });
}

function deleteEmployee(id) {
  fetch(backend + "delete.php", {
    method: "POST",
    body: new URLSearchParams({ id })
  })
  .then(res => res.text())
  .then(data => {
    if (data === "employee_deleted") {
      loadEmployees();
    }
  });
}

if (document.body.contains(document.getElementById("employeeTable"))) {
  loadEmployees();
}