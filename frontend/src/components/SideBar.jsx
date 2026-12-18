
import React, { useState, useEffect } from "react";

import {
    CSidebar,
    CSidebarBrand,
    CSidebarNav,
    CNavItem,
    CNavTitle,
} from "@coreui/react";

import { NavLink, useLocation } from "react-router-dom";

import CIcon from "@coreui/icons-react";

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
    cilChevronRight,
    cilUser,
    cilHome,
} from "@coreui/icons";
import "./Sidebar.css";
function Sidebar() {

    const location = useLocation();

    const [employeeOpen, setEmployeeOpen] = useState(
        location.pathname.startsWith("/employee")
    );

    // Automatically open employee menu on employee routes
    useEffect(() => {
        if (location.pathname.startsWith("/employee")) {
            setEmployeeOpen(true);
        }
    }, [location.pathname]);

    const menuItems = [
        {
            title: "Dashboard",
            path: "/dashboard",
            icon: cilSpeedometer,
        },
        {
            title: "Department",
            path: "/department",
            icon: cilBuilding,
        },
        {
            title: "Attendance",
            path: "/attendance",
            icon: cilCalendar,
        },
        {
            title: "Leave Management",
            path: "/leave",
            icon: cilTask,
        },
        {
            title: "Payroll",
            path: "/payroll",
            icon: cilMoney,
        },
        {
            title: "Reports",
            path: "/reports",
            icon: cilChart,
        },
    ];

    return (

        <CSidebar
            className="ems-sidebar border-end"
            colorScheme="light"
            position="fixed"
            visible
        >

            {/* BRAND */}

            <CSidebarBrand className="ems-brand">

                <div className="ems-logo">
                    <CIcon icon={cilHome} size="xl" />
                </div>

                <div>
                    <h5 className="mb-0 fw-bold">
                        EMS
                    </h5>

                    <small>
                        Management System
                    </small>
                </div>

            </CSidebarBrand>


            {/* SIDEBAR NAVIGATION */}

            <CSidebarNav className="ems-nav">

                <CNavTitle className="ems-section-title">
                    MAIN MENU
                </CNavTitle>


                {/* DASHBOARD */}

                <CNavItem>
                    <NavLink
                        to="/dashboard"
                        end
                        className={({ isActive }) =>
                            `ems-nav-link ${isActive ? "active" : ""}`
                        }
                    >
                        <CIcon icon={cilSpeedometer} className="ems-icon" />
                        <span>Dashboard</span>
                    </NavLink>
                </CNavItem>


                {/* EMPLOYEE MANAGEMENT */}

                <CNavItem>

                    <div
                        className={`ems-nav-link employee-parent ${
                            location.pathname.startsWith("/employee")
                                ? "active"
                                : ""
                        }`}
                        onClick={() => setEmployeeOpen(!employeeOpen)}
                    >

                        <CIcon icon={cilPeople} className="ems-icon" />

                        <span className="flex-grow-1">
                            Employee Management
                        </span>

                        <CIcon
                            icon={
                                employeeOpen
                                    ? cilChevronBottom
                                    : cilChevronRight
                            }
                            className="arrow-icon"
                        />

                    </div>

                </CNavItem>


                {/* EMPLOYEE SUBMENU */}

                {employeeOpen && (

                    <div className="employee-submenu">

                        <CNavItem>

                            <NavLink
                                to="/employee-list"
                                end
                                className={({ isActive }) =>
                                    `ems-sub-link ${isActive ? "active" : ""}`
                                }
                            >

                                <CIcon icon={cilList} />
                                <span>Employee List</span>

                            </NavLink>

                        </CNavItem>


                        <CNavItem>

                            <NavLink
                                to="/employee/add-employee"
                                className={({ isActive }) =>
                                    `ems-sub-link ${isActive ? "active" : ""}`
                                }
                            >

                                <CIcon icon={cilUserPlus} />
                                <span>Add Employee</span>

                            </NavLink>

                        </CNavItem>

                    </div>

                )}


                {/* OTHER MENU ITEMS */}

                <CNavTitle className="ems-section-title mt-3">
                    ORGANIZATION
                </CNavTitle>


                {menuItems.slice(1).map((item) => (

                    <CNavItem key={item.path}>

                        <NavLink
                            to={item.path}
                            className={({ isActive }) =>
                                `ems-nav-link ${
                                    isActive ? "active" : ""
                                }`
                            }
                        >

                            <CIcon
                                icon={item.icon}
                                className="ems-icon"
                            />

                            <span>{item.title}</span>

                        </NavLink>

                    </CNavItem>

                ))}


                {/* SETTINGS */}

                <CNavTitle className="ems-section-title mt-3">
                    PREFERENCES
                </CNavTitle>

                <CNavItem>

                    <NavLink
                        to="/settings"
                        className={({ isActive }) =>
                            `ems-nav-link ${
                                isActive ? "active" : ""
                            }`
                        }
                    >

                        <CIcon icon={cilSettings} className="ems-icon" />

                        <span>Settings</span>

                    </NavLink>

                </CNavItem>

            </CSidebarNav>


            {/* ADMIN PROFILE */}

            <div className="ems-sidebar-footer">

                <div className="ems-admin-profile">

                    <div className="admin-avatar">
                        <CIcon icon={cilUser} size="lg" />
                    </div>

                    <div className="flex-grow-1">
                        <h6 className="mb-0 fw-semibold">
                            Admin User
                        </h6>

                        <small>Administrator</small>
                    </div>

                    <span className="online-dot"></span>

                </div>

            </div>

        </CSidebar>

    );
}

export default Sidebar;
