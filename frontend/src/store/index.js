import { defineStore } from "pinia";
import { getEmployees } from "../services/employeeService";
import { getPayroll } from "../services/payrollService";
import { getAttendance } from "../services/attendanceService";

export const useEmployeeStore = defineStore("employees", {
  state: () => ({
    employees: [],
    payroll: [],
    attendance: [],
    loading: {
      employees: false,
      payroll: false,
      attendance: false,
    },
    error: null,
  }),

  actions: {
    async fetchEmployees() {
      this.loading.employees = true;
      this.error = null;

      try {
        const data = await getEmployees();
        this.employees = data;
      } catch (err) {
        console.error(err);
        this.error = "Failed to load employees";
      } finally {
        this.loading.employees = false;
      }
    },

    async fetchPayroll() {
      this.loading.payroll = true;
      this.error = null;

      try {
        const data = await getPayroll();
        this.payroll = data;
      } catch (err) {
        console.error(err);
        this.error = "Failed to load payroll";
      } finally {
        this.loading.payroll = false;
      }
    },

    async fetchAttendance() {
      this.loading.attendance = true;
      this.error = null;

      try {
        const data = await getAttendance();
        this.attendance = data;
      } catch (err) {
        console.error(err);
        this.error = "Failed to load attendance";
      } finally {
        this.loading.attendance = false;
      }
    },
  },
});
