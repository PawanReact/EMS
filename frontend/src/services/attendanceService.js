
import api from "../api/axiosConfig.js";

// Get Today's Attendance Summary
export const getTodayAttendance = () => {
    return api.get("/attendance/today");
};

// Mark Employee Attendance
export const markAttendance = (attendance) => {
    return api.post("/attendance/mark", attendance);
};
