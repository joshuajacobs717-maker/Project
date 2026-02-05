import { pool } from "../server.js";

// Get attendance data
export const getAttendanceData = async () => {
  const [data] = await pool.query("SELECT * FROM employee_attendance;");
  return data;
};

// Get leave requests
export const getLeaveRequestsData = async () => {
  const [data] = await pool.query("SELECT * FROM leave_request;");
  return data;
};
