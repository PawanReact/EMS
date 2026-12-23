package com.example.exampleSpring.service;

import com.example.exampleSpring.dto.AttendanceSummaryDTO;
import com.example.exampleSpring.dto.AttendanceRequestDTO;
import com.example.exampleSpring.dto.AttendanceResponseDTO;
import com.example.exampleSpring.entity.Attendance;

import java.util.List;

public interface AttendanceService {

    AttendanceSummaryDTO getTodayAttendance();

    Attendance markAttendance(AttendanceRequestDTO request);

    List<AttendanceResponseDTO> getEmployeeAttendance(
            Integer employeeId
    );

    List<AttendanceResponseDTO> getMonthlyAttendance(
            Integer employeeId,
            int year,
            int month
    );

    List<AttendanceResponseDTO> getTodayAttendanceList();
}