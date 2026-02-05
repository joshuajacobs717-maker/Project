import {pool} from '../server.js';

// function to get payroll table data
export const getPayrollTableData = async ()=>{
    let [data] = await pool.query('SELECT * FROM payroll_data;');
    return data;

};