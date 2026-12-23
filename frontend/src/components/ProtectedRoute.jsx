
import React, { useEffect, useState } from "react";

import {
    Navigate,
    Outlet
} from "react-router-dom";

import { getCurrentUser } from "../services/authService";

function ProtectedRoute() {

    const [authenticated, setAuthenticated] = useState(null);

    useEffect(() => {

        let mounted = true;

        const checkAuthentication = async () => {

            try {

                const response = await getCurrentUser();

                console.log("Current User:", response);

                if (mounted) {
                    setAuthenticated(true);
                }

            } catch (error) {

                console.error(
                    "Authentication Error:",
                    error.response?.data || error.message
                );

                if (mounted) {
                    setAuthenticated(false);
                }
            }
        };

        checkAuthentication();

        return () => {
            mounted = false;
        };

    }, []);

    if (authenticated === null) {

        return (
            <div className="d-flex justify-content-center align-items-center min-vh-100">
                <h4>Checking authentication...</h4>
            </div>
        );
    }

    return authenticated
        ? <Outlet />
        : <Navigate to="/login" replace />;
}

export default ProtectedRoute;
