
import api from "../api/axiosConfig";

// Get Current Logged-in User
export const getCurrentUser = async () => {

    const response = await api.get("/api/auth/me");

    return response.data;
};

// Get CSRF Token
export const getCsrfToken = async () => {

    const response = await api.get("/api/csrf");

    return response.data;
};

// Logout User
export const logoutUser = async () => {

    try {

        // Get fresh CSRF token
        const csrfResponse = await getCsrfToken();

        // Logout request
        const response = await api.post(
            "/api/auth/logout",
            {},
            {
                headers: {
                    "X-CSRF-TOKEN": csrfResponse.token
                }
            }
        );

        return response.data;

    } catch (error) {

        console.error("Logout Failed:", error);

        throw error;
    }
};
