const { readStudents, writeStudents } = require("../utils/fileHandler");

// ADD STUDENT
const addStudent = async (student) => {
  const students = await readStudents();

  const existingStudent = students.find((item) => item.id === student.id);

  if (existingStudent) {
    throw new Error("Student ID already exists");
  }

  students.push(student);

  await writeStudents(students);

  return student;
};

// DISPLAY ALL STUDENTS
const getAllStudents = async () => {
  return await readStudents();
};

// SEARCH STUDENT
const getStudentById = async (id) => {
  const students = await readStudents();

  const student = students.find((item) => item.id === id);

  if (!student) {
    throw new Error("Student not found");
  }

  return student;
};

// UPDATE STUDENT
const updateStudent = async (id, updatedDetails) => {
  const students = await readStudents();

  const index = students.findIndex((item) => item.id === id);

  if (index === -1) {
    throw new Error("Student not found");
  }

  students[index] = {
    ...students[index],
    ...updatedDetails,
    id: students[index].id,
  };

  await writeStudents(students);

  return students[index];
};

// DELETE STUDENT
const deleteStudent = async (id) => {
  const students = await readStudents();

  const filteredStudents = students.filter((item) => item.id !== id);

  if (filteredStudents.length === students.length) {
    throw new Error("Student not found");
  }

  await writeStudents(filteredStudents);

  return true;
};

module.exports = {
  addStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
