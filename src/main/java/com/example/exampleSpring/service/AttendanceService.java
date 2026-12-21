package com.example.exampleSpring.service;

import com.example.exampleSpring.dto.AttendanceSummaryDTO;
import com.example.exampleSpring.dto.AttendanceRequestDTO;
import com.example.exampleSpring.entity.Attendance;

public interface AttendanceService {

    AttendanceSummaryDTO getTodayAttendance();

    Attendance markAttendance(AttendanceRequestDTO request);

}