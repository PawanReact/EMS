package com.example.exampleSpring.dto;

public class AttendanceSummaryDTO {

    private long totalEmployees;
    private long presentToday;
    private long absentToday;
    private long onLeaveToday;
    private long notMarkedToday;

    private double attendancePercentage;

    // Constructor
    public AttendanceSummaryDTO(
            long totalEmployees,
            long presentToday,
            long absentToday,
            long onLeaveToday,
            long notMarkedToday,
            double attendancePercentage) {

        this.totalEmployees = totalEmployees;
        this.presentToday = presentToday;
        this.absentToday = absentToday;
        this.onLeaveToday = onLeaveToday;
        this.notMarkedToday = notMarkedToday;
        this.attendancePercentage = attendancePercentage;
    }

    // Getters
    public long getTotalEmployees() {
        return totalEmployees;
    }

    public long getPresentToday() {
        return presentToday;
    }

    public long getAbsentToday() {
        return absentToday;
    }

    public long getOnLeaveToday() {
        return onLeaveToday;
    }

    public long getNotMarkedToday() {
        return notMarkedToday;
    }

    public double getAttendancePercentage() {
        return attendancePercentage;
    }
}
