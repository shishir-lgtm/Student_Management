const validateEmployee = (req, res, next) => {
  const {
    id,
    name,
    email,
    age,
    gender,
    department,
    designation,
    salary,
    joiningDate,
  } = req.body;

  const errors = [];

  if (req.method === "POST") {
    if (!id) errors.push("Employee ID is required");
    if (!name?.trim()) errors.push("Name is required");
    if (!email?.trim()) errors.push("Email is required");
    if (age === undefined) errors.push("Age is required");
    if (!gender?.trim()) errors.push("Gender is required");
    if (!department?.trim()) errors.push("Department is required");
    if (!designation?.trim()) errors.push("Designation is required");
    if (salary === undefined) errors.push("Salary is required");
    if (!joiningDate) errors.push("Joining date is required");
  }

  if (name !== undefined && !name.trim()) errors.push("Name cannot be empty");

  if (email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      errors.push("Invalid email format");
    }
  }

  if (
    age !== undefined &&
    (!Number.isInteger(Number(age)) || Number(age) <= 0)
  ) {
    errors.push("Age must be a positive integer");
  }

  if (
    salary !== undefined &&
    (!Number.isFinite(Number(salary)) || Number(salary) < 0)
  ) {
    errors.push("Salary must be a non-negative number");
  }

  if (req.method === "PUT" && Object.keys(req.body).length === 0) {
    errors.push("Request body cannot be empty");
  }

  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      errors,
    });
  }

  next();
};

export { validateEmployee };
