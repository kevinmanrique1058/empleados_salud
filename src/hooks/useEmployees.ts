import { useEffect, useState } from "react";
import * as service from "../components/EmployeeService";

export const useEmployees = () => {
  const [employees, setEmployees] = useState<any[]>([]);

  const load = async () => {
    const data = await service.getEmployees();
    setEmployees(data);
  };

  useEffect(() => {
    load();
  }, []);

  const add = async (employee: any) => {
    await service.addEmployee(employee);
    load();
  };

  const remove = async (id: string) => {
    await service.deleteEmployee(id);
    load();
  };

  return { employees, add, remove };
};