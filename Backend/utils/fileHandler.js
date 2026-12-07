import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "../data/employees.json");

// Read employee records
const readEmployees = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");

    const students = JSON.parse(data);

    if (!Array.isArray(students)) {
      throw new Error("Invalid data: Expected an array of employees");
    }

    return students;
  } catch (error) {
    if (error.code === "ENOENT") {
      await writeEmployees([]);
      return [];
    }

    throw error;
  }
};

// Write employee records
const writeEmployees = async (employees) => {
  await fs.writeFile(filePath, JSON.stringify(employees, null, 2), "utf-8");
};



export { readEmployees, writeEmployees };
  