const express = require("express");
const cors = require("cors");
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const port = 8080;
const app = express();

app.use(cors());
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static(path.join(__dirname, '../frontend')));

// Base de datos SQLite
const db = new sqlite3.Database("gestion_membresias.db", (err) => {
    if (err) {
        console.error("❌ Error al abrir la base de datos:", err.message);
    } else {
        console.log("✅ Base de datos conectada correctamente");
    }
});

// Crear tablas si no existen
db.serialize(() => {
    // Tabla de usuarios
    db.run(`
        CREATE TABLE IF NOT EXISTS usuarios (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            email TEXT UNIQUE NOT NULL,
            documento TEXT UNIQUE NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) console.error("Error creando tabla usuarios:", err);
        else console.log("✅ Tabla usuarios lista");
    });

    // Tabla de instituciones
    db.run(`
        CREATE TABLE IF NOT EXISTS instituciones (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            dane TEXT UNIQUE NOT NULL,
            ciudad TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) console.error("Error creando tabla instituciones:", err);
        else console.log("✅ Tabla instituciones lista");
    });

    // Tabla de secretarías
    db.run(`
        CREATE TABLE IF NOT EXISTS secretarias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            departamento TEXT NOT NULL,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `, (err) => {
        if (err) console.error("Error creando tabla secretarias:", err);
        else console.log("✅ Tabla secretarias lista");
    });

    // Tabla de membresías
    db.run(`
        CREATE TABLE IF NOT EXISTS membresias (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            usuario_id INTEGER NOT NULL,
            institucion_id INTEGER NOT NULL,
            secretaria_id INTEGER NOT NULL,
            tipo TEXT NOT NULL,
            email TEXT NOT NULL,
            fecha_inicio DATETIME DEFAULT CURRENT_TIMESTAMP,
            fecha_vencimiento DATETIME NOT NULL,
            estado TEXT DEFAULT 'activa',
            FOREIGN KEY (usuario_id) REFERENCES usuarios(id),
            FOREIGN KEY (institucion_id) REFERENCES instituciones(id),
            FOREIGN KEY (secretaria_id) REFERENCES secretarias(id)
        )
    `, (err) => {
        if (err) console.error("Error creando tabla membresias:", err);
        else console.log("✅ Tabla membresias lista");
    });
});

// Insertar datos de ejemplo (solo si no existen)
db.get("SELECT COUNT(*) as count FROM usuarios", (err, row) => {
    if (!err && row.count === 0) {
        const usuarios = [
            ['Juan Pérez', 'juan@email.com', '1234567890'],
            ['María García', 'maria@email.com', '0987654321'],
            ['Carlos López', 'carlos@email.com', '1122334455'],
            ['Ana Martínez', 'ana@email.com', '5544332211']
        ];

        usuarios.forEach(([nombre, email, documento]) => {
            db.run("INSERT INTO usuarios (nombre, email, documento) VALUES (?, ?, ?)",
                [nombre, email, documento]);
        });
        console.log("✅ Usuarios de ejemplo insertados");
    }
});

db.get("SELECT COUNT(*) as count FROM instituciones", (err, row) => {
    if (!err && row.count === 0) {
        const instituciones = [
            ['Colegio San José', '105001000123', 'Medellín'],
            ['Instituto María Auxiliadora', '105001000124', 'Medellín'],
            ['Liceo Comercial', '105001000125', 'Medellín'],
            ['Colegio Santa María', '105001000126', 'Medellín']
        ];

        instituciones.forEach(([nombre, dane, ciudad]) => {
            db.run("INSERT INTO instituciones (nombre, dane, ciudad) VALUES (?, ?, ?)",
                [nombre, dane, ciudad]);
        });
        console.log("✅ Instituciones de ejemplo insertadas");
    }
});

db.get("SELECT COUNT(*) as count FROM secretarias", (err, row) => {
    if (!err && row.count === 0) {
        const secretarias = [
            ['Secretaría de Educación de Antioquia', 'Antioquia'],
            ['Secretaría de Educación de Medellín', 'Antioquia'],
            ['Secretaría de Educación de Bogotá', 'Cundinamarca'],
            ['Secretaría de Educación de Cali', 'Valle del Cauca']
        ];

        secretarias.forEach(([nombre, departamento]) => {
            db.run("INSERT INTO secretarias (nombre, departamento) VALUES (?, ?)",
                [nombre, departamento]);
        });
        console.log("✅ Secretarías de ejemplo insertadas");
    }
});

// ==================== RUTAS API ====================

// Ruta principal
app.get("/", (req, res) => {
    res.send("✅ Servidor de Gestión de Membresías funcionando correctamente");
});

// Obtener todos los usuarios
app.get("/api/usuarios", (req, res) => {
    db.all("SELECT * FROM usuarios ORDER BY nombre", (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Obtener todas las instituciones
app.get("/api/instituciones", (req, res) => {
    db.all("SELECT * FROM instituciones ORDER BY nombre", (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Obtener todas las secretarías
app.get("/api/secretarias", (req, res) => {
    db.all("SELECT * FROM secretarias ORDER BY nombre", (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Crear nueva membresía
app.post("/api/membresias", (req, res) => {
    const { usuario_id, institucion_id, secretaria_id, tipo, email, fecha_vencimiento } = req.body;

    if (!usuario_id || !institucion_id || !secretaria_id || !tipo || !email || !fecha_vencimiento) {
        return res.status(400).json({ error: "Faltan datos requeridos" });
    }

    const sql = `
        INSERT INTO membresias (usuario_id, institucion_id, secretaria_id, tipo, email, fecha_vencimiento)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, [usuario_id, institucion_id, secretaria_id, tipo, email, fecha_vencimiento], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({
            mensaje: "Membresía creada exitosamente",
            id: this.lastID
        });
    });
});

// Obtener todas las membresías con información completa
app.get("/api/membresias", (req, res) => {
    const sql = `
        SELECT 
            m.*,
            u.nombre as usuario_nombre,
            u.email as usuario_email,
            u.documento as usuario_documento,
            i.nombre as institucion_nombre,
            i.dane as institucion_dane,
            s.nombre as secretaria_nombre,
            s.departamento as secretaria_departamento
        FROM membresias m
        JOIN usuarios u ON m.usuario_id = u.id
        JOIN instituciones i ON m.institucion_id = i.id
        JOIN secretarias s ON m.secretaria_id = s.id
        ORDER BY m.fecha_inicio DESC
    `;

    db.all(sql, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Obtener membresías por usuario
app.get("/api/membresias/usuario/:usuario_id", (req, res) => {
    const { usuario_id } = req.params;

    const sql = `
        SELECT 
            m.*,
            u.nombre as usuario_nombre,
            i.nombre as institucion_nombre,
            s.nombre as secretaria_nombre
        FROM membresias m
        JOIN usuarios u ON m.usuario_id = u.id
        JOIN instituciones i ON m.institucion_id = i.id
        JOIN secretarias s ON m.secretaria_id = s.id
        WHERE m.usuario_id = ?
        ORDER BY m.fecha_inicio DESC
    `;

    db.all(sql, [usuario_id], (err, rows) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        res.json(rows);
    });
});

// Eliminar membresía
app.delete("/api/membresias/:id", (req, res) => {
    const { id } = req.params;

    db.run("DELETE FROM membresias WHERE id = ?", [id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({ error: "Membresía no encontrada" });
        }

        res.json({ mensaje: "Membresía eliminada exitosamente" });
    });
});

// Actualizar estado de membresía
app.patch("/api/membresias/:id/estado", (req, res) => {
    const { id } = req.params;
    const { estado } = req.body;

    db.run("UPDATE membresias SET estado = ? WHERE id = ?", [estado, id], function (err) {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json({ mensaje: "Estado actualizado exitosamente" });
    });
});

// Iniciar servidor
app.listen(port, () => {
    console.log(`\n✅ Servidor corriendo en http://localhost:${port}`);
    console.log(`📁 Frontend disponible en http://localhost:${port}/modulos/modulo1.html`);
});

// Manejo de cierre
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error(err.message);
        }
        console.log('\n👋 Base de datos cerrada');
        process.exit(0);
    });
});
