
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    getEmployeeById,
    updateEmployee,
    uploadEmployeePhoto
} from "../services/employeeService";

function EditEmployee() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        name: "",
        email: "",
        phone: "",
        department: "",
        designation: "",
        salary: "",
        joiningDate: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const [profilePhoto, setProfilePhoto] = useState(null);
    const [photoPreview, setPhotoPreview] = useState("");
    const [existingPhoto, setExistingPhoto] = useState("");

    const API_BASE_URL = "http://localhost:8080";

    // Fetch Employee By ID
    useEffect(() => {

        const fetchEmployee = async () => {

            try {

                const response = await getEmployeeById(id);

                const data = response.data;

                setEmployee({
                    name: data.name || "",
                    email: data.email || "",
                    phone: data.phone || "",
                    department: data.department || "",
                    designation: data.designation || "",
                    salary: data.salary ?? "",
                    joiningDate: data.joiningDate ?? ""
                });

                if (data.profilePhoto) {
                    setExistingPhoto(
                        `${API_BASE_URL}${data.profilePhoto}`
                    );
                }

            } catch (err) {

                console.error("FETCH ERROR:", err);

                setError(
                    err.response?.data?.message ||
                    "Unable to load employee details."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchEmployee();

    }, [id]);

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

            setError("Only JPG and PNG images are allowed!");

            e.target.value = "";

            return;
        }

        if (file.size > 5 * 1024 * 1024) {

            setError("Photo size must be below 5 MB!");

            e.target.value = "";

            return;
        }

        setError("");

        setProfilePhoto(file);

        setPhotoPreview(URL.createObjectURL(file));

    };

    // Handle Update
    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        setSaving(true);

        try {

            const employeeData = {

                ...employee,

                salary: employee.salary !== ""
                    ? Number(employee.salary)
                    : null,

                joiningDate: employee.joiningDate || null

            };

            // Step 1: Update Employee Details
            await updateEmployee(id, employeeData);

            // Step 2: Upload New Photo (if selected)
            if (profilePhoto) {

                await uploadEmployeePhoto(
                    id,
                    profilePhoto
                );

            }

            setMessage("Employee updated successfully!");

            // Redirect after success
            setTimeout(() => {

                navigate(`/employee/${id}`);

            }, 1000);

        } catch (err) {

            console.error("UPDATE ERROR:", err);

            setError(
                err.response?.data?.message ||
                err.response?.data?.detail ||
                err.response?.data?.error ||
                "Failed to update employee."
            );

        } finally {

            setSaving(false);

        }

    };

    // Loading
    if (loading) {

        return (
            <div className="container-fluid py-5 text-center">

                <div className="spinner-border text-primary"></div>

                <p className="mt-2">
                    Loading employee details...
                </p>

            </div>
        );

    }

    // Error
    if (error && !employee.name) {

        return (
            <div className="container-fluid py-4">

                <div className="alert alert-danger">
                    {error}
                </div>

                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/employee-list")}
                >
                    Back to Employee List
                </button>

            </div>
        );

    }

    return (

        <div className="container-fluid py-3">

            {/* Page Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>
                    <h2 className="fw-bold">
                        Edit Employee
                    </h2>

                    <p className="text-muted mb-0">
                        Update employee information
                    </p>
                </div>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/employee-list")}
                >
                    Back to List
                </button>

            </div>


            {/* Employee Form */}

            <div className="card border-0 shadow-sm">

                <div className="card-body p-4">

                    <h5 className="mb-4">
                        Update Employee Details
                    </h5>

                    <form onSubmit={handleSubmit}>

                        {/* Profile Photo */}

                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Profile Photo
                            </label>

                            <div className="mb-3">

                                {photoPreview || existingPhoto ? (

                                    <img
                                        src={photoPreview || existingPhoto}
                                        alt="Employee Profile"
                                        className="rounded-circle border"
                                        style={{
                                            width: "110px",
                                            height: "110px",
                                            objectFit: "cover"
                                        }}
                                    />

                                ) : (

                                    <div
                                        className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center fw-bold"
                                        style={{
                                            width: "110px",
                                            height: "110px",
                                            fontSize: "30px"
                                        }}
                                    >
                                        {employee.name
                                            .trim()
                                            .split(/\s+/)
                                            .slice(0, 2)
                                            .map(word => word[0])
                                            .join("")
                                            .toUpperCase()
                                        }
                                    </div>

                                )}

                            </div>

                            <input
                                type="file"
                                className="form-control"
                                accept="image/jpeg,image/png"
                                onChange={handlePhotoChange}
                            />

                            <small className="text-muted">
                                JPG or PNG. Maximum 5 MB.
                                Leave empty to keep existing photo.
                            </small>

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
                                value={employee.salary}
                                onChange={handleChange}
                                min="0"
                                step="0.01"
                            />

                        </div>


                        {/* Joining Date */}

                        <div className="mb-4">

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


                        {/* Messages */}

                        {message && (

                            <div className="alert alert-success">
                                {message}
                            </div>

                        )}

                        {error && (

                            <div className="alert alert-danger">
                                {error}
                            </div>

                        )}


                        {/* Buttons */}

                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={saving}
                        >

                            {saving
                                ? "Updating..."
                                : "Update Employee"
                            }

                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary ms-2"
                            disabled={saving}
                            onClick={() => navigate("/employee-list")}
                        >
                            Cancel
                        </button>

                    </form>

                </div>

            </div>

        </div>
    );
}

export default EditEmployee;
