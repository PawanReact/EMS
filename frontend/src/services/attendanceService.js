
import api from "../api/axiosConfig.js";

// Get Today's Attendance Summary
export const getTodayAttendance = () => {
    return api.get("/api/attendance/today");
};

// Get Today's Attendance List
export const getTodayAttendanceList = () => {
    return api.get("/api/attendance/today/list");
};

// Mark Employee Attendance
export const markAttendance = (attendance) => {
    return api.post("/api/attendance/mark", attendance);
};

// Get Employee Attendance History
export const getEmployeeAttendance = (employeeId) => {
    return api.get(`/api/attendance/employee/${employeeId}`);
};

// Get Monthly Attendance
export const getMonthlyAttendance = (employeeId, year, month) => {
    return api.get(`/api/attendance/monthly/${employeeId}`, {
        params: {
            year,
            month
        }
    });
};
