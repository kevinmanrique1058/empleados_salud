import { useEffect, useState } from 'react';
import type { Employee, EmployeeFormValues } from '../types';
import { areaOptions, roleOptions } from '../types';

interface EmployeeFormProps {
  employeeToEdit: Employee | null;
  onSave: (data: EmployeeFormValues) => void;
  onCancelEdit: () => void;
}

const emptyForm: EmployeeFormValues = {
  name: '',
  role: '',
  area: '',
  salary: '',
  startDate: '',
  endDate: '',
};

function EmployeeForm({
  employeeToEdit,
  onSave,
  onCancelEdit,
}: EmployeeFormProps) {
  const [form, setForm] = useState<EmployeeFormValues>(emptyForm);

  useEffect(() => {
    if (employeeToEdit) {
      setForm({
        name: employeeToEdit.name,
        role: employeeToEdit.role,
        area: employeeToEdit.area,
        salary: String(employeeToEdit.salary),
        startDate: employeeToEdit.startDate,
        endDate: employeeToEdit.endDate,
      });
    } else {
      setForm(emptyForm);
    }
  }, [employeeToEdit]);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !form.role ||
      !form.area ||
      !form.salary ||
      !form.startDate ||
      !form.endDate
    ) {
      alert('Debes completar todos los campos.');
      return;
    }

    if (Number(form.salary) <= 0) {
      alert('El salario debe ser mayor que 0.');
      return;
    }

    if (new Date(form.endDate) < new Date(form.startDate)) {
      alert('La fecha de finalización no puede ser menor que la fecha de inicio.');
      return;
    }

    onSave(form);

    if (!employeeToEdit) {
      setForm(emptyForm);
    }
  };

  return (
    <section className="card">
      <h2>{employeeToEdit ? 'Editar empleado' : 'Registrar empleado'}</h2>

      <form className="form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nombre del empleado</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Ejemplo: Ana Torres"
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="role">Clasificación del personal</label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="">Seleccione un rol</option>
            {roleOptions.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="area">Área o departamento</label>
          <select
            id="area"
            name="area"
            value={form.area}
            onChange={handleChange}
          >
            <option value="">Seleccione un área</option>
            {areaOptions.map((area) => (
              <option key={area} value={area}>
                {area}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="salary">Salario</label>
          <input
            id="salary"
            name="salary"
            type="number"
            placeholder="Ejemplo: 2500000"
            value={form.salary}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="startDate">Fecha de inicio de contrato</label>
          <input
            id="startDate"
            name="startDate"
            type="date"
            value={form.startDate}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="endDate">Fecha de finalización de contrato</label>
          <input
            id="endDate"
            name="endDate"
            type="date"
            value={form.endDate}
            onChange={handleChange}
          />
        </div>

        <div className="actions">
          <button type="submit" className="btn btn-primary">
            {employeeToEdit ? 'Actualizar' : 'Guardar'}
          </button>

          {employeeToEdit && (
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancelEdit}
            >
              Cancelar edición
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default EmployeeForm;