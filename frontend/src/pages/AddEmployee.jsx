
import { useEffect, useRef, useState } from "react";

import {
    CAlert,
    CButton,
    CCard,
    CCardBody,
    CCardHeader,
    CCol,
    CForm,
    CFormInput,
    CFormLabel,
    CRow,
    CSpinner
} from "@coreui/react";

import {
    createEmployee,
    uploadEmployeePhoto
} from "../services/employeeService";

import "./AddEmployee.css";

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

    const fileInputRef = useRef(null);

    // Cleanup Photo Preview URL
    useEffect(() => {
        if (!photoPreview) return;

        return () => {
            URL.revokeObjectURL(photoPreview);
        };
    }, [photoPreview]);

    // Input Change
    const handleChange = (e) => {

        const { name, value } = e.target;

        setEmployee(prev => ({
            ...prev,
            [name]: value
        }));
    };

    // Photo Change
    const handlePhotoChange = (e) => {

        const file = e.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png"
        ];

        if (!allowedTypes.includes(file.type)) {

            setMessage("Only JPG and PNG images are allowed!");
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

    // Reset Form
    const handleReset = () => {

        setEmployee({ ...initialState });

        setProfilePhoto(null);
        setPhotoPreview("");

        setMessage("");

        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    // Submit Form
    const handleSubmit = async (e) => {

        e.preventDefault();

        setMessage("");
        setLoading(true);

        try {

            const employeeData = {
                ...employee,

                salary: employee.salary
                    ? Number(employee.salary)
                    : null,

                joiningDate: employee.joiningDate || null
            };

            // Create Employee
            const response = await createEmployee(employeeData);

            const employeeId = response.data.id;

            // Upload Profile Photo
            if (profilePhoto) {

                await uploadEmployeePhoto(
                    employeeId,
                    profilePhoto
                );
            }

            // Reset Form
            handleReset();

            // Success Message
            setMessage(
                "Employee added successfully! ID: " + employeeId
            );

            setMessageType("success");

        } catch (error) {

            console.error("Employee Error:", error);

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

        <div className="add-employee-page container-fluid px-0">

            {/* Page Header */}

            <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">

                <div>
                    <div className="d-flex align-items-center gap-2 mb-2">
                        <span className="text-primary">
                            <i className="bi bi-house-door"></i>
                        </span>

                        <span className="text-body-secondary small">
                            Dashboard / Employees / Add Employee
                        </span>
                    </div>

                    <h3 className="fw-bold mb-1">
                        Add New Employee
                    </h3>

                    <p className="text-body-secondary mb-0">
                        Create a new employee profile and manage employee information.
                    </p>
                </div>

                <div className="employee-header-icon">
                    <i className="bi bi-person-plus"></i>
                </div>

            </div>


            {/* Employee Form Card */}

            <CCard className="border-0 shadow-sm employee-form-card">

                {/* Card Header */}

                <CCardHeader className="bg-body border-bottom p-3 p-md-4">

                    <div className="d-flex align-items-center gap-3">

                        <div className="employee-section-icon">
                            <i className="bi bi-person-vcard"></i>
                        </div>

                        <div>
                            <h5 className="fw-bold mb-1">
                                Employee Information
                            </h5>

                            <small className="text-body-secondary">
                                Fill in the employee details below
                            </small>
                        </div>

                    </div>

                </CCardHeader>


                <CCardBody className="p-3 p-md-4">

                    <CForm onSubmit={handleSubmit}>

                        {/* Profile Photo Section */}

                        <div className="photo-upload-section mb-4">

                            <div className="employee-photo-preview">

                                {photoPreview ? (

                                    <img
                                        src={photoPreview}
                                        alt="Employee Profile"
                                    />

                                ) : (

                                    <i className="bi bi-person"></i>

                                )}

                            </div>

                            <div className="photo-upload-content">

                                <h6 className="fw-bold mb-1">
                                    Profile Photo
                                </h6>

                                <p className="text-body-secondary small mb-2">
                                    Upload employee profile picture.
                                    JPG or PNG, maximum 5 MB.
                                </p>

                                <div className="d-flex flex-wrap gap-2">

                                    <CButton
                                        color="primary"
                                        variant="outline"
                                        size="sm"
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={loading}
                                    >
                                        <i className="bi bi-upload me-2"></i>
                                        Choose Photo
                                    </CButton>

                                    {photoPreview && (

                                        <CButton
                                            color="danger"
                                            variant="ghost"
                                            size="sm"
                                            type="button"
                                            onClick={() => {
                                                setProfilePhoto(null);
                                                setPhotoPreview("");

                                                if (fileInputRef.current) {
                                                    fileInputRef.current.value = "";
                                                }
                                            }}
                                            disabled={loading}
                                        >
                                            <i className="bi bi-trash me-1"></i>
                                            Remove
                                        </CButton>

                                    )}

                                </div>

                                <CFormInput
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/jpeg,image/png"
                                    className="d-none"
                                    onChange={handlePhotoChange}
                                    disabled={loading}
                                />

                            </div>

                        </div>


                        <hr className="my-4" />


                        {/* Personal Information */}

                        <div className="form-section mb-4">

                            <div className="form-section-heading mb-3">

                                <div className="form-section-icon">
                                    <i className="bi bi-person-lines-fill"></i>
                                </div>

                                <div>
                                    <h6 className="fw-bold mb-0">
                                        Personal Information
                                    </h6>

                                    <small className="text-body-secondary">
                                        Basic employee details
                                    </small>
                                </div>

                            </div>


                            <CRow className="g-3">

                                {/* Employee Name */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Employee Name
                                        <span className="text-danger ms-1">*</span>
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-person"></i>

                                        <CFormInput
                                            type="text"
                                            name="name"
                                            placeholder="Enter employee name"
                                            value={employee.name}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>


                                {/* Designation */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Designation
                                        <span className="text-danger ms-1">*</span>
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-briefcase"></i>

                                        <CFormInput
                                            type="text"
                                            name="designation"
                                            placeholder="Enter designation"
                                            value={employee.designation}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>

                            </CRow>

                        </div>


                        <hr className="my-4" />


                        {/* Contact Information */}

                        <div className="form-section mb-4">

                            <div className="form-section-heading mb-3">

                                <div className="form-section-icon">
                                    <i className="bi bi-envelope-paper"></i>
                                </div>

                                <div>
                                    <h6 className="fw-bold mb-0">
                                        Contact Information
                                    </h6>

                                    <small className="text-body-secondary">
                                        Employee contact details
                                    </small>
                                </div>

                            </div>


                            <CRow className="g-3">

                                {/* Email */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Email Address
                                        <span className="text-danger ms-1">*</span>
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-envelope"></i>

                                        <CFormInput
                                            type="email"
                                            name="email"
                                            placeholder="Enter email address"
                                            value={employee.email}
                                            onChange={handleChange}
                                            required
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>


                                {/* Phone */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Phone Number
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-telephone"></i>

                                        <CFormInput
                                            type="tel"
                                            name="phone"
                                            placeholder="Enter phone number"
                                            value={employee.phone}
                                            onChange={handleChange}
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>


                                {/* Department */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Department
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-diagram-3"></i>

                                        <CFormInput
                                            type="text"
                                            name="department"
                                            placeholder="Enter department"
                                            value={employee.department}
                                            onChange={handleChange}
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>

                            </CRow>

                        </div>


                        <hr className="my-4" />


                        {/* Employment Information */}

                        <div className="form-section mb-4">

                            <div className="form-section-heading mb-3">

                                <div className="form-section-icon">
                                    <i className="bi bi-building-check"></i>
                                </div>

                                <div>
                                    <h6 className="fw-bold mb-0">
                                        Employment Information
                                    </h6>

                                    <small className="text-body-secondary">
                                        Salary and joining details
                                    </small>
                                </div>

                            </div>


                            <CRow className="g-3">

                                {/* Salary */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Salary
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-currency-rupee"></i>

                                        <CFormInput
                                            type="number"
                                            name="salary"
                                            placeholder="Enter salary"
                                            min="0"
                                            step="0.01"
                                            value={employee.salary}
                                            onChange={handleChange}
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>


                                {/* Joining Date */}

                                <CCol md={6}>

                                    <CFormLabel>
                                        Joining Date
                                    </CFormLabel>

                                    <div className="input-icon-wrapper">
                                        <i className="bi bi-calendar-event"></i>

                                        <CFormInput
                                            type="date"
                                            name="joiningDate"
                                            value={employee.joiningDate}
                                            onChange={handleChange}
                                            disabled={loading}
                                        />
                                    </div>

                                </CCol>

                            </CRow>

                        </div>

                        {/* Form Actions */}

                        <hr className="my-4" />

                        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">

                            <div className="text-body-secondary small">
                                <i className="bi bi-info-circle me-1"></i>
                                Fields marked with * are required.
                            </div>

                            <div className="d-flex gap-2">

                                {/* Reset Button */}

                                <CButton
                                    color="secondary"
                                    variant="outline"
                                    type="button"
                                    onClick={handleReset}
                                    disabled={loading}
                                >
                                    <i className="bi bi-arrow-counterclockwise me-2"></i>
                                    Reset
                                </CButton>


                                {/* Submit Button */}

                                <CButton
                                    color="primary"
                                    type="submit"
                                    disabled={loading}
                                >

                                    {loading ? (
                                        <>
                                            <CSpinner
                                                size="sm"
                                                className="me-2"
                                            />
                                            Saving...
                                        </>
                                    ) : (
                                        <>
                                            <i className="bi bi-person-plus me-2"></i>
                                            Add Employee
                                        </>
                                    )}

                                </CButton>

                            </div>

                        </div>

                    </CForm>


                    {/* Success / Error Message */}

                    {message && (

                        <CAlert
                            color={messageType}
                            dismissible
                            className="mt-4 mb-0"
                            onClose={() => setMessage("")}
                        >

                            <div className="d-flex align-items-center gap-2">

                                <i className={`bi ${
                                    messageType === "success"
                                        ? "bi-check-circle-fill"
                                        : "bi-exclamation-triangle-fill"
                                }`}></i>

                                <span>{message}</span>

                            </div>

                        </CAlert>

                    )}

                </CCardBody>

            </CCard>

        </div>

    );

}

export default AddEmployee;
