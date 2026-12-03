
import {
  getDatabase
} from '../database/database';

// Registrar usuario
export async function registrarUsuario(nombre, edad) {
  const db = await getDatabase();

  const resultado = await db.runAsync(
    'INSERT INTO usuarios (nombre, edad) VALUES (?, ?)',
    nombre,
    edad
  );

  return resultado.lastInsertRowId;
}

// Consultar todos los usuarios
export async function consultarUsuarios() {
  const db = await getDatabase();

  return await db.getAllAsync(
    'SELECT * FROM usuarios ORDER BY id DESC'
  );
}

// Consultar usuario por ID
export async function consultarUsuarioPorId(id) {
  const db = await getDatabase();

  return await db.getFirstAsync(
    'SELECT * FROM usuarios WHERE id = ?',
    id
  );
}

// Actualizar usuario
export async function actualizarUsuario(id, nombre, edad) {
  const db = await getDatabase();

  const resultado = await db.runAsync(
    'UPDATE usuarios SET nombre = ?, edad = ? WHERE id = ?',
    nombre,
    edad,
    id
  );

  return resultado.changes;
}

// Eliminar usuario
export async function eliminarUsuario(id) {
  const db = await getDatabase();

  const resultado = await db.runAsync(
    'DELETE FROM usuarios WHERE id = ?',
    id
  );

  return resultado.changes;
}
