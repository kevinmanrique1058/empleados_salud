const express = require("express");
const XLSX = require("xlsx");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const FILE_PATH = path.join(__dirname, "empleados.xlsx");
const SHEET_NAME = "Hoja1";

console.log("Ruta del archivo Excel:", FILE_PATH);

// Crear el archivo Excel si no existe
const ensureExcelFile = () => {
  if (!fs.existsSync(FILE_PATH)) {
    const workbook = XLSX.utils.book_new();

    const initialData = [
      {
        id: "",
        name: "",
        role: "",
        area: "",
        salary: "",
        startDate: "",
        endDate: "",
      },
    ];

    const worksheet = XLSX.utils.json_to_sheet(initialData);
    XLSX.utils.book_append_sheet(workbook, worksheet, SHEET_NAME);
    XLSX.writeFile(workbook, FILE_PATH);
  }
};

// Leer Excel
const readExcel = () => {
  try {
    ensureExcelFile();

    const workbook = XLSX.readFile(FILE_PATH);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];

    const data = XLSX.utils.sheet_to_json(sheet, { defval: "" });

    // Eliminar fila vacía inicial si existe
    return data.filter(
      (item) =>
        item.id !== "" ||
        item.name !== "" ||
        item.role !== "" ||
        item.area !== "" ||
        item.salary !== "" ||
        item.startDate !== "" ||
        item.endDate !== ""
    );
  } catch (error) {
    console.error("Error al leer Excel:", error);
    return [];
  }
};

// Guardar Excel
const writeExcel = (data) => {
  try {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(data);
    XLSX.utils.book_append_sheet(workbook, worksheet, SHEET_NAME);
    XLSX.writeFile(workbook, FILE_PATH);
    console.log("Excel guardado correctamente");
  } catch (error) {
    console.error("Error al guardar Excel:", error);
    throw error;
  }
};

// TEST
app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

// GET - Listar empleados
app.get("/empleados", (req, res) => {
  try {
    const data = readExcel();
    res.json(data);
  } catch (error) {
    res.status(500).json({ message: "Error al obtener empleados" });
  }
});

// POST - Crear empleado
app.post("/empleados", (req, res) => {
  try {
    const data = readExcel();

    const newEmployee = {
      id: Date.now().toString(),
      name: req.body.name || "",
      role: req.body.role || "",
      area: req.body.area || "",
      salary: Number(req.body.salary) || 0,
      startDate: req.body.startDate || "",
      endDate: req.body.endDate || "",
    };

    data.push(newEmployee);
    writeExcel(data);

    res.status(201).json(newEmployee);
  } catch (error) {
    console.error("Error al crear empleado:", error);
    res.status(500).json({ message: "Error al crear empleado" });
  }
});

// PUT - Actualizar empleado
app.put("/empleados/:id", (req, res) => {
  try {
    const data = readExcel();
    const { id } = req.params;

    const index = data.findIndex(
      (employee) => String(employee.id) === String(id)
    );

    if (index === -1) {
      return res.status(404).json({ message: "Empleado no encontrado" });
    }

    const updatedEmployee = {
      ...data[index],
      name: req.body.name || "",
      role: req.body.role || "",
      area: req.body.area || "",
      salary: Number(req.body.salary) || 0,
      startDate: req.body.startDate || "",
      endDate: req.body.endDate || "",
    };

    data[index] = updatedEmployee;
    writeExcel(data);

    res.json(updatedEmployee);
  } catch (error) {
    console.error("Error al actualizar empleado:", error);
    res.status(500).json({ message: "Error al actualizar empleado" });
  }
});

// DELETE - Eliminar empleado
app.delete("/empleados/:id", (req, res) => {
  try {
    const data = readExcel();
    const { id } = req.params;

    const filtered = data.filter(
      (employee) => String(employee.id) !== String(id)
    );

    writeExcel(filtered);

    res.json({ message: "Empleado eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar empleado:", error);
    res.status(500).json({ message: "Error al eliminar empleado" });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});