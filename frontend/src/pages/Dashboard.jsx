
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllEmployees } from "../services/employeeService.js";
import { getTodayAttendance } from "../services/attendanceService.js";

import EmployeeList from "./EmployeeList.jsx";

import {
    CRow,
    CCol,
    CCard,
    CCardBody,
    CCardHeader,
    CProgress,
    CButton,
} from "@coreui/react";

import CIcon from "@coreui/icons-react";

import {
    cilPeople,
    cilUser,
    cilCalendar,
    cilWallet,
    cilBuilding,
    cilPlus,
    cilArrowRight,
    cilClock,
    cilChart,
} from "@coreui/icons";

const Dashboard = () => {

    const navigate = useNavigate();

    // Employee States
    const [totalEmployees, setTotalEmployees] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Attendance States
    const [attendance, setAttendance] = useState({
        totalEmployees: 0,
        presentToday: 0,
        absentToday: 0,
        onLeaveToday: 0,
        notMarkedToday: 0,
        attendancePercentage: 0,
    });

    const [attendanceLoading, setAttendanceLoading] = useState(true);
    const [attendanceError, setAttendanceError] = useState("");

    // Fetch Employee Data
    useEffect(() => {

        const fetchTotalEmployees = async () => {

            try {

                const response = await getAllEmployees();

                if (Array.isArray(response.data)) {

                    setTotalEmployees(response.data.length);

                } else {

                    setError("Invalid employee data received.");

                }

            } catch (e) {

                console.error("Dashboard Employee API Error:", e);

                setError(
                    e.response?.data?.message ||
                    "Unable to fetch employee count."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchTotalEmployees();

    }, []);

    // Fetch Attendance Data
    useEffect(() => {

        const fetchAttendance = async () => {

            try {

                const response = await getTodayAttendance();

                setAttendance(response.data);

            } catch (e) {

                console.error("Dashboard Attendance API Error:", e);

                setAttendanceError(
                    e.response?.data?.message ||
                    "Unable to fetch attendance data."
                );

            } finally {

                setAttendanceLoading(false);

            }

        };

        fetchAttendance();

    }, []);

    // Statistics Cards
    const statistics = [

        {
            title: "Total Employees",
            value: totalEmployees,
            change: "Organization Overview",
            icon: cilPeople,
            gradient: "linear-gradient(135deg,#667eea,#764ba2)",
        },

        {
            title: "Present Today",
            value: attendance.presentToday,
            change: `${attendance.attendancePercentage}% Attendance`,
            icon: cilUser,
            gradient: "linear-gradient(135deg,#11998e,#38ef7d)",
        },

        {
            title: "Absent Today",
            value: attendance.absentToday,
            change: "Not Present",
            icon: cilCalendar,
            gradient: "linear-gradient(135deg,#ee0979,#ff6a00)",
        },

        {
            title: "On Leave Today",
            value: attendance.onLeaveToday,
            change: "Approved Leaves",
            icon: cilWallet,
            gradient: "linear-gradient(135deg,#f7971e,#ffd200)",
        },

    ];

    // Department Data
    const departments = [

        { name: "IT Department", employees: 45, percent: 30, color: "primary" },
        { name: "HR Department", employees: 25, percent: 17, color: "success" },
        { name: "Finance", employees: 30, percent: 20, color: "warning" },
        { name: "Marketing", employees: 50, percent: 33, color: "info" },

    ];

    // Quick Actions
    const quickActions = [

        {
            title: "Add Employee",
            icon: cilPlus,
            color: "primary",
            path: "/employee/add-employee",
        },

        {
            title: "Employee List",
            icon: cilPeople,
            color: "success",
            path: "/employee-list",
        },

        {
            title: "Departments",
            icon: cilBuilding,
            color: "info",
            path: "/department",
        },

        {
            title: "Attendance",
            icon: cilClock,
            color: "warning",
            path: "/attendance",
        },

    ];

    // Attendance Percentage Calculation
    const getPercentage = (value) => {

        const total = attendance.totalEmployees || totalEmployees;

        if (total <= 0) return 0;

        return Math.min(
            100,
            Math.max(0, (value / total) * 100)
        );
    };

    return (

        <div className="container-fluid px-3">

            {/* HEADER */}

            <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">

                <div>

                    <h2 className="fw-bold mb-1">
                        EMS Dashboard
                    </h2>

                    <p className="text-body-secondary mb-0">
                        Welcome back, Admin! Here's your organization overview.
                    </p>

                </div>

                <CButton
                    color="primary"
                    className="mt-3 mt-md-0"
                    onClick={() => navigate("/employee/add-employee")}
                >

                    <CIcon icon={cilPlus} className="me-2" />

                    Add Employee

                </CButton>

            </div>

            {/* EMPLOYEE ERROR */}

            {error && (

                <div className="alert alert-danger">
                    {error}
                </div>

            )}

            {/* ATTENDANCE ERROR */}

            {attendanceError && (

                <div className="alert alert-warning">
                    {attendanceError}
                </div>

            )}

            {/* STATISTICS CARDS */}

            <CRow className="g-3 mb-4">

                {statistics.map((item, index) => (

                    <CCol sm={6} xl={3} key={index}>

                        <CCard
                            className="border-0 shadow-sm h-100 text-white"
                            style={{
                                background: item.gradient,
                                borderRadius: "15px",
                            }}
                        >

                            <CCardBody>

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>

                                        <p className="mb-2 opacity-75">
                                            {item.title}
                                        </p>

                                        <h2 className="fw-bold mb-2">

                                            {index === 0
                                                ? (loading ? "..." : item.value)
                                                : (attendanceLoading ? "..." : item.value)
                                            }

                                        </h2>

                                        <small className="opacity-75">
                                            {item.change}
                                        </small>

                                    </div>

                                    <div
                                        className="rounded-circle d-flex justify-content-center align-items-center"
                                        style={{
                                            width: "55px",
                                            height: "55px",
                                            background: "rgba(255,255,255,0.2)",
                                        }}
                                    >

                                        <CIcon icon={item.icon} size="xxl" />

                                    </div>

                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                ))}

            </CRow>

            {/* DEPARTMENT AND ATTENDANCE */}

            <CRow className="g-3 mb-4">

                {/* DEPARTMENT OVERVIEW */}

                <CCol lg={6}>

                    <CCard className="border-0 shadow-sm h-100">

                        <CCardHeader className="bg-transparent border-0 py-3">

                            <h5 className="fw-bold mb-0">

                                <CIcon
                                    icon={cilBuilding}
                                    className="me-2 text-primary"
                                />

                                Department Overview

                            </h5>

                        </CCardHeader>

                        <CCardBody>

                            {departments.map((item, index) => (

                                <div className="mb-4" key={index}>

                                    <div className="d-flex justify-content-between mb-2">

                                        <span className="fw-semibold">
                                            {item.name}
                                        </span>

                                        <span className="text-body-secondary">
                                            {item.employees} Employees
                                        </span>

                                    </div>

                                    <CProgress
                                        thin
                                        color={item.color}
                                        value={item.percent}
                                    />

                                </div>

                            ))}

                        </CCardBody>

                    </CCard>

                </CCol>

                {/* ATTENDANCE OVERVIEW */}

                <CCol lg={6}>

                    <CCard className="border-0 shadow-sm h-100">

                        <CCardHeader className="bg-transparent border-0 py-3">

                            <div className="d-flex justify-content-between align-items-center">

                                <h5 className="fw-bold mb-0">

                                    <CIcon
                                        icon={cilChart}
                                        className="me-2 text-success"
                                    />

                                    Today's Attendance

                                </h5>

                                <CButton
                                    color="light"
                                    size="sm"
                                    onClick={async () => {
                                        try {
                                            const response = await getTodayAttendance();
                                            setAttendance(response.data);
                                            setAttendanceError("");
                                        } catch (e) {
                                            setAttendanceError(
                                                "Unable to refresh attendance."
                                            );
                                        }
                                    }}
                                >
                                    <CIcon icon={cilClock} className="me-1" />
                                    Refresh
                                </CButton>

                            </div>

                        </CCardHeader>

                        <CCardBody>

                            {attendanceLoading ? (

                                <div className="text-center py-5">
                                    Loading attendance...
                                </div>

                            ) : attendanceError ? (

                                <div className="text-center py-5 text-danger">
                                    Attendance data unavailable.
                                </div>

                            ) : (

                                <>

                                    {/* ATTENDANCE PERCENTAGE */}

                                    <div className="text-center mb-4">

                                        <h1
                                            className="fw-bold text-success"
                                            style={{ fontSize: "48px" }}
                                        >
                                            {attendance.attendancePercentage}%
                                        </h1>

                                        <p className="text-body-secondary">
                                            Overall Attendance Rate
                                        </p>

                                    </div>

                                    {/* PRESENT */}

                                    <div className="mb-3">

                                        <div className="d-flex justify-content-between mb-2">
                                            <span>Present</span>
                                            <strong>{attendance.presentToday}</strong>
                                        </div>

                                        <CProgress
                                            color="success"
                                            value={getPercentage(attendance.presentToday)}
                                        />

                                    </div>

                                    {/* ABSENT */}

                                    <div className="mb-3">

                                        <div className="d-flex justify-content-between mb-2">
                                            <span>Absent</span>
                                            <strong>{attendance.absentToday}</strong>
                                        </div>

                                        <CProgress
                                            color="danger"
                                            value={getPercentage(attendance.absentToday)}
                                        />

                                    </div>

                                    {/* ON LEAVE */}

                                    <div className="mb-3">

                                        <div className="d-flex justify-content-between mb-2">
                                            <span>On Leave</span>
                                            <strong>{attendance.onLeaveToday}</strong>
                                        </div>

                                        <CProgress
                                            color="warning"
                                            value={getPercentage(attendance.onLeaveToday)}
                                        />

                                    </div>

                                    {/* NOT MARKED */}

                                    <div className="mb-3">

                                        <div className="d-flex justify-content-between mb-2">
                                            <span>Not Marked</span>
                                            <strong>{attendance.notMarkedToday ?? 0}</strong>
                                        </div>

                                        <CProgress
                                            color="secondary"
                                            value={getPercentage(attendance.notMarkedToday ?? 0)}
                                        />

                                    </div>

                                </>

                            )}

                        </CCardBody>

                    </CCard>

                </CCol>


            </CRow>

            {/* QUICK ACTIONS */}

            <h5 className="fw-bold mb-3">
                Quick Actions
            </h5>

            <CRow className="g-3 mb-4">

                {quickActions.map((action, index) => (

                    <CCol sm={6} xl={3} key={index}>

                        <CCard
                            className="border-0 shadow-sm h-100"
                            style={{
                                cursor: "pointer",
                                borderRadius: "12px",
                            }}
                            onClick={() => navigate(action.path)}
                        >

                            <CCardBody>

                                <div className="d-flex align-items-center">

                                    <div className={`bg-${action.color} bg-opacity-10 p-3 rounded me-3`}>

                                        <CIcon
                                            icon={action.icon}
                                            size="xl"
                                            className={`text-${action.color}`}
                                        />

                                    </div>

                                    <h6 className="fw-bold mb-0">
                                        {action.title}
                                    </h6>

                                </div>

                                <div className="text-end mt-3">

                                    <CIcon
                                        icon={cilArrowRight}
                                        className={`text-${action.color}`}
                                    />

                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                ))}

            </CRow>

            {/* RECENT EMPLOYEES */}

            <EmployeeList dashboard={true} />

        </div>

    );

};

export default Dashboard;
