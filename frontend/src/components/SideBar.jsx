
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

    // Employee Submenu State
    const [employeeOpen, setEmployeeOpen] = useState(
        location.pathname.startsWith("/employee")
    );

    // Automatically open employee submenu
    // when employee route is active
    useEffect(() => {

        if (location.pathname.startsWith("/employee")) {
            setEmployeeOpen(true);
        }

    }, [location.pathname]);

    // Sidebar Menu Items
    const menuItems = [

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

                <NavLink
                    to="/"
                    className="ems-brand-link"
                >

                    <div className="ems-logo">

                        <CIcon
                            icon={cilHome}
                            size="xl"
                        />

                    </div>

                    <div className="ems-brand-text">

                        <h5 className="mb-0 fw-bold">
                            EMS
                        </h5>

                        <small>
                            Management System
                        </small>

                    </div>

                </NavLink>

            </CSidebarBrand>


            {/* SIDEBAR NAVIGATION */}

            <CSidebarNav className="ems-nav">

                <CNavTitle className="ems-section-title">
                    MAIN MENU
                </CNavTitle>


                {/* DASHBOARD */}

                <CNavItem>

                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) =>
                            `ems-nav-link ${isActive ? "active" : ""}`
                        }
                    >

                        <CIcon
                            icon={cilSpeedometer}
                            className="ems-icon"
                        />

                        <span>
                            Dashboard
                        </span>

                    </NavLink>

                </CNavItem>


                {/* EMPLOYEE MANAGEMENT */}

                <CNavItem>

                    <div
                        role="button"
                        tabIndex={0}
                        className={`ems-nav-link employee-parent ${
                            location.pathname.startsWith("/employee")
                                ? "active"
                                : ""
                        }`}
                        onClick={() => setEmployeeOpen(!employeeOpen)}
                        onKeyDown={(e) => {

                            if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault();
                                setEmployeeOpen(!employeeOpen);
                            }

                        }}
                    >

                        <CIcon
                            icon={cilPeople}
                            className="ems-icon"
                        />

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

                        {/* EMPLOYEE LIST */}

                        <CNavItem>

                            <NavLink
                                to="/employee-list"
                                end
                                className={({ isActive }) =>
                                    `ems-sub-link ${isActive ? "active" : ""}`
                                }
                            >

                                <CIcon icon={cilList} />

                                <span>
                                    Employee List
                                </span>

                            </NavLink>

                        </CNavItem>


                        {/* ADD EMPLOYEE */}

                        <CNavItem>

                            <NavLink
                                to="/employee/add-employee"
                                end
                                className={({ isActive }) =>
                                    `ems-sub-link ${isActive ? "active" : ""}`
                                }
                            >

                                <CIcon icon={cilUserPlus} />

                                <span>
                                    Add Employee
                                </span>

                            </NavLink>

                        </CNavItem>

                    </div>

                )}


                {/* ORGANIZATION MENU */}

                <CNavTitle className="ems-section-title mt-3">
                    ORGANIZATION
                </CNavTitle>


                {menuItems.map((item) => (

                    <CNavItem key={item.path}>

                        <NavLink
                            to={item.path}
                            end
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

                            <span>
                                {item.title}
                            </span>

                        </NavLink>

                    </CNavItem>

                ))}


                {/* PREFERENCES */}

                <CNavTitle className="ems-section-title mt-3">
                    PREFERENCES
                </CNavTitle>


                {/* SETTINGS */}

                <CNavItem>

                    <NavLink
                        to="/settings"
                        end
                        className={({ isActive }) =>
                            `ems-nav-link ${
                                isActive ? "active" : ""
                            }`
                        }
                    >

                        <CIcon
                            icon={cilSettings}
                            className="ems-icon"
                        />

                        <span>
                            Settings
                        </span>

                    </NavLink>

                </CNavItem>

            </CSidebarNav>


            {/* ADMIN PROFILE */}

            <div className="ems-sidebar-footer">

                <div className="ems-admin-profile">

                    <div className="admin-avatar">

                        <CIcon
                            icon={cilUser}
                            size="lg"
                        />

                    </div>

                    <div className="flex-grow-1">

                        <h6 className="mb-0 fw-semibold">
                            Admin User
                        </h6>

                        <small>
                            Administrator
                        </small>

                    </div>

                    <span className="online-dot"></span>

                </div>

            </div>

        </CSidebar>

    );

}

export default Sidebar;
