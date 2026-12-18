
import React from "react";
import { useNavigate } from "react-router-dom";

import {
    CRow,
    CCol,
    CCard,
    CCardBody,
    CCardHeader,
    CProgress,
    CTable,
    CTableHead,
    CTableBody,
    CTableRow,
    CTableHeaderCell,
    CTableDataCell,
    CBadge,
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

    // Statistics
    const statistics = [
        {
            title: "Total Employees",
            value: "150",
            change: "+12% This Month",
            icon: cilPeople,
            gradient: "linear-gradient(135deg,#667eea,#764ba2)",
        },
        {
            title: "Present Today",
            value: "120",
            change: "80% Attendance",
            icon: cilUser,
            gradient: "linear-gradient(135deg,#11998e,#38ef7d)",
        },
        {
            title: "Absent Today",
            value: "20",
            change: "13.3% Absent",
            icon: cilCalendar,
            gradient: "linear-gradient(135deg,#ee0979,#ff6a00)",
        },
        {
            title: "Pending Leaves",
            value: "10",
            change: "Needs Attention",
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

    // Recent Employees
    const employees = [
        {
            id: "EMP001",
            name: "Rahul Sharma",
            email: "rahul@gmail.com",
            department: "IT",
            designation: "Developer",
            status: "Active",
        },
        {
            id: "EMP002",
            name: "Amit Kumar",
            email: "amit@gmail.com",
            department: "HR",
            designation: "HR Manager",
            status: "Active",
        },
        {
            id: "EMP003",
            name: "Priya Singh",
            email: "priya@gmail.com",
            department: "Finance",
            designation: "Accountant",
            status: "Active",
        },
        {
            id: "EMP004",
            name: "Neha Verma",
            email: "neha@gmail.com",
            department: "Marketing",
            designation: "Executive",
            status: "Inactive",
        },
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
                                            {item.value}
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
                                <CIcon icon={cilBuilding} className="me-2 text-primary" />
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


                {/* ATTENDANCE */}

                <CCol lg={6}>

                    <CCard className="border-0 shadow-sm h-100">

                        <CCardHeader className="bg-transparent border-0 py-3">

                            <h5 className="fw-bold mb-0">
                                <CIcon icon={cilChart} className="me-2 text-success" />
                                Today's Attendance
                            </h5>

                        </CCardHeader>

                        <CCardBody>

                            <div className="text-center mb-4">

                                <h1 className="fw-bold text-success"
                                    style={{ fontSize: "48px" }}>
                                    80%
                                </h1>

                                <p className="text-body-secondary">
                                    Overall Attendance Rate
                                </p>

                            </div>

                            <div className="mb-3">

                                <div className="d-flex justify-content-between mb-2">
                                    <span>Present</span>
                                    <strong>120</strong>
                                </div>

                                <CProgress color="success" value={80} />

                            </div>

                            <div className="mb-3">

                                <div className="d-flex justify-content-between mb-2">
                                    <span>Absent</span>
                                    <strong>20</strong>
                                </div>

                                <CProgress color="danger" value={13.33} />

                            </div>

                            <div>

                                <div className="d-flex justify-content-between mb-2">
                                    <span>On Leave</span>
                                    <strong>10</strong>
                                </div>

                                <CProgress color="warning" value={6.67} />

                            </div>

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

            <CCard className="border-0 shadow-sm mb-4">

                <CCardHeader className="bg-transparent border-0 py-3">

                    <div className="d-flex justify-content-between align-items-center">

                        <h5 className="fw-bold mb-0">
                            Recent Employees
                        </h5>

                        <CButton
                            color="primary"
                            variant="ghost"
                            size="sm"
                            onClick={() => navigate("/employee-list")}
                        >
                            View All
                            <CIcon icon={cilArrowRight} className="ms-2" />
                        </CButton>

                    </div>

                </CCardHeader>

                <CCardBody className="p-0">

                    <CTable hover responsive align="middle" className="mb-0">

                        <CTableHead color="light">

                            <CTableRow>
                                <CTableHeaderCell>Employee ID</CTableHeaderCell>
                                <CTableHeaderCell>Employee Name</CTableHeaderCell>
                                <CTableHeaderCell>Department</CTableHeaderCell>
                                <CTableHeaderCell>Designation</CTableHeaderCell>
                                <CTableHeaderCell>Status</CTableHeaderCell>
                            </CTableRow>

                        </CTableHead>

                        <CTableBody>

                            {employees.map((employee) => (

                                <CTableRow key={employee.id}>

                                    <CTableDataCell>
                                        <strong>{employee.id}</strong>
                                    </CTableDataCell>

                                    <CTableDataCell>
                                        <div className="fw-semibold">
                                            {employee.name}
                                        </div>

                                        <small className="text-body-secondary">
                                            {employee.email}
                                        </small>
                                    </CTableDataCell>

                                    <CTableDataCell>
                                        {employee.department}
                                    </CTableDataCell>

                                    <CTableDataCell>
                                        {employee.designation}
                                    </CTableDataCell>

                                    <CTableDataCell>

                                        <CBadge
                                            color={
                                                employee.status === "Active"
                                                    ? "success"
                                                    : "danger"
                                            }
                                            shape="rounded-pill"
                                        >
                                            {employee.status}
                                        </CBadge>

                                    </CTableDataCell>

                                </CTableRow>

                            ))}

                        </CTableBody>

                    </CTable>

                </CCardBody>

            </CCard>

        </div>
    );
};

export default Dashboard;
