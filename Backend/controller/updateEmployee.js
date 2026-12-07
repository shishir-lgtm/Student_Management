import { readEmployees, writeEmployees } from "../utils/fileHandler.js";
export const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updatedDetails = req.body;

    const employees = await readEmployees();

    const index = employees.findIndex((item) => String(item.id) === String(id));

    if (index === -1) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    const existingEmployee = employees[index];
    const changes = {};

    // Identify fields whose values have changed
    for (const key of Object.keys(updatedDetails)) {
      if (key !== "id" && existingEmployee[key] !== updatedDetails[key]) {
        changes[key] = {
          oldValue: existingEmployee[key],
          newValue: updatedDetails[key],
        };
      }
    }

    // No actual changes found
    if (Object.keys(changes).length === 0) {
      return res.status(200).json({
        message: "No changes detected",
        employee: existingEmployee,
        changes: {},
      });
    }

    // Update employee
    employees[index] = {
      ...existingEmployee,
      ...updatedDetails,
      id: existingEmployee.id,
    };

    await writeEmployees(employees);

    return res.status(200).json({
      message: "Employee updated successfully",
      changes,
      employee: employees[index],
    });
  } catch (error) {
    next(error);
  }
};
