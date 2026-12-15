
import React, { useState } from 'react';

import {
    CSidebar,
    CSidebarBrand,
    CSidebarNav,
    CNavItem,
    CNavTitle,
} from '@coreui/react';

import { NavLink, useLocation } from 'react-router-dom';

import CIcon from '@coreui/icons-react';

import {
    cilSpeedometer,
    cilPeople,
    cilBuilding,
    cilCalendar,
    cilTask,
    cilMoney,
    cilChart,
    cilSettings,
    cilUserPlus,
    cilList,
    cilChevronBottom,
    cilChevronRight
} from '@coreui/icons';

function Sidebar() {

    const location = useLocation();

    const [employeeOpen, setEmployeeOpen] = useState(
        location.pathname.startsWith('/employee')
    );

    const menuItems = [
        {
            title: 'Dashboard',
            path: '/dashboard',
            icon: cilSpeedometer,
        },
        {
            title: 'Department',
            path: '/department',
            icon: cilBuilding,
        },
        {
            title: 'Attendance',
            path: '/attendance',
            icon: cilCalendar,
        },
        {
            title: 'Leave Management',
            path: '/leave',
            icon: cilTask,
        },
        {
            title: 'Payroll',
            path: '/payroll',
            icon: cilMoney,
        },
        {
            title: 'Reports',
            path: '/reports',
            icon: cilChart,
        },
        {
            title: 'Settings',
            path: '/settings',
            icon: cilSettings,
        },
    ];

    return (

        <CSidebar
            className="border-end"
            colorScheme="light"
            position="fixed"
            visible
        >

            <CSidebarBrand className="d-flex align-items-center px-3">
                <strong>EMS Admin</strong>
            </CSidebarBrand>

            <CSidebarNav>

                <CNavTitle>MENU</CNavTitle>

                {/* Employee Management Parent Menu */}

                <CNavItem>

                    <div
                        className={`nav-link d-flex align-items-center ${
                            location.pathname.startsWith('/employee')
                                ? 'active'
                                : ''
                        }`}
                        style={{ cursor: 'pointer' }}
                        onClick={() => setEmployeeOpen(!employeeOpen)}
                    >

                        <CIcon
                            icon={cilPeople}
                            customClassName="nav-icon"
                        />

                        <span className="flex-grow-1">
                            Employee Management
                        </span>

                        <CIcon
                            icon={employeeOpen ? cilChevronBottom : cilChevronRight}
                        />

                    </div>

                </CNavItem>

                {/* Employee Submenu */}

                {employeeOpen && (

                    <div className="ps-4">

                        <CNavItem>
                            <NavLink
                                to="/employee-list"
                                end
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <CIcon icon={cilList} customClassName="nav-icon" />
                                Employee List
                            </NavLink>
                        </CNavItem>

                        <CNavItem>
                            <NavLink
                                to="/employee/add-employee"
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? 'active' : ''}`
                                }
                            >
                                <CIcon icon={cilUserPlus} customClassName="nav-icon" />
                                Add Employee
                            </NavLink>
                        </CNavItem>

                    </div>

                )}

                {/* Other Menu Items */}

                {menuItems.map((item) => (

                    <CNavItem key={item.path}>

                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `nav-link ${isActive ? 'active' : ''}`
                            }
                        >

                            <CIcon
                                icon={item.icon}
                                customClassName="nav-icon"
                            />

                            {item.title}

                        </NavLink>

                    </CNavItem>

                ))}

            </CSidebarNav>

        </CSidebar>

    );
}

export default Sidebar;
