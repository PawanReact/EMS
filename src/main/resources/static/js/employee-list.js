
document.addEventListener("DOMContentLoaded", function () {
    loadEmployees();
});

async function loadEmployees() {

    const tableBody =
        document.getElementById("employeeTableBody");

    const message =
        document.getElementById("message");

    try {

        const response = await fetch("/api/employees");

        if (!response.ok) {
            throw new Error("Failed to fetch employees");
        }

        const employees = await response.json();

        tableBody.replaceChildren();

        if (employees.length === 0) {
            message.textContent = "No employees found.";
            return;
        }

        message.textContent = "";

        employees.forEach(employee => {

            const row = document.createElement("tr");

            const values = [
                employee.id,
                employee.name,
                employee.email,
                employee.phone,
                employee.department,
                employee.salary,
                employee.joiningDate
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value ?? "-";

                row.appendChild(cell);

            });

            tableBody.appendChild(row);

        });

        console.log("Employees Loaded Successfully!");

    } catch (error) {

        console.error("Error:", error);

        message.textContent = "Unable to load employees!";

    }
}
