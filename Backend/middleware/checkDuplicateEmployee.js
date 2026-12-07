import { readEmployees } from "../utils/fileHandler.js";
export const checkDuplicateEmployee = async (req, res, next) => {
  const employeeId = req.body.id;
  if (!employeeId) {
    return res.status(400).json({ error: "Employee ID is required" });
  }
  const employees = await readEmployees();
  req.employees = employees;
  const existingEmployee = employees.find((emp) => {
    return emp.id === employeeId;
  });
  if (existingEmployee) {
    return res
      .status(400)
      .json({ error: "Employee with this ID already exists" });
  }
  const existingEmail = employees.find(
    (emp) => emp.email?.toLowerCase() === req.body.email?.trim().toLowerCase(),
  );

  if (existingEmail) {
    return res.status(409).json({
      error: "Employee with this email already exists",
    });
  }
  next();
};
