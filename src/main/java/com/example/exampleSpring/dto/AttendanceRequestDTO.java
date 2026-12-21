package com.example.exampleSpring.dto;

import com.example.exampleSpring.entity.AttendanceStatus;
import java.time.LocalDate;

public class AttendanceRequestDTO {

    private Integer employeeId;

    private LocalDate attendanceDate;

    private AttendanceStatus status;

    public Integer getEmployeeId() {
        return employeeId;
    }

    public void setEmployeeId(Integer employeeId) {
        this.employeeId = employeeId;
    }

    public LocalDate getAttendanceDate() {
        return attendanceDate;
    }

    public void setAttendanceDate(LocalDate attendanceDate) {
        this.attendanceDate = attendanceDate;
    }

    public AttendanceStatus getStatus() {
        return status;
    }

    public void setStatus(AttendanceStatus status) {
        this.status = status;
    }
}