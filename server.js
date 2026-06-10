
const express = require("express");
const mysql   = require("mysql2");
const bcrypt  = require("bcrypt");
const cors    = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


const db = mysql.createConnection({
  host:     "localhost",
  port:     3307,           
  user:     "root",
  password: "190425", 
  database: "lluvia_db"
});

db.connect((err) => {
  if (err) {
    console.error("❌ Error conectando a MySQL:", err.message);
    return;
  }
  console.log("✅ Conectado a MySQL correctamente");
});

// ================================
// RUTA: REGISTRO
// ================================

app.post("/registro", async (req, res) => {
  const { nombre, usuario, correo, password } = req.body;

  // verificar que no exista el usuario o correo
  db.query(
    "SELECT id FROM usuarios WHERE usuario = ? OR correo = ?",
    [usuario, correo],
    async (err, resultados) => {
      if (err) return res.status(500).json({ error: "Error en el servidor" });

      if (resultados.length > 0) {
        return res.status(400).json({ error: "El usuario o correo ya existe" });
      }

      // encriptar la contraseña
      const hash = await bcrypt.hash(password, 10);

      // guardar en la base de datos
      db.query(
        "INSERT INTO usuarios (nombre, usuario, correo, contrasena) VALUES (?, ?, ?, ?)",
        [nombre, usuario, correo, hash],
        (err) => {
          if (err) return res.status(500).json({ error: "Error al guardar usuario" });
          res.status(200).json({ mensaje: "¡Cuenta creada exitosamente! 🌧️" });
        }
      );
    }
  );
});
const path = require("path");
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, 'registro/registro.html'));
});

// ================================
// RUTA: LOGIN
// POST http://localhost:3000/login
// ================================
app.post("/login", (req, res) => {
  const { usuario, password } = req.body;

  db.query(
    "SELECT * FROM usuarios WHERE usuario = ?",
    [usuario],
    async (err, resultados) => {
      if (err) return res.status(500).json({ error: "Error en el servidor" });

      if (resultados.length === 0) {
        return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
      }

      const usuarioDB = resultados[0];
      const coincide  = await bcrypt.compare(password, usuarioDB.contrasena);

      if (!coincide) {
        return res.status(401).json({ error: "Usuario o contraseña incorrectos" });
      }

      res.status(200).json({ mensaje: "Acceso concedido 🌧️", nombre: usuarioDB.nombre });
    }
  );
});

// ================================
// INICIAR SERVIDOR
// ================================
app.listen(3000, () => {
  console.log("🌧️ Servidor corriendo en http://localhost:3000");
});
