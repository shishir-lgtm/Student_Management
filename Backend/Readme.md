# Student Management System

A command-line Student Management System built with **Node.js**. It allows users to manage student records through the terminal and stores the records in a local JSON file.

## Demo

[Watch the application screen recording]
(https://drive.google.com/file/d/1GCjcD6PQVc5AFSbzwsPhvNNGoApxZwMw/view?usp=drivesdk)

## Features

- Add a student with an ID, name, age, and course.
- Display all student records.
- Search for a student by ID.
- Update an existing student's details.
- Delete a student record after confirmation.
- Persist student records in `Backend/data/students.json`.
- Handle missing files and invalid input/data with error messages.
- Use asynchronous file operations with `fs/promises` and `async/await`.

## Technologies

- Node.js
- JavaScript (CommonJS modules: `require` and `module.exports`)
- Node.js built-in modules: `fs/promises`, `path`, and `readline/promises`
- JSON for file-based data storage

## Project Structure

```text
Student_Management_Project/
└── Backend/
    ├── cli/
    │   └── menu.js
    ├── data/
    │   └── students.json
    ├── operations/
    │   └── studentOperations.js
    ├── server/
    │   └── index.js
    ├── utils/
    │   └── fileHandler.js
    └── package.json
```

1. Clone the repository:

   ```bash
   git clone https://github.com/shishir-lgtm/Student_Management.git
   ```

2. Open the backend directory:

   ```bash
   cd Student_Management/Backend
   ```

3. Start the CLI application:

   ```bash
   npm start
   ```

## Usage

After starting the application, use the terminal menu:

```text
===== STUDENT MANAGEMENT SYSTEM =====
1. Add Student
2. Display All Students
3. Search Student
4. Update Student
5. Delete Student
6. Exit

Enter your choice:
```

Choose an option and follow the prompts. Student records are saved in `data/students.json`, so they remain available when the application is run again.

## Data Format

Each student record has the following structure:

```json
{
  "id": "101",
  "name": "Rahul",
  "age": 22,
  "course": "MCA"
}
```

The `students.json` file contains an array of student records.

## Notes

- This version is a **CLI application**. It does not start a localhost HTTP server and does not use Express.
- Data is stored in a JSON file rather than a database.
- The application uses Node.js built-in modules; no external runtime packages are required for the CLI functionality.
