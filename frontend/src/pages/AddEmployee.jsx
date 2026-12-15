
import { useState } from "react";

import {
    createEmployee,
    uploadEmployeePhoto
} from "../services/employeeService";

function AddEmployee() {

    const initialState = {
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joiningDate: ""
    };

    const [employee, setEmployee] = useState(initialState);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState("info");

    const [loading, setLoading] = useState(false);

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState("");

    // Handle Input Change
    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle Photo Change
    const handlePhotoChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png"
        ];

        if (!allowedTypes.includes(file.type)) {

            setMessage("Only JPG and PNG images allowed!");
            setMessageType("danger");

            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            setMessage("Photo size must be below 5 MB!");
            setMessageType("danger");

            e.target.value = "";
            return;
        }

        setMessage("");

        setProfilePhoto(file);

        setPhotoPreview(URL.createObjectURL(file));
    };

    // Handle Form Submit
    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            // Prepare Employee Data
            const employeeData = {
                ...employee,

                salary: employee.salary
                    ? Number(employee.salary)
                    : null,

                joiningDate: employee.joiningDate || null
            };

            // Step 1: Create Employee
            const response = await createEmployee(employeeData);

            const employeeId = response.data.id;

            // Step 2: Upload Profile Photo
            if (profilePhoto) {

                await uploadEmployeePhoto(
                    employeeId,
                    profilePhoto
                );

            }

            // Success Message
            setMessage(
                "Employee added successfully! ID: " + employeeId
            );

            setMessageType("success");

            // Reset Form
            setEmployee({ ...initialState });

            setProfilePhoto(null);

            setPhotoPreview("");

            e.target.reset();

        } catch (error) {

            console.error("Employee Error:", error);

            console.error("Status:", error.response?.status);

            console.error("Response:", error.response?.data);

            setMessage(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "Failed to add employee!"
            );

            setMessageType("danger");

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="container-fluid py-3">

            <h2 className="fw-bold">
                Add New Employee
            </h2>

            <div className="card mt-4 shadow-sm border-0">

                <div className="card-body p-4">

                    <h5 className="mb-4">
                        Employee Details
                    </h5>

                    <form onSubmit={handleSubmit}>

                        {/* Profile Photo */}

                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Profile Photo
                            </label>

                            <input
                                type="file"
                                className="form-control"
                                accept="image/jpeg,image/png"
                                onChange={handlePhotoChange}
                            />

                            <small className="text-muted">
                                JPG or PNG. Maximum size 5 MB.
                            </small>

                            {photoPreview && (

                                <div className="mt-3">

                                    <img
                                        src={photoPreview}
                                        alt="Profile Preview"
                                        className="rounded-circle border"
                                        style={{
                                            width: "110px",
                                            height: "110px",
                                            objectFit: "cover"
                                        }}
                                    />

                                </div>

                            )}

                        </div>

                        {/* Employee Name */}

                        <div className="mb-3">

                            <label className="form-label">
                                Employee Name
                            </label>

                            <input
                                type="text"
                                name="name"
                                className="form-control"
                                placeholder="Enter name"
                                value={employee.name}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Email */}

                        <div className="mb-3">

                            <label className="form-label">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                className="form-control"
                                placeholder="Enter email"
                                value={employee.email}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Phone */}

                        <div className="mb-3">

                            <label className="form-label">
                                Phone
                            </label>

                            <input
                                type="text"
                                name="phone"
                                className="form-control"
                                placeholder="Enter phone"
                                value={employee.phone}
                                onChange={handleChange}
                            />

                        </div>

                        {/* Department */}

                        <div className="mb-3">

                            <label className="form-label">
                                Department
                            </label>

                            <input
                                type="text"
                                name="department"
                                className="form-control"
                                placeholder="Enter department"
                                value={employee.department}
                                onChange={handleChange}
                            />

                        </div>

                        {/* Designation */}

                        <div className="mb-3">

                            <label className="form-label">
                                Designation
                            </label>

                            <input
                                type="text"
                                name="designation"
                                className="form-control"
                                placeholder="Enter designation"
                                value={employee.designation}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        {/* Salary */}

                        <div className="mb-3">

                            <label className="form-label">
                                Salary
                            </label>

                            <input
                                type="number"
                                name="salary"
                                className="form-control"
                                placeholder="Enter salary"
                                step="0.01"
                                min="0"
                                value={employee.salary}
                                onChange={handleChange}
                            />

                        </div>

                        {/* Joining Date */}

                        <div className="mb-3">

                            <label className="form-label">
                                Joining Date
                            </label>

                            <input
                                type="date"
                                name="joiningDate"
                                className="form-control"
                                value={employee.joiningDate}
                                onChange={handleChange}
                            />

                        </div>

                        {/* Submit Button */}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={loading}
                        >

                            {loading
                                ? "Saving..."
                                : "Add Employee"
                            }

                        </button>

                    </form>

                    {/* Success / Error Message */}

                    {message && (

                        <div className={`alert alert-${messageType} mt-3`}>
                            {message}
                        </div>

                    )}

                </div>

            </div>

        </div>
    );
}

export default AddEmployee;
