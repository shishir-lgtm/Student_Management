// DISPLAY ALL EMPLOYEES
import { filterEmployees } from "../utils/filterEmplyoees.js";
import { readEmployees } from "../utils/fileHandler.js";
export const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await readEmployees();
    const filters = req.query;
    const filteredEmployees = filterEmployees(employees, filters);

    return res.status(200).json(filteredEmployees);
  } catch (error) {
    next(error);
  }
};
