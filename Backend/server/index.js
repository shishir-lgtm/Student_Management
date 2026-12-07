import express from "express";
import employeeRoutes from "../router/employeeRoutes.js";
import { requestLogger } from "../middleware/requestLogger.js";
import { errorHandler } from "../middleware/errorHandler.js";
const app = express();

app.use(express.json());
app.use(requestLogger);
//routing setup
app.use("/api/employees", employeeRoutes);
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});
app.use(errorHandler);

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
