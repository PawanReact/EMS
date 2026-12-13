
document.getElementById("employeeForm")
    .addEventListener("submit", async function(event) {

        // Prevent page reload
        event.preventDefault();

        // Get form data
        const employee = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            phone: document.getElementById("phone").value,
            department: document.getElementById("department").value,

            salary: document.getElementById("salary").value
                ? Number(document.getElementById("salary").value)
                : null,

            joiningDate: document.getElementById("joiningDate").value || null
        };

        const message = document.getElementById("message");

        try {

            // Send data to Spring Boot API
            const response = await fetch("/api/employees", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(employee)
            });

            if (response.ok) {

                const savedEmployee = await response.json();

                message.textContent =
                    "Employee added successfully! ID: " + savedEmployee.id;

                message.style.color = "green";

                // Reset form
                document.getElementById("employeeForm").reset();

            } else {

                const error = await response.text();

                message.textContent =
                    "Failed to add employee: " + error;

                message.style.color = "red";
            }

        } catch (error) {

            message.textContent =
                "Server connection failed!";

            message.style.color = "red";

            console.error(error);
        }
    });
