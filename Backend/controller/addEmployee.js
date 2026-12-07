import { writeEmployees } from "../utils/fileHandler.js";
export const addEmployee = async (req, res, next) => {
  try {
    const newEmployee = req.body;
    const employees = req.employees;
    employees.push(newEmployee);
    await writeEmployees(employees);
    return res.status(201).json({
      message: "Employee added successfully",
      employee: newEmployee,
    });
  } catch (error) {
    next(error);
  }
};
