import type { ReactNode } from "react";

export interface Employee {
  nombre: ReactNode;
  id: string;
  name: string;
  role: string;
  area: string;
  salary: number;
  startDate: string;
  endDate: string;
}

export interface EmployeeFormValues {
  name: string;
  role: string;
  area: string;
  salary: string;
  startDate: string;
  endDate: string;
}

export const roleOptions: string[] = [
  'Médico',
  'Enfermero',
  'Administrativo',
  'Técnico de laboratorio',
  'Personal de limpieza',
  'Especialista',
];

export const areaOptions: string[] = [
  'Urgencias',
  'Consulta externa',
  'Laboratorio',
  'Hospitalización',
  'Admisiones',
  'Servicios generales',
];