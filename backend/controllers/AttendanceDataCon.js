import {getAttendanceData, getLeaveRequestsData} from "../modules/AttendanceDataDb.js";

export const AttendanceDataCon = async (req, res) => {
  try {
    const attendanceRows = await getAttendanceData();
    const leaveRows = await getLeaveRequestsData();

    const employeeMap = {};

    // Attendance table
    attendanceRows.forEach(row => {
      if (!employeeMap[row.employee_id]) {
        employeeMap[row.employee_id] = {
          employee_id: row.employee_id,
          attendance: [],
          leaveRequests: []
        };
      }

      employeeMap[row.employee_id].attendance.push({
        date: row.attendance_date,
        status: row.status
      });
    });

    // Leave request table (FIXED COLUMN NAMES)
    leaveRows.forEach(row => {
      if (!employeeMap[row.employee_id]) {
        employeeMap[row.employee_id] = {
          employee_id: row.employee_id,
          attendance: [],
          leaveRequests: []
        };
      }

      employeeMap[row.employee_id].leaveRequests.push({
        leave_id: row.leave_id,
        date: row.leave_date,
        reason: row.reason,
        status: row.status
      });
    });

    res.json(Object.values(employeeMap));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch attendance data" });
  }
};
