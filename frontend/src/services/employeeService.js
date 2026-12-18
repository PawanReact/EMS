// services/employeeService.js

import api from "../api/axiosConfig.js";

// Add Employee
export const createEmployee = (employee) => {
    return api.post("/employees", employee);
};

// Upload Employee Profile Photo
export const uploadEmployeePhoto = (id, photo) => {

    const formData = new FormData();
    formData.append("photo", photo);

    return api.post(
        `/employees/${id}/photo`,
        formData
    );
};

// Get All Employees
export const getAllEmployees = () => {
    return api.get("/employees");
};

// Search Employees
export const searchEmployees = (keyword) => {
    return api.get("/employees/search", {
        params: {
            keyword: keyword
        }
    });
};

// Get Employee By ID
export const getEmployeeById = (id) => {
    return api.get(`/employees/${id}`);
};

// Update Employee
export const updateEmployee = (id, employee) => {
    return api.put(`/employees/${id}`, employee);
};

// Delete Employee
export const deleteEmployee = (id) => {
    return api.delete(`/employees/${id}`);
};