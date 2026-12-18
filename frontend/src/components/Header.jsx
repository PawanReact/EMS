
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import CIcon from "@coreui/icons-react";

import {
    cilSearch,
    cilBell,
    cilUser,
    cilAccountLogout,
    cilChevronBottom,
} from "@coreui/icons";

import "./Header.css";

function Header() {

    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [profileOpen, setProfileOpen] = useState(false);

    // Logout Function
    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/login", { replace: true });
    };

    // Search Function
    const handleSearch = (e) => {

        e.preventDefault();

        const keyword = search.trim();

        if (!keyword) {
            navigate("/employee-list");
            return;
        }

        navigate(
            `/employee-list?search=${encodeURIComponent(keyword)}`
        );
    };

    return (

        <header className="ems-header">

            {/* LEFT SEARCH */}

            <div className="header-search">

                <form onSubmit={handleSearch}>

                    <CIcon
                        icon={cilSearch}
                        className="search-icon"
                    />

                    <input
                        type="text"
                        placeholder="Search by name, email or ID..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <button type="submit">
                        Search
                    </button>

                </form>

            </div>

            {/* RIGHT HEADER ACTIONS */}

            <div className="header-actions">

                {/* NOTIFICATION */}

                <button
                    className="header-icon-btn"
                    title="Notifications"
                    type="button"
                >
                    <CIcon icon={cilBell} />
                    <span className="notification-dot"></span>
                </button>

                {/* PROFILE */}

                <div className="profile-container">

                    <button
                        className="profile-button"
                        onClick={() => setProfileOpen(!profileOpen)}
                        type="button"
                    >

                        <div className="profile-avatar">
                            <CIcon icon={cilUser} />
                        </div>

                        <div className="profile-info">
                            <h6>Admin User</h6>
                            <small>Administrator</small>
                        </div>

                        <CIcon
                            icon={cilChevronBottom}
                            className="profile-arrow"
                        />

                    </button>

                    {/* PROFILE DROPDOWN */}

                    {profileOpen && (

                        <div className="profile-dropdown">

                            <div className="dropdown-user-info">
                                <strong>Admin User</strong>
                                <small>admin@example.com</small>
                            </div>

                            <hr />

                            <button
                                type="button"
                                className="dropdown-item"
                                onClick={() => setProfileOpen(false)}
                            >
                                <CIcon icon={cilUser} />
                                My Profile
                            </button>

                            <button
                                type="button"
                                className="dropdown-item logout-item"
                                onClick={handleLogout}
                            >
                                <CIcon icon={cilAccountLogout} />
                                Logout
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </header>
    );
}

export default Header;
