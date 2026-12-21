
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CRow,
    CSpinner
} from "@coreui/react";

import { getEmployeeById } from "../services/employeeService";

import "./EmployeeDetail.css";


// Reusable Information Item

const InfoItem = ({ icon, label, value }) => (

    <div className="employee-info-item">

        <div className="employee-info-icon">
            <i className={`bi ${icon}`}></i>
        </div>

        <div className="employee-info-content">

            <div className="employee-info-label">
                {label}
            </div>

            <div className="employee-info-value">
                {value || "N/A"}
            </div>

        </div>

    </div>
);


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

        let active = true;

        const fetchEmployee = async () => {

            setLoading(true);
            setError("");
            setEmployee(null);
            setPhotoError(false);

            try {

                const response = await getEmployeeById(id);

                if (active) {
                    setEmployee(response.data);
                }

            } catch (err) {

                console.error("EMPLOYEE DETAIL ERROR:", err);

                if (active) {

                    setError(
                        err.response?.data?.message ||
                        err.response?.data?.error ||
                        "Unable to load employee details."
                    );

                }

            } finally {

                if (active) {
                    setLoading(false);
                }

            }
        };

        fetchEmployee();

        return () => {
            active = false;
        };

    }, [id]);


    // Navigation Functions

    const handleBack = () => {
        navigate("/employee-list");
    };

    const handleEdit = () => {
        navigate(`/employee/edit-employee/${employee.id}`);
    };


    // Employee Initials

    const initials = employee?.name
        ? employee.name
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map(word => word[0])
            .join("")
            .toUpperCase()
        : "EM";


    // Profile Photo URL

    const profilePhotoUrl = employee?.profilePhoto
        ? `${API_BASE_URL}${employee.profilePhoto}`
        : null;


    // Format Salary

    const formattedSalary =
        employee?.salary != null && employee.salary !== ""
            ? Number(employee.salary).toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
                maximumFractionDigits: 2
            })
            : "N/A";


    // Format Joining Date

    const formattedDate = employee?.joiningDate
        ? new Date(employee.joiningDate + "T00:00:00")
            .toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "long",
                year: "numeric"
            })
        : "N/A";

    // Loading State

    if (loading) {

        return (

            <div className="employee-detail-page text-center py-5">

                <CSpinner color="primary" />

                <p className="text-body-secondary mt-3">
                    Loading employee profile...
                </p>

            </div>

        );
    }


    // Error / Employee Not Found State

    if (error || !employee) {

        return (

            <div className="employee-detail-page">

                <CCard className="border-0 shadow-sm">

                    <CCardBody className="text-center py-5">

                        <div className="employee-empty-icon mb-3">

                            <i className={`bi ${
                                error
                                    ? "bi-exclamation-circle"
                                    : "bi-person-x"
                            }`}></i>

                        </div>

                        <h5 className="fw-bold">
                            {error ? "Something Went Wrong" : "Employee Not Found"}
                        </h5>

                        <p className="text-body-secondary">
                            {error || "The requested employee does not exist."}
                        </p>

                        <CButton
                            color="primary"
                            onClick={handleBack}
                        >
                            <i className="bi bi-arrow-left me-2"></i>
                            Back to Employee List
                        </CButton>

                    </CCardBody>

                </CCard>

            </div>

        );
    }


    return (

        <div className="employee-detail-page container-fluid px-0">

            {/* Page Header */}

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <div>

                    <div className="d-flex align-items-center gap-2 mb-2">

                        <i className="bi bi-house-door text-primary"></i>

                        <span className="text-body-secondary small">
                            Dashboard / Employees / Employee Profile
                        </span>

                    </div>

                    <h3 className="fw-bold mb-1">
                        Employee Profile
                    </h3>

                    <p className="text-body-secondary mb-0">
                        View complete employee information and employment details.
                    </p>

                </div>

                <CButton
                    color="secondary"
                    variant="outline"
                    onClick={handleBack}
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to List
                </CButton>

            </div>


            {/* Employee Profile Header */}

            <CCard className="border-0 shadow-sm employee-profile-card mb-4">

                <CCardBody className="p-3 p-md-4">

                    <CRow className="align-items-center g-3">

                        <CCol md={8}>

                            <div className="d-flex align-items-center gap-3 flex-wrap">

                                {/* Employee Photo */}

                                <div className="employee-detail-avatar">

                                    {profilePhotoUrl && !photoError ? (

                                        <img
                                            src={profilePhotoUrl}
                                            alt={employee.name || "Employee"}
                                            onError={() => setPhotoError(true)}
                                        />

                                    ) : (

                                        <span>{initials}</span>

                                    )}

                                </div>


                                {/* Employee Details */}

                                <div className="employee-profile-info">

                                    <h3 className="fw-bold mb-1">
                                        {employee.name || "N/A"}
                                    </h3>

                                    <p className="text-body-secondary mb-2">
                                        Employee ID: #{employee.id}
                                    </p>

                                    <div className="d-flex flex-wrap gap-2">

                                        <span className="badge bg-success bg-opacity-10 text-success px-3 py-2">
                                            <i className="bi bi-check-circle me-1"></i>
                                            Employee
                                        </span>

                                        {employee.designation && (

                                            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2">
                                                <i className="bi bi-briefcase me-1"></i>
                                                {employee.designation}
                                            </span>

                                        )}

                                    </div>

                                </div>

                            </div>

                        </CCol>


                        {/* Edit Button */}

                        <CCol md={4} className="text-md-end">

                            <CButton
                                color="primary"
                                onClick={handleEdit}
                            >
                                <i className="bi bi-pencil-square me-2"></i>
                                Edit Employee
                            </CButton>

                        </CCol>

                    </CRow>

                </CCardBody>

            </CCard>


            {/* Summary Cards */}

            <CRow className="g-3 mb-4">

                {/* Department */}

                <CCol md={4}>

                    <CCard className="border-0 shadow-sm employee-summary-card h-100">

                        <CCardBody className="d-flex align-items-center gap-3">

                            <div className="summary-icon department-icon">
                                <i className="bi bi-diagram-3"></i>
                            </div>

                            <div>

                                <p className="text-body-secondary small mb-1">
                                    Department
                                </p>

                                <h5 className="fw-bold mb-0">
                                    {employee.department || "N/A"}
                                </h5>

                            </div>

                        </CCardBody>

                    </CCard>

                </CCol>


                {/* Monthly Salary */}

                <CCol md={4}>

                    <CCard className="border-0 shadow-sm employee-summary-card h-100">

                        <CCardBody className="d-flex align-items-center gap-3">

                            <div className="summary-icon salary-icon">
                                <i className="bi bi-currency-rupee"></i>
                            </div>

                            <div>

                                <p className="text-body-secondary small mb-1">
                                    Monthly Salary
                                </p>

                                <h5 className="fw-bold text-success mb-0">
                                    {formattedSalary}
                                </h5>

                            </div>

                        </CCardBody>

                    </CCard>

                </CCol>


                {/* Joining Date */}

                <CCol md={4}>

                    <CCard className="border-0 shadow-sm employee-summary-card h-100">

                        <CCardBody className="d-flex align-items-center gap-3">

                            <div className="summary-icon joining-icon">
                                <i className="bi bi-calendar-check"></i>
                            </div>

                            <div>

                                <p className="text-body-secondary small mb-1">
                                    Joining Date
                                </p>

                                <h6 className="fw-bold mb-0">
                                    {formattedDate}
                                </h6>

                            </div>

                        </CCardBody>

                    </CCard>

                </CCol>

            </CRow>

            {/* Personal Information */}

            <CCard className="border-0 shadow-sm mb-4 employee-information-card">

                <CCardHeader className="bg-body border-bottom p-3">

                    <div className="d-flex align-items-center gap-3">

                        <div className="employee-section-icon">
                            <i className="bi bi-person-lines-fill"></i>
                        </div>

                        <div>
                            <h5 className="fw-bold mb-1">
                                Personal Information
                            </h5>

                            <small className="text-body-secondary">
                                Employee personal and contact details
                            </small>
                        </div>

                    </div>

                </CCardHeader>

                <CCardBody className="p-3 p-md-4">

                    <CRow className="g-4">

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-person"
                                label="Full Name"
                                value={employee.name}
                            />
                        </CCol>

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-envelope"
                                label="Email Address"
                                value={employee.email}
                            />
                        </CCol>

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-telephone"
                                label="Phone Number"
                                value={employee.phone}
                            />
                        </CCol>

                    </CRow>

                </CCardBody>

            </CCard>


            {/* Job Information */}

            <CCard className="border-0 shadow-sm mb-4 employee-information-card">

                <CCardHeader className="bg-body border-bottom p-3">

                    <div className="d-flex align-items-center gap-3">

                        <div className="employee-section-icon">
                            <i className="bi bi-building"></i>
                        </div>

                        <div>
                            <h5 className="fw-bold mb-1">
                                Job Information
                            </h5>

                            <small className="text-body-secondary">
                                Employee designation and employment details
                            </small>
                        </div>

                    </div>

                </CCardHeader>

                <CCardBody className="p-3 p-md-4">

                    <CRow className="g-4">

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-hash"
                                label="Employee ID"
                                value={`#${employee.id}`}
                            />
                        </CCol>

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-diagram-3"
                                label="Department"
                                value={employee.department}
                            />
                        </CCol>

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-briefcase"
                                label="Designation"
                                value={employee.designation}
                            />
                        </CCol>

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-calendar-event"
                                label="Joining Date"
                                value={formattedDate}
                            />
                        </CCol>

                        <CCol md={6}>
                            <InfoItem
                                icon="bi-currency-rupee"
                                label="Monthly Salary"
                                value={formattedSalary}
                            />
                        </CCol>

                    </CRow>

                </CCardBody>

            </CCard>


            {/* Bottom Actions */}

            <div className="d-flex justify-content-end gap-2 mb-4">

                <CButton
                    color="secondary"
                    variant="outline"
                    onClick={handleBack}
                >
                    <i className="bi bi-arrow-left me-2"></i>
                    Back to Employee List
                </CButton>

                <CButton
                    color="primary"
                    onClick={handleEdit}
                >
                    <i className="bi bi-pencil-square me-2"></i>
                    Edit Employee
                </CButton>

            </div>

        </div>

    );

}

export default EmployeeDetail;
