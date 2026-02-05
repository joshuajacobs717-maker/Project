import { pool } from "../server.js";

/* =========================
   GET all employees
========================= */
export const getEmployees = async () => {
  const [data] = await pool.query("SELECT * FROM employees;");
  return data;
};

/* =========================
   ADD a new employee
   emp = { name, position, department, salary, contact }
========================= */
export const addEmployee = async (emp) => {
  const { name, position, department, salary, contact } = emp;
  const [result] = await pool.query(
    "INSERT INTO employees (name, position, department, salary, contact) VALUES (?, ?, ?, ?, ?)",
    [name, position, department, salary, contact]
  );
  return result; // returns insertId etc.
};

/* =========================
   UPDATE an existing employee
   emp = { name, position, department, salary, contact }
========================= */
export const updateEmployee = async (employee_id, emp) => {
  const { name, position, department, salary, contact } = emp;
  const [result] = await pool.query(
    "UPDATE employees SET name = ?, position = ?, department = ?, salary = ?, contact = ? WHERE employee_id = ?",
    [name, position, department, salary, contact, employee_id]
  );
  return result; // returns affectedRows
};

/* =========================
   DELETE an employee
========================= */
export const deleteEmployee = async (employee_id) => {
  const [result] = await pool.query(
    "DELETE FROM employees WHERE employee_id = ?",
    [employee_id]
  );
  return result; // returns affectedRows
};
