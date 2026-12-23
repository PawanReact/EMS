
package com.example.exampleSpring.repository;

import com.example.exampleSpring.entity.Attendance;
import com.example.exampleSpring.entity.AttendanceStatus;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.time.LocalDate;

import java.util.List;

public interface AttendanceRepository
        extends JpaRepository<Attendance, Integer> {

    long countByAttendanceDateAndStatus(
            LocalDate attendanceDate,
            AttendanceStatus status
    );

    long countByAttendanceDate(LocalDate attendanceDate);

    Optional<Attendance> findByEmployeeIdAndAttendanceDate(
            Integer employeeId,
            LocalDate attendanceDate
    );

    List<Attendance> findByEmployeeId(Integer employeeId);

    List<Attendance> findByEmployeeIdAndAttendanceDateBetween(
            Integer employeeId,
            LocalDate startDate,
            LocalDate endDate
    );

    List<Attendance> findByAttendanceDate(LocalDate date);
}
