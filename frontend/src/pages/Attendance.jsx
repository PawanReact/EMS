import React, { useEffect, useState } from "react";

import {
    CRow,
    CCol,
    CCard,
    CCardBody,
    CCardHeader,
    CButton,
    CFormInput,
    CFormSelect,
    CBadge,
    CTable,
    CTableHead,
    CTableBody,
    CTableRow,
    CTableHeaderCell,
    CTableDataCell,
    CModal,
    CModalHeader,
    CModalTitle,
    CModalBody,
    CModalFooter,
    CProgress,
    CSpinner
} from "@coreui/react";

import CIcon from "@coreui/icons-react";

import {
    cilPeople,
    cilUser,
    cilCalendar,
    cilClock,
    cilPlus,
    cilCheckCircle,
    cilReload,
    cilChart
} from "@coreui/icons";

import {
    getTodayAttendance,
    getTodayAttendanceList,
    markAttendance
} from "../services/attendanceService.js";

import {
    getAllEmployees
} from "../services/employeeService.js";


const Attendance = () => {

    const getLocalDate = () => {
        const date = new Date();

        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const today = getLocalDate();

    // Employee States
    const [employees, setEmployees] = useState([]);

    // Attendance Summary
    const [summary, setSummary] = useState({
        totalEmployees: 0,
        presentToday: 0,
        absentToday: 0,
        onLeaveToday: 0,
        notMarkedToday: 0,
        attendancePercentage: 0
    });

    // Loading States
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Error and Message
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Search and Filters
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [departmentFilter, setDepartmentFilter] = useState("ALL");

    // Modal State
    const [visible, setVisible] = useState(false);

    // Attendance Form
    const [form, setForm] = useState({
        employeeId: "",
        attendanceDate: today,
        status: "PRESENT"
    });


    // Fetch Dashboard Data

    const fetchData = async () => {

        try {

            setLoading(true);
            setError("");

            const [
                employeeResponse,
                attendanceResponse,
                attendanceListResponse
            ] = await Promise.all([
                getAllEmployees(),
                getTodayAttendance(),
                getTodayAttendanceList()
            ]);

            console.log("Employees:", employeeResponse.data);
            console.log("Summary:", attendanceResponse.data);
            console.log("Attendance List:", attendanceListResponse.data);

            const employeeList = employeeResponse.data;
            const attendanceList = attendanceListResponse.data;

            const updatedEmployees = employeeList.map(employee => {

                const attendance = attendanceList.find(
                    item => Number(item.employeeId) === Number(employee.id)
                );

                return {
                    ...employee,
                    attendanceStatus: attendance
                        ? attendance.status
                        : "NOT_MARKED"
                };

            });

            console.log("Updated Employees:", updatedEmployees);

            setEmployees(updatedEmployees);
            setSummary(attendanceResponse.data);

        } catch (err) {

            console.log("ERROR:", err);
            console.log("MESSAGE:", err.message);
            console.log("STATUS:", err.response?.status);
            console.log("DATA:", err.response?.data);

            setError("Unable to load attendance data.");

        } finally {

            setLoading(false);

        }
    };



    // Initial API Call
    useEffect(() => {

        fetchData();

    }, []);


    // Mark Attendance
    const handleSubmit = async () => {

        if (
            !form.employeeId ||
            !form.attendanceDate ||
            !form.status
        ) {

            setMessage("Please fill all required fields.");

            return;

        }

        try {

            setSaving(true);
            setMessage("");

            const response = await markAttendance({
                employeeId: Number(form.employeeId),
                attendanceDate: form.attendanceDate,
                status: form.status
            });
            console.log("Attendance Update Response:", response.data);
            setVisible(false);

            setForm({

                employeeId: "",
                attendanceDate: today,
                status: "PRESENT"

            });

            setMessage("Attendance saved successfully.");

            await fetchData();

        } catch (err) {

            console.error(err);

            setMessage(
                err.response?.data?.message ||
                "Unable to save attendance."
            );

        } finally {

            setSaving(false);

        }

    };


    // Department List
    const departments = [
        ...new Set(
            employees
                .map(employee => employee.department)
                .filter(Boolean)
        )
    ];


    // Attendance Percentage
    const getPercentage = (value) => {

        const total = summary.totalEmployees || 0;

        if (total <= 0) return 0;

        return Math.min(
            100,
            Math.max(0, (value / total) * 100)
        );

    };


    // Status Badge
    const getStatusBadge = (status) => {

        const colors = {

            PRESENT: "success",
            ABSENT: "danger",
            ON_LEAVE: "warning",
            NOT_MARKED: "secondary"

        };

        return (

            <CBadge
                color={colors[status] || "secondary"}
                className="px-3 py-2"
            >

                {status?.replace("_", " ") || "NOT MARKED"}

            </CBadge>

        );

    };

    return (

        <div className="container-fluid px-3 py-3">

            {/* PAGE HEADER */}

            <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

                <div>

                    <h3 className="fw-bold mb-1">
                        Attendance Management
                    </h3>

                    <p className="text-body-secondary mb-0">
                        Monitor and manage employee attendance
                    </p>

                </div>

                <div className="d-flex gap-2 mt-3 mt-md-0">

                    <CButton
                        color="light"
                        onClick={fetchData}
                        disabled={loading}
                    >

                        <CIcon icon={cilReload} className="me-2" />

                        Refresh

                    </CButton>

                    <CButton
                        color="primary"
                        onClick={() => setVisible(true)}
                    >

                        <CIcon icon={cilPlus} className="me-2" />

                        Mark Attendance

                    </CButton>

                </div>

            </div>


            {/* SUCCESS / ERROR MESSAGE */}

            {message && (

                <div className="alert alert-info">
                    {message}
                </div>

            )}

            {error && (

                <div className="alert alert-danger">
                    {error}
                </div>

            )}


            {/* SUMMARY CARDS */}

            <CRow className="g-3 mb-4">

                {[
                    {
                        title: "Total Employees",
                        value: summary.totalEmployees,
                        icon: cilPeople,
                        color: "primary"
                    },
                    {
                        title: "Present Today",
                        value: summary.presentToday,
                        icon: cilCheckCircle,
                        color: "success"
                    },
                    {
                        title: "Absent Today",
                        value: summary.absentToday,
                        icon: cilUser,
                        color: "danger"
                    },
                    {
                        title: "On Leave",
                        value: summary.onLeaveToday,
                        icon: cilCalendar,
                        color: "warning"
                    },
                    {
                        title: "Not Marked",
                        value: summary.notMarkedToday,
                        icon: cilClock,
                        color: "secondary"
                    }

                ].map((item, index) => (

                    <CCol
                        xs={12}
                        sm={6}
                        lg={4}
                        xl
                        key={index}
                    >

                        <CCard className="border-0 shadow-sm h-100">

                            <CCardBody>

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <p className="text-body-secondary mb-2">
                                            {item.title}
                                        </p>

                                        <h3 className="fw-bold mb-0">

                                            {loading ? "..." : item.value ?? 0}

                                        </h3>

                                    </div>

                                    <div
                                        className={`bg-${item.color} bg-opacity-10 rounded-3 p-3`}
                                    >

                                        <CIcon
                                            icon={item.icon}
                                            size="xl"
                                            className={`text-${item.color}`}
                                        />

                                    </div>

                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                ))}

            </CRow>


            {/* ATTENDANCE OVERVIEW */}

            <CRow className="mb-4">

                <CCol xs={12}>

                    <CCard className="border-0 shadow-sm">

                        <CCardBody className="p-4">

                            <div className="d-flex justify-content-between align-items-center mb-3">

                                <div>

                                    <h5 className="fw-bold mb-1">

                                        <CIcon
                                            icon={cilChart}
                                            className="me-2 text-success"
                                        />

                                        Attendance Overview

                                    </h5>

                                    <p className="text-body-secondary mb-0">
                                        Today's workforce attendance
                                    </p>

                                </div>

                                <h3 className="fw-bold text-success">

                                    {loading
                                        ? "..."
                                        : `${summary.attendancePercentage ?? 0}%`
                                    }

                                </h3>

                            </div>

                            <CProgress
                                height={12}
                                color="success"
                                value={Math.min(
                                    100,
                                    Math.max(
                                        0,
                                        summary.attendancePercentage || 0
                                    )
                                )}
                            />

                            <CRow className="mt-4 g-3">

                                {[
                                    {
                                        title: "Present",
                                        value: summary.presentToday,
                                        color: "success"
                                    },
                                    {
                                        title: "Absent",
                                        value: summary.absentToday,
                                        color: "danger"
                                    },
                                    {
                                        title: "On Leave",
                                        value: summary.onLeaveToday,
                                        color: "warning"
                                    },
                                    {
                                        title: "Not Marked",
                                        value: summary.notMarkedToday,
                                        color: "secondary"
                                    }

                                ].map((item, index) => (

                                    <CCol xs={6} md={3} key={index}>

                                        <div className="d-flex align-items-center gap-2">

                                            <span
                                                className={`bg-${item.color} rounded-circle`}
                                                style={{
                                                    width: "10px",
                                                    height: "10px"
                                                }}
                                            />

                                            <span className="text-body-secondary">
                                                {item.title}
                                            </span>

                                            <strong className="ms-auto">
                                                {loading ? "..." : item.value ?? 0}
                                            </strong>

                                        </div>

                                    </CCol>

                                ))}

                            </CRow>

                        </CCardBody>

                    </CCard>

                </CCol>

            </CRow>

            {/* EMPLOYEE ATTENDANCE TABLE */}

            <CCard className="border-0 shadow-sm">

                <CCardHeader className="bg-transparent border-0 p-3">

                    <div className="d-flex justify-content-between align-items-center">

                        <h5 className="fw-bold mb-0">
                            Employee Attendance
                        </h5>

                        <span className="text-body-secondary">
                            {employees.length} Employees
                        </span>

                    </div>

                </CCardHeader>

                <CCardBody>

                    {/* SEARCH AND FILTERS */}

                    <CRow className="g-3 mb-4">

                        <CCol md={5}>

                            <CFormInput
                                placeholder="Search employee name or email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />

                        </CCol>

                        <CCol md={3}>

                            <CFormSelect
                                value={departmentFilter}
                                onChange={(e) => setDepartmentFilter(e.target.value)}
                            >

                                <option value="ALL">
                                    All Departments
                                </option>

                                {departments.map(department => (

                                    <option
                                        key={department}
                                        value={department}
                                    >
                                        {department}
                                    </option>

                                ))}

                            </CFormSelect>

                        </CCol>

                        <CCol md={4}>

                            <CFormSelect
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >

                                <option value="ALL">All Status</option>
                                <option value="PRESENT">Present</option>
                                <option value="ABSENT">Absent</option>
                                <option value="ON_LEAVE">On Leave</option>
                                <option value="NOT_MARKED">Not Marked</option>

                            </CFormSelect>

                        </CCol>

                    </CRow>


                    {/* TABLE */}

                    {loading ? (

                        <div className="text-center py-5">

                            <CSpinner color="primary" />

                            <p className="mt-2">
                                Loading employees...
                            </p>

                        </div>

                    ) : (

                        <div className="table-responsive">

                            <CTable hover align="middle">

                                <CTableHead color="light">

                                    <CTableRow>

                                        <CTableHeaderCell>
                                            Employee
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Department
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Email
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Attendance
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Action
                                        </CTableHeaderCell>

                                    </CTableRow>

                                </CTableHead>

                                <CTableBody>

                                    {employees

                                        .filter(employee => {

                                            const matchesSearch =
                                                employee.name?.toLowerCase().includes(search.toLowerCase()) ||
                                                employee.email?.toLowerCase().includes(search.toLowerCase());

                                            const matchesDepartment =
                                                departmentFilter === "ALL" ||
                                                employee.department === departmentFilter;

                                            const status =
                                                employee.attendanceStatus || "NOT_MARKED";

                                            const matchesStatus =
                                                statusFilter === "ALL" ||
                                                status === statusFilter;

                                            return (
                                                matchesSearch &&
                                                matchesDepartment &&
                                                matchesStatus
                                            );

                                        })

                                        .map(employee => (

                                            <CTableRow key={employee.id}>

                                                <CTableDataCell>

                                                    <div className="fw-semibold">
                                                        {employee.name}
                                                    </div>

                                                    <small className="text-body-secondary">
                                                        ID: {employee.id}
                                                    </small>

                                                </CTableDataCell>

                                                <CTableDataCell>
                                                    {employee.department || "-"}
                                                </CTableDataCell>

                                                <CTableDataCell>
                                                    {employee.email}
                                                </CTableDataCell>

                                                <CTableDataCell>

                                                    {getStatusBadge(
                                                        employee.attendanceStatus || "NOT_MARKED"
                                                    )}

                                                </CTableDataCell>

                                                <CTableDataCell>

                                                    <CButton
                                                        color="primary"
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => {

                                                            setForm({

                                                                employeeId: String(employee.id),
                                                                attendanceDate: today,
                                                                status: employee.attendanceStatus || "PRESENT"

                                                            });

                                                            setVisible(true);

                                                        }}
                                                    >

                                                        Mark / Update

                                                    </CButton>

                                                </CTableDataCell>

                                            </CTableRow>

                                        ))}

                                    {employees.length === 0 && (

                                        <CTableRow>

                                            <CTableDataCell
                                                colSpan={5}
                                                className="text-center py-4"
                                            >
                                                No employees available.
                                            </CTableDataCell>

                                        </CTableRow>

                                    )}

                                </CTableBody>

                            </CTable>

                        </div>

                    )}

                </CCardBody>

            </CCard>


            {/* MARK ATTENDANCE MODAL */}

            <CModal
                visible={visible}
                onClose={() => setVisible(false)}
                alignment="center"
            >

                <CModalHeader>

                    <CModalTitle>
                        Mark Employee Attendance
                    </CModalTitle>

                </CModalHeader>

                <CModalBody>

                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Select Employee
                        </label>

                        <CFormSelect
                            value={form.employeeId}
                            onChange={(e) => setForm({
                                ...form,
                                employeeId: e.target.value
                            })}
                        >

                            <option value="">
                                Select Employee
                            </option>

                            {employees.map(employee => (

                                <option
                                    key={employee.id}
                                    value={employee.id}
                                >
                                    {employee.name}
                                </option>

                            ))}

                        </CFormSelect>

                    </div>


                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Attendance Date
                        </label>

                        <CFormInput
                            type="date"
                            value={form.attendanceDate}
                            max={today}
                            onChange={(e) => setForm({
                                ...form,
                                attendanceDate: e.target.value
                            })}
                        />

                    </div>


                    <div className="mb-3">

                        <label className="form-label fw-semibold">
                            Attendance Status
                        </label>

                        <CFormSelect
                            value={form.status}
                            onChange={(e) => setForm({
                                ...form,
                                status: e.target.value
                            })}
                        >

                            <option value="PRESENT">
                                Present
                            </option>

                            <option value="ABSENT">
                                Absent
                            </option>

                            <option value="ON_LEAVE">
                                On Leave
                            </option>

                        </CFormSelect>

                    </div>

                </CModalBody>


                <CModalFooter>

                    <CButton
                        color="secondary"
                        variant="outline"
                        onClick={() => setVisible(false)}
                        disabled={saving}
                    >
                        Cancel
                    </CButton>

                    <CButton
                        color="primary"
                        onClick={handleSubmit}
                        disabled={saving}
                    >

                        {saving ? "Saving..." : "Save Attendance"}

                    </CButton>

                </CModalFooter>

            </CModal>

        </div>

    );

};

export default Attendance;
