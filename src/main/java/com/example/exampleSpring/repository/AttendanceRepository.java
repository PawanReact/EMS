package com.example.exampleSpring.repository;

import com.example.exampleSpring.entity.Attendance;
import com.example.exampleSpring.entity.AttendanceStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

import java.time.LocalDate;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Integer> {

    long countByAttendanceDateAndStatus(
            LocalDate attendanceDate,
            AttendanceStatus status
    );

    Optional<Attendance> findByEmployeeIdAndAttendanceDate(
            Integer employeeId,
            LocalDate attendanceDate
    );

}