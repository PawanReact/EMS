
import React from 'react';

import {
    CSidebar,
    CSidebarBrand,
    CSidebarNav,
    CNavItem,
    CNavTitle,
} from '@coreui/react';

import { NavLink } from 'react-router-dom';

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
} from '@coreui/icons';

function Sidebar() {

    const menuItems = [
        {
            title: 'Dashboard',
            path: '/dashboard',
            icon: cilSpeedometer,
        },
        {
            title: 'Employee Management',
            path: '/employee',
            icon: cilPeople,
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
