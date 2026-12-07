export const filterEmployees = (employees, filters) => {
  const { name, department, designation, sortBy, order } = filters;
  let filteredEmployees = [...employees];
  if (name) {
    filteredEmployees = filteredEmployees.filter((emp) => {
      return emp.name.toLowerCase().includes(name.toLowerCase());
    });
  }
  if (department) {
    filteredEmployees = filteredEmployees.filter((emp) => {
      return emp.department === department;
    });
  }
  if (designation) {
    filteredEmployees = filteredEmployees.filter((emp) => {
      return emp.designation === designation;
    });
  }
  if (sortBy === "salary") {
    filteredEmployees.sort((a, b) => {
      if (order === "desc") {
        return b.salary - a.salary;
      }

      return a.salary - b.salary;
    });
  }
  return filteredEmployees;
};
