const readline = require("readline/promises");
const { stdin: input, stdout: output } = require("process");

const {
  addStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
} = require("../operations/studentOperations");

const rl = readline.createInterface({ input, output });

const ask = async (question) => {
  return (await rl.question(question)).trim();
};

// ADD STUDENT
const handleAddStudent = async () => {
  const id = await ask("Enter Student ID: ");
  const name = await ask("Enter Student Name: ");
  const ageInput = await ask("Enter Student Age: ");
  const course = await ask("Enter Student Course: ");

  if (!id || !name || !course) {
    throw new Error("All fields are required");
  }

  if (!/^\d+$/.test(id)) {
    throw new Error("Student ID must be numeric");
  }

  if (!/^\d+$/.test(ageInput) || Number(ageInput) <= 0) {
    throw new Error("Age must be a positive number");
  }

  const student = {
    id,
    name,
    age: Number(ageInput),
    course,
  };

  await addStudent(student);

  console.log("\nStudent added successfully!");
};

// DISPLAY STUDENTS
const handleDisplayStudents = async () => {
  const students = await getAllStudents();

  if (students.length === 0) {
    console.log("\nNo student records found.");
    return;
  }

  console.table(students);
};

// SEARCH STUDENT
const handleSearchStudent = async () => {
  const id = await ask("Enter Student ID: ");

  const student = await getStudentById(id);

  console.table([student]);
};

// UPDATE STUDENT
const handleUpdateStudent = async () => {
  const id = await ask("Enter Student ID to update: ");

  const existingStudent = await getStudentById(id);

  console.log("Leave a field empty to keep its current value.");

  const name = await ask(`Name (${existingStudent.name}): `);
  const ageInput = await ask(`Age (${existingStudent.age}): `);
  const course = await ask(`Course (${existingStudent.course}): `);

  const updatedDetails = {};

  if (name) updatedDetails.name = name;

  if (ageInput) {
    if (!/^\d+$/.test(ageInput) || Number(ageInput) <= 0) {
      throw new Error("Age must be a positive number");
    }

    updatedDetails.age = Number(ageInput);
  }

  if (course) updatedDetails.course = course;

  const updatedStudent = await updateStudent(id, updatedDetails);

  console.log("\nStudent updated successfully!");
  console.table([updatedStudent]);
};

// DELETE STUDENT
const handleDeleteStudent = async () => {
  const id = await ask("Enter Student ID to delete: ");

  const student = await getStudentById(id);

  console.table([student]);

  const confirmation = await ask("Confirm deletion? (yes/no): ");

  if (confirmation.toLowerCase() !== "yes") {
    console.log("Deletion cancelled.");
    return;
  }

  await deleteStudent(id);

  console.log("\nStudent deleted successfully!");
};

// MAIN MENU
const startMenu = async () => {
  try {
    let running = true;

    while (running) {
      console.log("\n===== STUDENT MANAGEMENT SYSTEM =====");
      console.log("1. Add Student");
      console.log("2. Display All Students");
      console.log("3. Search Student");
      console.log("4. Update Student");
      console.log("5. Delete Student");
      console.log("6. Exit");

      const choice = await ask("\nEnter your choice: ");

      try {
        switch (choice) {
          case "1":
            await handleAddStudent();
            break;

          case "2":
            await handleDisplayStudents();
            break;

          case "3":
            await handleSearchStudent();
            break;

          case "4":
            await handleUpdateStudent();
            break;

          case "5":
            await handleDeleteStudent();
            break;

          case "6":
            running = false;
            console.log("Exiting Student Management System...");
            break;

          default:
            console.log("Invalid choice. Please select 1-6.");
        }
      } catch (error) {
        console.log("Error:", error.message);
      }
    }
  } catch (error) {
    console.error("Application error:", error.message);
  } finally {
    rl.close();
  }
};

module.exports = startMenu;
