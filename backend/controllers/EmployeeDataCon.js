import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee
} from "../modules/EmployeeDataDb.js";

// GET all employees
export const getEmployeesCon = async (req, res) => {
  try {
    const employees = await getEmployees();
    res.json(employees);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch employees" });
  }
};

// ADD employee
export const addEmployeeCon = async (req, res) => {
  try {
    const newEmp = req.body;
    const result = await addEmployee(newEmp);
    res.json({ success: true, insertId: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to add employee" });
  }
};

// UPDATE employee
export const updateEmployeeCon = async (req, res) => {
  try {
    const { id } = req.params;
    const empData = req.body;
    const result = await updateEmployee(id, empData);
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to update employee" });
  }
};

// DELETE employee
export const deleteEmployeeCon = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await deleteEmployee(id);
    res.json({ success: true, affectedRows: result.affectedRows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete employee" });
  }
};
