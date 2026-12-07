import { readEmployees, writeEmployees } from "../utils/fileHandler.js";
export const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    const employees = await readEmployees();

    const filteredEmployees = employees.filter(
      (item) => String(item.id) !== String(id),
    );

    if (filteredEmployees.length === employees.length) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    await writeEmployees(filteredEmployees);

    return res.status(200).json({
      message: "Employee deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
