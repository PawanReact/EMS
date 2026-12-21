import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import {
    getAllEmployees,
    deleteEmployee,
    searchEmployees
} from "../services/employeeService";

import "./EmployeeList.css";

function EmployeeList({ dashboard = false }) {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const keyword = searchParams.get("search") || "";

    const [searchText, setSearchText] = useState(keyword);

    // Dashboard: Show only 5 employees
    const displayedEmployees = dashboard
        ? employees.slice(0, 5)
        : employees;

    // Sync search input with URL
    useEffect(() => {
        setSearchText(keyword);
    }, [keyword]);

    // Fetch Employees
    const fetchEmployees = async () => {
        try {
            setLoading(true);
            setError("");

            const response = keyword
                ? await searchEmployees(keyword)
                : await getAllEmployees();

            if (Array.isArray(response.data)) {
                setEmployees(response.data);
            } else {
                setEmployees([]);
                setError("Invalid employee data received.");
            }

        } catch (err) {
            console.error("FETCH ERROR:", err);

            setError(
                err.response?.data?.message ||
                "Unable to load employees."
            );

        } finally {
            setLoading(false);
        }
    };

    // Load Employees
    useEffect(() => {
        fetchEmployees();
    }, [keyword]);

    // Search Employees
    const handleSearch = (e) => {
        e.preventDefault();

        const value = searchText.trim();

        setSearchParams(
            value ? { search: value } : {}
        );
    };

    // Clear Search
    const handleClearSearch = () => {
        setSearchText("");
        setSearchParams({});
    };

    // View Employee
    const handleView = (id) => {
        navigate(`/employee/employee-detail/${id}`);
    };

    // Edit Employee
    const handleEdit = (id) => {
        navigate(`/employee/edit-employee/${id}`);
    };

    // Delete Employee
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this employee?")) {
            return;
        }

        try {
            await deleteEmployee(id);

            setEmployees(prev =>
                prev.filter(emp => emp.id !== id)
            );

        } catch (err) {
            console.error("DELETE ERROR:", err);

            alert(
                err.response?.data?.message ||
                "Failed to delete employee."
            );
        }
    };

    // Format Salary
    const formatSalary = (salary) => {

        if (salary === null || salary === undefined || salary === "") {
            return "—";
        }

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(salary);
    };

    // Format Date
    const formatDate = (date) => {

        if (!date) return "—";

        const parsedDate = new Date(date + "T00:00:00");

        if (Number.isNaN(parsedDate.getTime())) {
            return date;
        }

        return parsedDate.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };

    // Employee Initials
    const getInitials = (name) => {

        if (!name) return "NA";

        return name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0])
            .join("")
            .toUpperCase();
    };
    return (

        <div className="employee-list-page">

            {/* Page Header */}

            {!dashboard && (

                <div className="employee-page-header">

                    <div>
                        <h3>Employee Management</h3>

                        <p>
                            Dashboard / Employees / Employee List
                        </p>
                    </div>

                    <button
                        className="btn btn-primary add-employee-btn"
                        onClick={() => navigate("/employee/add-employee")}
                    >
                        <i className="bi bi-plus-lg me-2"></i>
                        Add Employee
                    </button>

                </div>

            )}


            {/* Statistics Cards */}

            {!dashboard && (

                <div className="row g-3 mb-4">

                    <div className="col-md-4">

                        <div className="employee-stat-card">

                            <div className="stat-icon stat-blue">
                                <i className="bi bi-people"></i>
                            </div>

                            <div>
                                <p>Total Employees</p>
                                <h4>{employees.length}</h4>
                            </div>

                        </div>

                    </div>


                    <div className="col-md-4">

                        <div className="employee-stat-card">

                            <div className="stat-icon stat-green">
                                <i className="bi bi-person-check"></i>
                            </div>

                            <div>
                                <p>Showing Records</p>
                                <h4>{employees.length}</h4>
                            </div>

                        </div>

                    </div>


                    <div className="col-md-4">

                        <div className="employee-stat-card">

                            <div className="stat-icon stat-orange">
                                <i className="bi bi-search"></i>
                            </div>

                            <div>
                                <p>Search Status</p>

                                <h4 className="search-status">
                                    {keyword ? "Filtered" : "All Records"}
                                </h4>
                            </div>

                        </div>

                    </div>

                </div>

            )}


            {/* Employee Table Card */}

            <div className="card employee-table-card">

                {/* Card Header */}

                {!dashboard && (

                    <div className="employee-card-header">

                        <div>
                            <h5>
                                <i className="bi bi-people me-2"></i>
                                All Employees
                            </h5>

                            <p>
                                Manage and view all employee records
                            </p>
                        </div>

                        <button
                            className="btn btn-light refresh-btn"
                            onClick={fetchEmployees}
                            disabled={loading}
                        >
                            <i className={`bi bi-arrow-clockwise me-2 ${loading ? "spin-icon" : ""}`}></i>
                            Refresh
                        </button>

                    </div>

                )}


                {/* Search Section */}

                {!dashboard && (

                    <div className="employee-search-section">

                        <form
                            className="employee-search-form"
                            onSubmit={handleSearch}
                        >

                            <div className="search-input-wrapper">

                                <i className="bi bi-search"></i>

                                <input
                                    type="text"
                                    placeholder="Search by name, email, department..."
                                    value={searchText}
                                    onChange={(e) => setSearchText(e.target.value)}
                                />

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary"
                            >
                                Search
                            </button>

                            {keyword && (

                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={handleClearSearch}
                                >
                                    <i className="bi bi-x-lg me-1"></i>
                                    Clear
                                </button>

                            )}

                        </form>

                        {keyword && (

                            <div className="search-result-info">

                                <i className="bi bi-funnel me-1"></i>

                                Results for:

                                <strong className="ms-1">
                                    {keyword}
                                </strong>

                            </div>

                        )}

                    </div>

                )}


                {/* Error Message */}

                {error && (

                    <div className="alert alert-danger mx-4 mt-3">

                        <i className="bi bi-exclamation-triangle me-2"></i>

                        {error}

                        <button
                            className="btn btn-sm btn-outline-danger ms-3"
                            onClick={fetchEmployees}
                        >
                            Try Again
                        </button>

                    </div>

                )}


                {/* Loading */}

                {loading && (

                    <div className="employee-loading">

                        <div className="spinner-border text-primary"></div>

                        <p>Loading employees...</p>

                    </div>

                )}


                {/* Employee Table */}

                {!loading && !error && (

                    <div className="table-responsive">

                        <table className="table employee-table align-middle">

                            <thead>
                            <tr>

                                <th>ID</th>

                                <th>EMPLOYEE</th>
                                <th>CONTACT</th>
                                <th>DEPARTMENT</th>

                                {dashboard && (
                                    <th>DESIGNATION</th>
                                )}

                                {!dashboard && (
                                    <>
                                        <th>SALARY</th>
                                        <th>JOINING DATE</th>
                                        <th className="text-center">
                                            ACTIONS
                                        </th>
                                    </>
                                )}

                            </tr>
                            </thead>

                            <tbody>
                            {displayedEmployees.length > 0 ? (

                                displayedEmployees.map(emp => (

                                    <tr key={emp.id}>

                                        {/* Employee ID */}

                                        <td>
                                                <span className="employee-id">
                                                    #{emp.id}
                                                </span>
                                        </td>


                                        {/* Employee Information */}

                                        <td>
                                            <div className="employee-info">

                                                <div className="employee-avatar">
                                                    {getInitials(emp.name)}
                                                </div>

                                                <div>
                                                    <h6>{emp.name || "—"}</h6>

                                                    {!dashboard && (
                                                        <small>
                                                            {emp.designation || "Employee"}
                                                        </small>
                                                    )}

                                                </div>

                                            </div>
                                        </td>


                                        {/* Contact Information */}

                                        <td>
                                                <div className="employee-contact">

                                                        <span>
                                                            {emp.email || "—"}
                                                        </span>

                                                    <small>
                                                        {emp.phone || "No phone"}
                                                    </small>

                                                </div>
                                        </td>


                                        {/* Department */}

                                        <td>
                                                <span className="department-badge">
                                                    {emp.department || "Not assigned"}
                                                </span>
                                        </td>


                                        {/* Dashboard Designation */}

                                        {dashboard && (
                                            <td>
                                                {emp.designation || "Employee"}
                                            </td>
                                        )}


                                        {/* Salary, Date and Actions */}

                                        {!dashboard && (

                                            <>

                                                {/* Salary */}

                                                <td>
                                                    <strong className="salary-text">
                                                        {formatSalary(emp.salary)}
                                                    </strong>
                                                </td>


                                                {/* Joining Date */}

                                                <td>
                                                        <span className="joining-date">

                                                            <i className="bi bi-calendar3 me-2"></i>

                                                            {formatDate(emp.joiningDate)}

                                                        </span>
                                                </td>


                                                {/* Action Buttons */}

                                                <td>
                                                    <div className="employee-actions">

                                                        {/* View */}

                                                        <button
                                                            className="action-btn view-btn"
                                                            title="View Employee"
                                                            onClick={() => handleView(emp.id)}
                                                        >
                                                            <i className="bi bi-eye"></i>
                                                        </button>


                                                        {/* Edit */}

                                                        <button
                                                            className="action-btn edit-btn"
                                                            title="Edit Employee"
                                                            onClick={() => handleEdit(emp.id)}
                                                        >
                                                            <i className="bi bi-pencil-square"></i>
                                                        </button>


                                                        {/* Delete */}

                                                        <button
                                                            className="action-btn delete-btn"
                                                            title="Delete Employee"
                                                            onClick={() => handleDelete(emp.id)}
                                                        >
                                                            <i className="bi bi-trash3"></i>
                                                        </button>

                                                    </div>
                                                </td>

                                            </>

                                        )}

                                    </tr>

                                ))

                            ) : (

                                /* Empty State */

                                <tr>
                                    <td colSpan={dashboard ? 4 : 7}>

                                        <div className="employee-empty-state">

                                            <div className="empty-icon">
                                                <i className="bi bi-people"></i>
                                            </div>

                                            <h5>No Employees Found</h5>

                                            <p>
                                                {keyword
                                                    ? "Try searching with a different keyword."
                                                    : "Start by adding your first employee."}
                                            </p>

                                            {!dashboard && !keyword && (

                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() => navigate("/employee/add-employee")}
                                                >
                                                    <i className="bi bi-plus-lg me-2"></i>
                                                    Add Employee
                                                </button>

                                            )}

                                        </div>

                                    </td>
                                </tr>

                            )}

                            </tbody>

                        </table>

                    </div>

                )}


                {/* Table Footer */}

                {!loading && !error && displayedEmployees.length > 0 && (

                    <div className="employee-table-footer">

                        Showing

                        <strong className="mx-1">
                            {displayedEmployees.length}
                        </strong>

                        employee records

                    </div>

                )}

            </div>

        </div>

    );
}

export default EmployeeList;