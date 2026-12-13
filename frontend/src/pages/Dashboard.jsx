
import React from 'react';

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
} from '@coreui/react';

import CIcon from '@coreui/icons-react';

import {
    cilPeople,
    cilUser,
    cilCalendar,
    cilWallet,
    cilBuilding,
} from '@coreui/icons';

const Dashboard = () => {

    // Demo Statistics
    const statistics = [
        {
            title: 'Total Employees',
            value: '150',
            icon: cilPeople,
            color: 'primary',
            change: '+12%',
        },
        {
            title: 'Present Today',
            value: '120',
            icon: cilUser,
            color: 'success',
            change: '80%',
        },
        {
            title: 'Absent Today',
            value: '20',
            icon: cilCalendar,
            color: 'danger',
            change: '13.3%',
        },
        {
            title: 'Pending Leaves',
            value: '10',
            icon: cilWallet,
            color: 'warning',
            change: 'Pending',
        },
    ];

    // Department Statistics
    const departments = [
        { name: 'IT Department', employees: 45, percent: 30 },
        { name: 'HR Department', employees: 25, percent: 17 },
        { name: 'Finance', employees: 30, percent: 20 },
        { name: 'Marketing', employees: 50, percent: 33 },
    ];

    // Recent Employees
    const employees = [
        {
            id: 'EMP001',
            name: 'Rahul Sharma',
            department: 'IT',
            designation: 'Developer',
            status: 'Active',
        },
        {
            id: 'EMP002',
            name: 'Amit Kumar',
            department: 'HR',
            designation: 'HR Manager',
            status: 'Active',
        },
        {
            id: 'EMP003',
            name: 'Priya Singh',
            department: 'Finance',
            designation: 'Accountant',
            status: 'Active',
        },
        {
            id: 'EMP004',
            name: 'Neha Verma',
            department: 'Marketing',
            designation: 'Executive',
            status: 'Inactive',
        },
    ];

    return (
        <div>

            {/* Page Header */}
            <div className="mb-4">
                <h3 className="fw-semibold">EMS Dashboard</h3>
                <p className="text-body-secondary">
                    Welcome to Employee Management System
                </p>
            </div>

            {/* Statistics Cards */}
            <CRow className="mb-4">

                {statistics.map((item, index) => (

                    <CCol sm={6} xl={3} key={index} className="mb-3">

                        <CCard className="border-0 shadow-sm h-100">

                            <CCardBody>

                                <div className="d-flex justify-content-between align-items-center">

                                    <div>
                                        <div className="text-body-secondary mb-2">
                                            {item.title}
                                        </div>

                                        <h3 className="fw-bold mb-1">
                                            {item.value}
                                        </h3>

                                        <small className="text-body-secondary">
                                            {item.change}
                                        </small>
                                    </div>

                                    <div
                                        className={`bg-${item.color} bg-opacity-10 rounded p-3`}
                                    >
                                        <CIcon
                                            icon={item.icon}
                                            size="xxl"
                                            className={`text-${item.color}`}
                                        />
                                    </div>

                                </div>

                            </CCardBody>

                        </CCard>

                    </CCol>

                ))}

            </CRow>

            {/* Department and Attendance */}
            <CRow className="mb-4">

                <CCol md={6} className="mb-3">

                    <CCard className="h-100 border-0 shadow-sm">

                        <CCardHeader className="bg-transparent">
                            <strong>Department Overview</strong>
                        </CCardHeader>

                        <CCardBody>

                            {departments.map((item, index) => (

                                <div className="mb-4" key={index}>

                                    <div className="d-flex justify-content-between mb-2">

                                        <span>{item.name}</span>

                                        <strong>
                                            {item.employees} Employees
                                        </strong>

                                    </div>

                                    <CProgress
                                        thin
                                        color="primary"
                                        value={item.percent}
                                    />

                                </div>

                            ))}

                        </CCardBody>

                    </CCard>

                </CCol>

                <CCol md={6} className="mb-3">

                    <CCard className="h-100 border-0 shadow-sm">

                        <CCardHeader className="bg-transparent">
                            <strong>Today's Attendance</strong>
                        </CCardHeader>

                        <CCardBody>

                            <div className="text-center mb-4">

                                <h1 className="text-success fw-bold">
                                    80%
                                </h1>

                                <p className="text-body-secondary">
                                    Employee Attendance Rate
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

            {/* Recent Employees Table */}
            <CRow>

                <CCol xs={12}>

                    <CCard className="border-0 shadow-sm mb-4">

                        <CCardHeader className="bg-transparent d-flex justify-content-between align-items-center">

                            <strong>Recent Employees</strong>

                            <span className="text-primary small">
                                Employee Records
                            </span>

                        </CCardHeader>

                        <CCardBody>

                            <CTable hover responsive align="middle">

                                <CTableHead>
                                    <CTableRow>
                                        <CTableHeaderCell>
                                            Employee ID
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Employee Name
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Department
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Designation
                                        </CTableHeaderCell>

                                        <CTableHeaderCell>
                                            Status
                                        </CTableHeaderCell>
                                    </CTableRow>
                                </CTableHead>

                                <CTableBody>

                                    {employees.map((employee) => (

                                        <CTableRow key={employee.id}>

                                            <CTableDataCell>
                                                {employee.id}
                                            </CTableDataCell>

                                            <CTableDataCell className="fw-semibold">
                                                {employee.name}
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
                                                        employee.status === 'Active'
                                                            ? 'success'
                                                            : 'danger'
                                                    }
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

                </CCol>

            </CRow>

        </div>
    );
};

export default Dashboard;
