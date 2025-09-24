let editingId = null;
let allEmployees = [];

// Initialize the dashboard when page loads
document.addEventListener("DOMContentLoaded", function () {
    loadEmployees();

    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            filterEmployees(this.value);
        });
    }

    const logoutBtn = document.querySelector(".logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", logout);
    }
});

// Load employees from backend
function loadEmployees() {
    fetch("../backend/read.php")
        .then(res => res.json())
        .then(data => {
            allEmployees = Array.isArray(data) ? data : [];
            displayEmployees(allEmployees);
        })
        .catch(err => {
            console.error("Error loading employees:", err);
        });
}

// Add or update employee
function addEmployee() {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const position = document.getElementById("position").value.trim();
    const salary = document.getElementById("salary").value.trim();

    if (!name || !email || !position || !salary) {
        alert("All fields are required!");
        return;
    }

    let formData = new FormData();
    formData.append("name", name);
    formData.append("email", email);
    formData.append("position", position);
    formData.append("salary", salary);

    let url = "../backend/create.php";
    if (editingId) {
        formData.append("id", editingId);
        url = "../backend/update.php";
    }

    fetch(url, {
        method: "POST",
        body: formData
    })
        .then(res => res.text())
        .then(response => {
            if (response.includes("success") || response.includes("employee_created") || response.includes("employee_updated")) {
                loadEmployees();
                clearForm();
                editingId = null;
                document.querySelector(".add-btn").textContent = "Add Employee";
            } else {
                alert("Error: " + response);
            }
        })
        .catch(err => console.error("Error:", err));
}

// Display employees in table
function displayEmployees(employees) {
    const table = document.getElementById("employeeTable");

    if (employees.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6" style="text-align:center; padding:20px; color:#666;">
                    No employees found.
                </td>
            </tr>
        `;
        return;
    }

    let tableHTML = `
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Position</th>
            <th>Salary</th>
            <th>Actions</th>
        </tr>
    `;

    employees.forEach(emp => {
        tableHTML += `
            <tr>
                <td>${emp.id}</td>
                <td>${emp.name}</td>
                <td>${emp.email}</td>
                <td>${emp.position}</td>
                <td>₹${parseFloat(emp.salary).toLocaleString()}</td>
                <td>
                    <button class="edit-btn" onclick="editEmployee(${emp.id}, '${emp.name}', '${emp.email}', '${emp.position}', '${emp.salary}')">Edit</button>
                    <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete</button>
                </td>
            </tr>
        `;
    });

    table.innerHTML = tableHTML;
}

// Edit employee (fill form)
function editEmployee(id, name, email, position, salary) {
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("position").value = position;
    document.getElementById("salary").value = salary;

    editingId = id;
    document.querySelector(".add-btn").textContent = "Update Employee";
}

// Delete employee
function deleteEmployee(id) {
    if (!confirm("Are you sure you want to delete this employee?")) return;

    let formData = new FormData();
    formData.append("id", id);

    fetch("../backend/delete.php", {
        method: "POST",
        body: formData
    })
        .then(res => res.text())
        .then(response => {
            if (response.includes("employee_deleted")) {
                loadEmployees();
            } else {
                alert("Error: " + response);
            }
        })
        .catch(err => console.error("Error:", err));
}

// Cancel edit mode
function cancelEdit() {
    clearForm();
    editingId = null;
    document.querySelector(".add-btn").textContent = "Add Employee";
}

// Clear form fields
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("position").value = "";
    document.getElementById("salary").value = "";
}

// Client-side search (also supports the inline onkeyup field)
function filterEmployees(query) {
    const q = (query || "").toString().toLowerCase().trim();
    if (!q) {
        displayEmployees(allEmployees);
        return;
    }
    const filtered = allEmployees.filter(emp => {
        const idStr = String(emp.id || "");
        const name = (emp.name || "").toLowerCase();
        const email = (emp.email || "").toLowerCase();
        const position = (emp.position || "").toLowerCase();
        const salaryStr = String(emp.salary || "").toLowerCase();
        return (
            idStr.includes(q) ||
            name.includes(q) ||
            email.includes(q) ||
            position.includes(q) ||
            salaryStr.includes(q)
        );
    });
    displayEmployees(filtered);
}

function logout() {
    console.log("Logout button clicked"); 

    fetch("../backend/logout.php", { method: "POST" })
        .then(res => res.text())
        .then(data => {
            console.log("Logout response:", data);
            window.location.href = "login.html";
        })
        .catch(err => {
            console.error("Logout error:", err);
            window.location.href = "login.html";
        });
}