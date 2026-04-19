import type { Employee } from '../types';

interface EmployeeListProps {
  employees: Employee[];
  onEdit: (employee: Employee) => void;
  onDelete: (id: string) => void;
}

function formatSalary(value: number) {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDate(date: string) {
  return new Date(`${date}T00:00:00`).toLocaleDateString('es-CO');
}

function EmployeeList({ employees, onEdit, onDelete }: EmployeeListProps) {
  return (
    <section className="card">
      <h2>Listado de empleados</h2>

      {employees.length === 0 ? (
        <p className="empty-message">
          Aún no hay empleados registrados. Agrega el primero en el formulario.
        </p>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Rol</th>
                <th>Área</th>
                <th>Salario</th>
                <th>Inicio</th>
                <th>Finalización</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.name}</td>
                  <td>{employee.role}</td>
                  <td>{employee.area}</td>
                  <td>{formatSalary(employee.salary)}</td>
                  <td>{formatDate(employee.startDate)}</td>
                  <td>{formatDate(employee.endDate)}</td>
                  <td className="action-buttons">
                    <button
                      className="btn btn-warning"
                      onClick={() => onEdit(employee)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-danger"
                      onClick={() => onDelete(employee.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default EmployeeList;