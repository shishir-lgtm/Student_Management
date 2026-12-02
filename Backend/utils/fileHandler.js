const fs = require("fs/promises");
const path = require("path");

const filePath = path.join(__dirname, "../data/students.json");

// Read student records
const readStudents = async () => {
  try {
    const data = await fs.readFile(filePath, "utf-8");

    const students = JSON.parse(data);

    if (!Array.isArray(students)) {
      throw new Error("Invalid data: Expected an array of students");
    }

    return students;
  } catch (error) {
    if (error.code === "ENOENT") {
      await writeStudents([]);
      return [];
    }

    throw error;
  }
};

// Write student records
const writeStudents = async (students) => {
  await fs.writeFile(filePath, JSON.stringify(students, null, 2), "utf-8");
};

module.exports = {
  readStudents,
  writeStudents,
};
