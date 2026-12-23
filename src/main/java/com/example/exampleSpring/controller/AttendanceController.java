package com.example.exampleSpring.controller;

import com.example.exampleSpring.service.AttendanceService;
import com.example.exampleSpring.dto.AttendanceSummaryDTO;
import com.example.exampleSpring.dto.AttendanceRequestDTO;
import com.example.exampleSpring.entity.Attendance;
import java.util.List;
import com.example.exampleSpring.dto.AttendanceResponseDTO;

import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(
            AttendanceService attendanceService) {

        this.attendanceService = attendanceService;
    }

    // Get Today's Attendance Summary
    @GetMapping("/today")
    public AttendanceSummaryDTO getTodayAttendance() {

        return attendanceService.getTodayAttendance();
    }

    // Mark Employee Attendance
    @PostMapping("/mark")
    public Attendance markAttendance(
            @RequestBody AttendanceRequestDTO request) {

        return attendanceService.markAttendance(request);
    }

    // Employee Attendance History
    @GetMapping("/employee/{employeeId}")
    public List<AttendanceResponseDTO> getEmployeeAttendance(
            @PathVariable Integer employeeId) {

        return attendanceService.getEmployeeAttendance(employeeId);
    }

    // Monthly Attendance
    @GetMapping("/monthly/{employeeId}")
    public List<AttendanceResponseDTO> getMonthlyAttendance(
            @PathVariable Integer employeeId,
            @RequestParam int year,
            @RequestParam int month) {

        return attendanceService.getMonthlyAttendance(
                employeeId, year, month
        );
    }

    @GetMapping("/today/list")
    public List<AttendanceResponseDTO> getTodayAttendanceList() {
        return attendanceService.getTodayAttendanceList();
    }

}