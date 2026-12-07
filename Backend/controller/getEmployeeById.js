import { readEmployees } from "../utils/fileHandler.js";

export const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const employees = await readEmployees();

    const employee = employees.find((item) => String(item.id) === String(id));

    if (!employee) {
      return res.status(404).json({
        error: "Employee not found",
      });
    }

    return res.status(200).json(employee);
  } catch (error) {
    next(error);
  }
};
