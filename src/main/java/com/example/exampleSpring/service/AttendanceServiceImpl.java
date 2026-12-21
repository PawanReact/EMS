package com.example.exampleSpring.service;

import com.example.exampleSpring.dto.AttendanceSummaryDTO;
import com.example.exampleSpring.dto.AttendanceRequestDTO;

import com.example.exampleSpring.entity.Attendance;
import com.example.exampleSpring.entity.AttendanceStatus;
import com.example.exampleSpring.entity.Employee;

import com.example.exampleSpring.repository.AttendanceRepository;
import com.example.exampleSpring.repository.EmployeeRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
public class AttendanceServiceImpl implements AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    public AttendanceServiceImpl(
            AttendanceRepository attendanceRepository,
            EmployeeRepository employeeRepository) {

        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    // Get Today's Attendance Summary
    @Override
    public AttendanceSummaryDTO getTodayAttendance() {

        LocalDate today = LocalDate.now();

        long totalEmployees = employeeRepository.count();

        long presentToday =
                attendanceRepository.countByAttendanceDateAndStatus(
                        today,
                        AttendanceStatus.PRESENT
                );

        long onLeaveToday =
                attendanceRepository.countByAttendanceDateAndStatus(
                        today,
                        AttendanceStatus.ON_LEAVE
                );

        long absentToday = Math.max(
                0,
                totalEmployees - presentToday - onLeaveToday
        );

        double attendancePercentage = 0;

        if (totalEmployees > 0) {
            attendancePercentage =
                    (presentToday * 100.0) / totalEmployees;
        }

        attendancePercentage =
                Math.round(attendancePercentage * 100.0) / 100.0;

        return new AttendanceSummaryDTO(
                totalEmployees,
                presentToday,
                absentToday,
                onLeaveToday,
                attendancePercentage
        );
    }

    // Mark Employee Attendance
    @Override
    public Attendance markAttendance(AttendanceRequestDTO request) {

        if (request.getEmployeeId() == null ||
                request.getAttendanceDate() == null ||
                request.getStatus() == null) {

            throw new IllegalArgumentException(
                    "Employee ID, Date and Status are required"
            );
        }

        Employee employee = employeeRepository.findById(
                request.getEmployeeId()
        ).orElseThrow(() ->
                new RuntimeException("Employee not found")
        );

        LocalDate date = request.getAttendanceDate();

        Attendance attendance = attendanceRepository
                .findByEmployeeIdAndAttendanceDate(
                        employee.getId(),
                        date
                )
                .orElse(new Attendance());

        attendance.setEmployee(employee);
        attendance.setAttendanceDate(date);
        attendance.setStatus(request.getStatus());

        return attendanceRepository.save(attendance);
    }
}