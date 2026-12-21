package com.example.exampleSpring.dto;

import com.example.exampleSpring.entity.AttendanceStatus;
import java.time.LocalDate;

public class AttendanceResponseDTO {

    private Integer attendanceId;
    private Integer employeeId;
    private String employeeName;
    private String department;
    private LocalDate attendanceDate;
    private AttendanceStatus status;

    public AttendanceResponseDTO(
            Integer attendanceId,
            Integer employeeId,
            String employeeName,
            String department,
            LocalDate attendanceDate,
            AttendanceStatus status) {

        this.attendanceId = attendanceId;
        this.employeeId = employeeId;
        this.employeeName = employeeName;
        this.department = department;
        this.attendanceDate = attendanceDate;
        this.status = status;
    }

    public Integer getAttendanceId() {
        return attendanceId;
    }

    public Integer getEmployeeId() {
        return employeeId;
    }

    public String getEmployeeName() {
        return employeeName;
    }

    public String getDepartment() {
        return department;
    }

    public LocalDate getAttendanceDate() {
        return attendanceDate;
    }

    public AttendanceStatus getStatus() {
        return status;
    }
}