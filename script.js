var employees = [
    {
        id: 1001,
        name: "Kaleab Assefa",
        email: "Kaleab.Assefa@company.com",
        phone: "(704) 555-0134",
        position: "Fullstack Developer",
        department: "Engineering",
        salary: 92000,
        joinDate: "2026-03-14"
    },
    {
        id: 1002,
        name: "Diego Ramirez",
        email: "diego.ramirez@company.com",
        phone: "(704) 555-0189",
        position: "Backend Engineer",
        department: "Engineering",
        salary: 104500,
        joinDate: "2026-07-01"
    },
    {
        id: 1003,
        name: "Abebe Bekele",
        email: "Abebe.Bekele@company.com",
        phone: "(704) 555-0212",
        position: "Payroll Specialist",
        department: "Finance",
        salary: 68000,
        joinDate: "2023-01-09"
    },
    {
        id: 1004,
        name: "Jordan Blake",
        email: "jordan.blake@company.com",
        phone: "(704) 555-0245",
        position: "Talent Acquisition Lead",
        department: "Human Resources",
        salary: 78500,
        joinDate: "2020-11-23"
    },
    {
        id: 1005,
        name: "Sofia Marchetti",
        email: "sofia.marchetti@company.com",
        phone: "(704) 555-0278",
        position: "Marketing Manager",
        department: "Marketing",
        salary: 87000,
        joinDate: "2019-05-30"
    }
];

var nextId = 1006;

var menuButton = document.getElementById("menuButton");
var navMenu = document.getElementById("navMenu");

var employeeForm = document.getElementById("employeeForm");
var employeeTableBody = document.getElementById("employeeTableBody");
var noResultsMessage = document.getElementById("noResultsMessage");

var filterForm = document.getElementById("filterForm");
var clearFilterBtn = document.getElementById("clearFilterBtn");
var searchNameInput = document.getElementById("searchName");
var filterDepartmentSelect = document.getElementById("filterDepartment");
var filterPositionInput = document.getElementById("filterPosition");


function renderTable(employeeList) {

    employeeTableBody.innerHTML = "";

    if (employeeList.length === 0) {
        noResultsMessage.style.display = "block";
        return;
    } else {
        noResultsMessage.style.display = "none";
    }

    for (var i = 0; i < employeeList.length; i++) {
        var employee = employeeList[i];

        var row = document.createElement("tr");

        row.setAttribute("data-id", employee.id);

        var formattedSalary = "$" + employee.salary.toLocaleString();

        row.innerHTML =
            "<td>" + employee.id + "</td>" +
            "<td>" + employee.name + "</td>" +
            "<td>" + employee.email + "</td>" +
            "<td>" + employee.position + "</td>" +
            "<td>" + employee.department + "</td>" +
            "<td>" + formattedSalary + "</td>" +
            "<td>" +
            "<button type='button' class='btn btn-small btn-delete'>Delete</button>" +
            "</td>";

        employeeTableBody.appendChild(row);
    }
}

renderTable(employees);


employeeForm.addEventListener("submit", function (event) {

    event.preventDefault();

    var name = document.getElementById("fullName").value.trim();
    var email = document.getElementById("email").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var position = document.getElementById("position").value.trim();
    var department = document.getElementById("department").value;
    var salary = document.getElementById("salary").value;

    if (name === "" || email === "" || position === "" || department === "" || salary === "") {
        alert("Please fill in all required fields.");
        return;
    }

    var newEmployee = {
        id: nextId,
        name: name,
        email: email,
        phone: phone,
        position: position,
        department: department,
        salary: Number(salary)
    };

    employees.push(newEmployee);

    nextId = nextId + 1;

    renderTable(employees);

    employeeForm.reset();
});

employeeTableBody.addEventListener("click", function (event) {


    if (event.target.classList.contains("btn-delete")) {

        var row = event.target.closest("tr");

        var employeeId = Number(row.getAttribute("data-id"));

        var confirmDelete = confirm("Are you sure you want to delete this employee?");
        if (!confirmDelete) {
            return;
        }

        employees = employees.filter(function (employee) {
            return employee.id !== employeeId;
        });

        renderTable(employees);
    }
});

function applyFilters() {


    var nameQuery = searchNameInput.value.trim().toLowerCase();
    var departmentQuery = filterDepartmentSelect.value;
    var positionQuery = filterPositionInput.value.trim().toLowerCase();

    var filteredEmployees = employees.filter(function (employee) {

        var matchesName = employee.name.toLowerCase().indexOf(nameQuery) !== -1;
        var matchesDepartment = departmentQuery === "" || employee.department === departmentQuery;
        var matchesPosition = employee.position.toLowerCase().indexOf(positionQuery) !== -1;

        return matchesName && matchesDepartment && matchesPosition;
    });

    renderTable(filteredEmployees);
}

filterForm.addEventListener("submit", function (event) {
    event.preventDefault();
    applyFilters();
});

searchNameInput.addEventListener("input", applyFilters);

filterDepartmentSelect.addEventListener("change", applyFilters);

clearFilterBtn.addEventListener("click", function () {
    filterForm.reset();
    renderTable(employees);
});
