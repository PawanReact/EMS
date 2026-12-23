import api from "./axiosConfig";

// Get CSRF Token
export const getCsrfToken = async () => {

    const response = await api.get("/api/csrf");

    return response.data;
};

// Register New User
export const registerUser = async (userData) => {

    // First get CSRF Token
    const csrfResponse = await getCsrfToken();

    // Call Spring Boot Registration API
    const response = await api.post(
        "/api/auth/register",
        userData,
        {
            headers: {
                "X-CSRF-TOKEN": csrfResponse.token
            }
        }
    );

    return response.data;
};