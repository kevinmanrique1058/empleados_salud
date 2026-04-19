import { useEffect, useMemo, useState } from "react";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import type { Employee, EmployeeFormValues } from "./types";
import * as api from "./components/EmployeeService";

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [employeeToEdit, setEmployeeToEdit] = useState<Employee | null>(null);

  const loadEmployees = async () => {
    try {
      const data = await api.getEmployees();

      const mapped = data.map((e: any) => ({
        id: String(e.id),
        name: e.name || "",
        role: e.role || "",
        area: e.area || "",
        salary: Number(e.salary) || 0,
        startDate: e.startDate || "",
        endDate: e.endDate || "",
      }));

      setEmployees(mapped);
    } catch (error) {
      console.error("Error al cargar empleados:", error);
    }
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleSave = async (data: EmployeeFormValues) => {
    try {
      const employeeData = {
        name: data.name.trim(),
        role: data.role,
        area: data.area,
        salary: Number(data.salary),
        startDate: data.startDate,
        endDate: data.endDate,
      };

      if (employeeToEdit) {
        await api.updateEmployee(employeeToEdit.id, employeeData);
        setEmployeeToEdit(null);
        await loadEmployees();
        return;
      }

      await api.createEmployee(employeeData);
      await loadEmployees();
    } catch (error) {
      console.error("Error al guardar/actualizar empleado:", error);
    }
  };

  const handleEdit = (employee: Employee) => {
    setEmployeeToEdit(employee);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("¿Eliminar empleado?")) return;

    try {
      await api.deleteEmployee(id);

      if (employeeToEdit && employeeToEdit.id === id) {
        setEmployeeToEdit(null);
      }

      await loadEmployees();
    } catch (error) {
      console.error("Error al eliminar empleado:", error);
    }
  };

  const handleCancelEdit = () => {
    setEmployeeToEdit(null);
  };

  const totalPayroll = useMemo(() => {
    return employees.reduce((total, e) => total + Number(e.salary), 0);
  }, [employees]);

  return (
    <main className="container">
      <h1>CRUD Clínica IPS</h1>

      <p>Total empleados: {employees.length}</p>
      <p>
        Nómina:{" "}
        {new Intl.NumberFormat("es-CO", {
          style: "currency",
          currency: "COP",
        }).format(totalPayroll)}
      </p>

      <EmployeeForm
        employeeToEdit={employeeToEdit}
        onSave={handleSave}
        onCancelEdit={handleCancelEdit}
      />

      <EmployeeList
        employees={employees}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;