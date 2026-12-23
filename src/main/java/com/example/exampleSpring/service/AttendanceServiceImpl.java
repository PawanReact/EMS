
package com.example.exampleSpring.service;

import com.example.exampleSpring.dto.AttendanceSummaryDTO;
import com.example.exampleSpring.dto.AttendanceRequestDTO;
import com.example.exampleSpring.dto.AttendanceResponseDTO;

import com.example.exampleSpring.entity.Attendance;
import com.example.exampleSpring.entity.AttendanceStatus;
import com.example.exampleSpring.entity.Employee;

import com.example.exampleSpring.repository.AttendanceRepository;
import com.example.exampleSpring.repository.EmployeeRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
@Transactional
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
    @Transactional(readOnly = true)
    public AttendanceSummaryDTO getTodayAttendance() {

        LocalDate today = LocalDate.now();

        // Total employees
        long totalEmployees = employeeRepository.count();

        // Present employees
        long presentToday =
                attendanceRepository.countByAttendanceDateAndStatus(
                        today,
                        AttendanceStatus.PRESENT
                );

        // Absent employees
        long absentToday =
                attendanceRepository.countByAttendanceDateAndStatus(
                        today,
                        AttendanceStatus.ABSENT
                );

        // Employees on leave
        long onLeaveToday =
                attendanceRepository.countByAttendanceDateAndStatus(
                        today,
                        AttendanceStatus.ON_LEAVE
                );

        // Total marked attendance
        long markedToday =
                attendanceRepository.countByAttendanceDate(today);

        // Not marked employees
        long notMarkedToday = Math.max(
                0,
                totalEmployees - markedToday
        );


        // DEBUG LOGS
        System.out.println("Total Employees: " + totalEmployees);
        System.out.println("Present Today: " + presentToday);
        System.out.println("Absent Today: " + absentToday);
        System.out.println("On Leave Today: " + onLeaveToday);
        System.out.println("Not Marked Today: " + notMarkedToday);


        // Attendance percentage
        double attendancePercentage = totalEmployees == 0
                ? 0.0
                : (presentToday * 100.0) / totalEmployees;

        attendancePercentage =
                Math.round(attendancePercentage * 100.0) / 100.0;

        return new AttendanceSummaryDTO(
                totalEmployees,
                presentToday,
                absentToday,
                onLeaveToday,
                notMarkedToday,
                attendancePercentage
        );
    }

    // Mark or Update Employee Attendance
    @Override
    public Attendance markAttendance(AttendanceRequestDTO request) {

        if (request == null ||
                request.getEmployeeId() == null ||
                request.getAttendanceDate() == null ||
                request.getStatus() == null) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Employee ID, Date and Status are required"
            );
        }

        Employee employee = employeeRepository.findById(
                request.getEmployeeId()
        ).orElseThrow(() ->
                new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "Employee not found"
                )
        );

        LocalDate date = request.getAttendanceDate();

        System.out.println("========== ATTENDANCE DEBUG ==========");
        System.out.println("Employee ID: " + request.getEmployeeId());

        System.out.println("Request Date: " + request.getAttendanceDate());

        System.out.println("Request Status: " + request.getStatus());

        Attendance attendance = attendanceRepository
                .findByEmployeeIdAndAttendanceDate(
                        employee.getId(), date
                )
                .orElse(new Attendance());

        System.out.println("Existing Attendance ID: " + attendance.getId());

        attendance.setEmployee(employee);
        attendance.setAttendanceDate(date);
        attendance.setStatus(request.getStatus());

        Attendance saved = attendanceRepository.save(attendance);

        System.out.println("Saved Attendance ID: " + saved.getId());

        System.out.println("Saved Attendance Status: " + saved.getStatus());

        System.out.println("======================================");

        return saved;
    }

    // Employee Attendance History
    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponseDTO> getEmployeeAttendance(
            Integer employeeId) {

        if (!employeeRepository.existsById(employeeId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Employee not found"
            );
        }

        return attendanceRepository.findByEmployeeId(employeeId)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Monthly Attendance Report
    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponseDTO> getMonthlyAttendance(
            Integer employeeId,
            int year,
            int month) {

        if (!employeeRepository.existsById(employeeId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND,
                    "Employee not found"
            );
        }

        if (month < 1 || month > 12 || year < 1) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Invalid year or month"
            );
        }

        LocalDate startDate = LocalDate.of(year, month, 1);

        LocalDate endDate = startDate.withDayOfMonth(
                startDate.lengthOfMonth()
        );

        return attendanceRepository
                .findByEmployeeIdAndAttendanceDateBetween(
                        employeeId, startDate, endDate
                )
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Convert Attendance Entity to DTO
    private AttendanceResponseDTO convertToDTO(
            Attendance attendance) {

        Employee employee = attendance.getEmployee();

        return new AttendanceResponseDTO(
                attendance.getId(),
                employee.getId(),
                employee.getName(),
                employee.getDepartment(),
                attendance.getAttendanceDate(),
                attendance.getStatus()
        );
    }

    @Override
    @Transactional(readOnly = true)
    public List<AttendanceResponseDTO> getTodayAttendanceList() {

        LocalDate today = LocalDate.now();

        return attendanceRepository.findByAttendanceDate(today)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }
}
