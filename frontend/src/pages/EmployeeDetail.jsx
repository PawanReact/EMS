
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import { getEmployeeById } from "../services/employeeService";

function EmployeeDetail() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [photoError, setPhotoError] = useState(false);

    // Backend Base URL
    const API_BASE_URL = "http://localhost:8080";

    // Fetch Employee Details
    useEffect(() => {

        const fetchEmployee = async () => {

            setLoading(true);
            setError("");
            setPhotoError(false);

            try {

                const response = await getEmployeeById(id);

                setEmployee(response.data);

            } catch (err) {

                console.error("EMPLOYEE DETAIL ERROR:", err);

                setError(
                    err.response?.data?.message ||
                    err.response?.data?.error ||
                    "Unable to load employee details."
                );

            } finally {

                setLoading(false);

            }
        };

        fetchEmployee();

    }, [id]);

    // Loading
    if (loading) {

        return (
            <div className="container-fluid py-5 text-center">

                <div className="spinner-border text-primary"></div>

                <p className="mt-2">
                    Loading employee profile...
                </p>

            </div>
        );
    }

    // Error
    if (error) {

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

    // Employee Not Found
    if (!employee) {

        return (
            <div className="container-fluid py-4">

                <div className="alert alert-warning">
                    Employee not found.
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

    // Generate Employee Initials
    const initials = employee.name
        ? employee.name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0])
            .join("")
            .toUpperCase()
        : "EM";

    // Profile Photo URL
    const profilePhotoUrl = employee.profilePhoto
        ? `${API_BASE_URL}${employee.profilePhoto}`
        : null;

    // Format Salary
    const formattedSalary = employee.salary != null &&
    employee.salary !== ""
        ? Number(employee.salary).toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 2
        })
        : "N/A";

    // Format Joining Date
    const formattedDate = employee.joiningDate
        ? new Date(employee.joiningDate + "T00:00:00")
            .toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            })
        : "N/A";

    return (

        <div className="container-fluid py-3">

            {/* Page Header */}

            <div className="d-flex justify-content-between align-items-center mb-4">

                <div>

                    <h2 className="fw-bold mb-1">
                        Employee Profile
                    </h2>

                    <p className="text-muted mb-0">
                        View complete employee information
                    </p>

                </div>

                <button
                    className="btn btn-outline-secondary"
                    onClick={() => navigate("/employee-list")}
                >
                    Back to List
                </button>

            </div>


            {/* Profile Header */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-body p-4">

                    <div className="row align-items-center">

                        <div className="col-md-8">

                            <div className="d-flex align-items-center">

                                {/* Employee Profile Photo */}

                                {profilePhotoUrl && !photoError ? (

                                    <img
                                        src={profilePhotoUrl}
                                        alt={employee.name || "Employee"}
                                        className="rounded-circle me-4 border"
                                        style={{
                                            width: "85px",
                                            height: "85px",
                                            minWidth: "85px",
                                            objectFit: "cover"
                                        }}
                                        onError={() => setPhotoError(true)}
                                    />

                                ) : (

                                    <div
                                        className="rounded-circle bg-primary bg-opacity-10 text-primary d-flex align-items-center justify-content-center me-4 fw-bold"
                                        style={{
                                            width: "85px",
                                            height: "85px",
                                            minWidth: "85px",
                                            fontSize: "28px"
                                        }}
                                    >
                                        {initials}
                                    </div>

                                )}


                                {/* Employee Name */}

                                <div>

                                    <h3 className="fw-bold mb-1">
                                        {employee.name || "N/A"}
                                    </h3>

                                    <p className="text-muted mb-2">
                                        Employee ID: #{employee.id}
                                    </p>

                                    <div className="d-flex flex-wrap gap-2">

                                        <span className="badge bg-success">
                                            Employee
                                        </span>

                                        {employee.designation && (

                                            <span className="badge bg-primary">
                                                {employee.designation}
                                            </span>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* Edit Button */}

                        <div className="col-md-4 text-md-end mt-3 mt-md-0">

                            <button
                                className="btn btn-primary"
                                onClick={() => navigate(
                                    `/employee/edit-employee/${employee.id}`
                                )}
                            >
                                <i className="bi bi-pencil-square me-2"></i>
                                Edit Employee
                            </button>

                        </div>

                    </div>

                </div>

            </div>


            {/* Summary Cards */}

            <div className="row g-3 mb-4">

                {/* Department */}

                <div className="col-md-4">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body">

                            <p className="text-muted mb-2">
                                Department
                            </p>

                            <h5 className="fw-bold mb-0">
                                {employee.department || "N/A"}
                            </h5>

                        </div>

                    </div>

                </div>


                {/* Monthly Salary */}

                <div className="col-md-4">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body">

                            <p className="text-muted mb-2">
                                Monthly Salary
                            </p>

                            <h5 className="fw-bold text-success mb-0">
                                {formattedSalary}
                            </h5>

                        </div>

                    </div>

                </div>


                {/* Joining Date */}

                <div className="col-md-4">

                    <div className="card border-0 shadow-sm h-100">

                        <div className="card-body">

                            <p className="text-muted mb-2">
                                Joining Date
                            </p>

                            <h5 className="fw-bold mb-0">
                                {formattedDate}
                            </h5>

                        </div>

                    </div>

                </div>

            </div>


            {/* Personal Information */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-header bg-white py-3">

                    <h5 className="fw-bold mb-0">
                        Personal Information
                    </h5>

                </div>

                <div className="card-body p-4">

                    <div className="row">

                        <div className="col-md-6 mb-4">

                            <label className="text-muted small">
                                Full Name
                            </label>

                            <p className="fw-semibold mb-0">
                                {employee.name || "N/A"}
                            </p>

                        </div>


                        <div className="col-md-6 mb-4">

                            <label className="text-muted small">
                                Email Address
                            </label>

                            <p className="fw-semibold mb-0">
                                {employee.email || "N/A"}
                            </p>

                        </div>


                        <div className="col-md-6 mb-2">

                            <label className="text-muted small">
                                Phone Number
                            </label>

                            <p className="fw-semibold mb-0">
                                {employee.phone || "N/A"}
                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* Job Information */}

            <div className="card border-0 shadow-sm mb-4">

                <div className="card-header bg-white py-3">

                    <h5 className="fw-bold mb-0">
                        Job Information
                    </h5>

                </div>

                <div className="card-body p-4">

                    <div className="row">

                        {/* Employee ID */}

                        <div className="col-md-6 mb-4">

                            <label className="text-muted small">
                                Employee ID
                            </label>

                            <p className="fw-semibold mb-0">
                                #{employee.id}
                            </p>

                        </div>


                        {/* Department */}

                        <div className="col-md-6 mb-4">

                            <label className="text-muted small">
                                Department
                            </label>

                            <p className="fw-semibold mb-0">
                                {employee.department || "N/A"}
                            </p>

                        </div>


                        {/* Designation */}

                        <div className="col-md-6 mb-4">

                            <label className="text-muted small">
                                Designation
                            </label>

                            <p className="fw-semibold mb-0">
                                {employee.designation || "N/A"}
                            </p>

                        </div>


                        {/* Joining Date */}

                        <div className="col-md-6 mb-4">

                            <label className="text-muted small">
                                Joining Date
                            </label>

                            <p className="fw-semibold mb-0">
                                {formattedDate}
                            </p>

                        </div>


                        {/* Monthly Salary */}

                        <div className="col-md-6 mb-2">

                            <label className="text-muted small">
                                Monthly Salary
                            </label>

                            <p className="fw-semibold text-success mb-0">
                                {formattedSalary}
                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* Bottom Actions */}

            <div className="d-flex justify-content-end gap-2 mb-4">

                <button
                    className="btn btn-secondary"
                    onClick={() => navigate("/employee-list")}
                >
                    Back to Employee List
                </button>

                <button
                    className="btn btn-primary"
                    onClick={() => navigate(
                        `/employee/edit-employee/${employee.id}`
                    )}
                >
                    Edit Employee
                </button>

            </div>

        </div>
    );
}

export default EmployeeDetail;
