import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import {
    getCurrentUser,
    logoutUser
} from "../services/authService.js";

import CIcon from "@coreui/icons-react";

import {
    cilSearch,
    cilBell,
    cilUser,
    cilAccountLogout,
    cilChevronBottom,
    cilX
} from "@coreui/icons";

import "./Header.css";

function Header() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [user, setUser] = useState(null);

    const [profileOpen, setProfileOpen] = useState(false);
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    const profileRef = useRef(null);

    // Fetch Current User
    useEffect(() => {

        let isMounted = true;

        const fetchUser = async () => {

            try {

                const userData = await getCurrentUser();

                if (isMounted) {
                    setUser(userData);
                }

            } catch (error) {

                if (!isMounted) return;

                if (error.response?.status === 401) {

                    navigate("/login", { replace: true });

                } else {

                    console.error(
                        "Failed to fetch current user:",
                        error
                    );

                }
            }
        };

        fetchUser();

        return () => {
            isMounted = false;
        };

    }, [navigate]);

    // Close Dropdown on Outside Click and Escape
    useEffect(() => {

        const handleOutsideClick = (event) => {

            if (
                profileRef.current &&
                !profileRef.current.contains(event.target)
            ) {
                setProfileOpen(false);
            }
        };

        const handleEscape = (event) => {

            if (event.key === "Escape") {
                setProfileOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleOutsideClick
        );

        document.addEventListener(
            "keydown",
            handleEscape
        );

        return () => {

            document.removeEventListener(
                "mousedown",
                handleOutsideClick
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );

        };

    }, []);

    // Employee Search
    const handleSearch = (e) => {

        e.preventDefault();

        const keyword = search.trim();

        navigate(
            keyword
                ? `/employee-list?search=${encodeURIComponent(keyword)}`
                : "/employee-list"
        );

        setProfileOpen(false);
    };

    // Clear Search
    const handleClearSearch = () => {

        setSearch("");

        navigate("/employee-list");
    };

    // Logout
    const handleLogout = async () => {

        if (isLoggingOut) return;

        try {

            setIsLoggingOut(true);

            await logoutUser();

            setUser(null);
            setProfileOpen(false);

            navigate("/login", { replace: true });

        } catch (error) {

            console.error("Logout Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to logout. Please try again."
            );

        } finally {

            setIsLoggingOut(false);

        }
    };

    // Profile Navigation
    const handleProfile = () => {

        setProfileOpen(false);

        navigate("/profile");
    };

    // Format User Role
    const formatRole = (role) => {

        if (!role) return "User";

        return role
            .replace("ROLE_", "")
            .replaceAll("_", " ")
            .toLowerCase()
            .replace(/\b\w/g, char => char.toUpperCase());
    };

    return (

        <header className="ems-header">

            {/* SEARCH SECTION */}

            <div className="header-search">

                <form onSubmit={handleSearch}>

                    <CIcon
                        icon={cilSearch}
                        className="search-icon"
                    />

                    <input
                        type="search"
                        placeholder="Search by name, email or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        aria-label="Search employees"
                    />

                    {search && (

                        <button
                            type="button"
                            className="clear-search-btn"
                            onClick={handleClearSearch}
                            aria-label="Clear search"
                        >
                            <CIcon icon={cilX} />
                        </button>

                    )}

                    <button type="submit">
                        Search
                    </button>

                </form>

            </div>

            {/* HEADER ACTIONS */}

            <div className="header-actions">

                {/* NOTIFICATIONS */}

                <button
                    className="header-icon-btn"
                    type="button"
                    title="Notifications"
                    aria-label="Notifications"
                >
                    <CIcon icon={cilBell} />

                    <span className="notification-dot"></span>
                </button>

                {/* PROFILE */}

                <div
                    className="profile-container"
                    ref={profileRef}
                >

                    <button
                        className="profile-button"
                        type="button"
                        onClick={() =>
                            setProfileOpen(prev => !prev)
                        }
                        aria-expanded={profileOpen}
                        aria-haspopup="true"
                    >

                        <div className="profile-avatar">
                            <CIcon icon={cilUser} />
                        </div>

                        <div className="profile-info">

                            <h6>
                                {user?.name || "Loading..."}
                            </h6>

                            <small>
                                {formatRole(user?.role)}
                            </small>

                        </div>

                        <CIcon
                            icon={cilChevronBottom}
                            className={`profile-arrow ${
                                profileOpen ? "rotate" : ""
                            }`}
                        />

                    </button>

                    {/* PROFILE DROPDOWN */}

                    {profileOpen && (

                        <div className="profile-dropdown">

                            <div className="dropdown-user-info">

                                <div className="dropdown-avatar">
                                    <CIcon icon={cilUser} />
                                </div>

                                <div>

                                    <strong>
                                        {user?.name || "User"}
                                    </strong>

                                    <small>
                                        {user?.email || ""}
                                    </small>

                                </div>

                            </div>

                            <hr />

                            {/* MY PROFILE */}

                            <button
                                type="button"
                                className="dropdown-item"
                                onClick={handleProfile}
                            >

                                <CIcon icon={cilUser} />

                                <span>My Profile</span>

                            </button>

                            {/* LOGOUT */}

                            <button
                                type="button"
                                className="dropdown-item logout-item"
                                onClick={handleLogout}
                                disabled={isLoggingOut}
                            >

                                <CIcon icon={cilAccountLogout} />

                                <span>
                                    {isLoggingOut
                                        ? "Logging out..."
                                        : "Logout"}
                                </span>

                            </button>

                        </div>

                    )}

                </div>

            </div>

        </header>

    );

}

export default Header;
