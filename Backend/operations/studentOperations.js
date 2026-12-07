// import { readStudents, writeStudents } from "../utils/fileHandler.js";

// export const addStudent = async (student) => {
//   const students = await readStudents();
//   if (students.some((item) => String(item.id) === String(student.id))) {
//     throw new Error("Student ID already exists");
//   }
//   students.push(student);
//   await writeStudents(students);
//   return student;
// };

// export const getAllStudents = () => readStudents();

// export const getStudentById = async (id) => {
//   const students = await readStudents();
//   const student = students.find((item) => String(item.id) === String(id));
//   if (!student) throw new Error("Student not found");
//   return student;
// };

// export const updateStudent = async (id, updatedDetails) => {
//   const students = await readStudents();
//   const index = students.findIndex((item) => String(item.id) === String(id));
//   if (index === -1) throw new Error("Student not found");
//   students[index] = { ...students[index], ...updatedDetails, id: students[index].id };
//   await writeStudents(students);
//   return students[index];
// };

// export const deleteStudent = async (id) => {
//   const students = await readStudents();
//   const filtered = students.filter((item) => String(item.id) !== String(id));
//   if (filtered.length === students.length) throw new Error("Student not found");
//   await writeStudents(filtered);
// };
