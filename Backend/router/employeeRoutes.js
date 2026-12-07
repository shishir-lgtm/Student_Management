import express from "express";
import { addEmployee } from "../controller/addEmployee.js";
import { getAllEmployees } from "../controller/getAllEmployees.js";
import { getEmployeeById } from "../controller/getEmployeeById.js";
import { updateEmployee } from "../controller/updateEmployee.js";
import { deleteEmployee } from "../controller/deleteEmployee.js";

import { checkDuplicateEmployee } from "../middleware/checkDuplicateEmployee.js";
import { validateEmployee } from "../middleware/validateEmployee.js";
const router = express.Router();

router.post("/", validateEmployee, checkDuplicateEmployee, addEmployee);
router.get("/", getAllEmployees);
router.get("/:id", getEmployeeById);

router.put("/:id", validateEmployee, updateEmployee);
router.delete("/:id", deleteEmployee);

export default router;
