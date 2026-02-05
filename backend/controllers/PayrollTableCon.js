import { getPayrollTableData } from "../modules/PayrollTableDb.js";

export const PayrollTableDataCon = async(req, res)=>{
  try {
    const PayrollTable = await getPayrollTableData();
    res.json(PayrollTable);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch Payroll" });
  }
};

