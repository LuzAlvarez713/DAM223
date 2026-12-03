
import {
  registrarUsuario as insertar,
  consultarUsuarios as listar,
  consultarUsuarioPorId as buscar,
  actualizarUsuario as modificar,
  eliminarUsuario as borrar
} from '../repositories/usuariosRepository';

// Validar datos
function validarDatos(nombre, edad) {
  const nombreLimpio = String(nombre ?? '').trim();
  const edadTexto = String(edad ?? '').trim();
  const edadNumero = Number(edadTexto);

  if (!nombreLimpio) {
    throw new Error('Escribe el nombre del usuario.');
  }

  if (
    !edadTexto ||
    !Number.isInteger(edadNumero) ||
    edadNumero <= 0
  ) {
    throw new Error('Ingresa una edad válida.');
  }

  return {
    nombre: nombreLimpio,
    edad: edadNumero
  };
}

// Registrar usuario
export async function registrarUsuario(nombre, edad) {
  const datos = validarDatos(nombre, edad);

  const id = await insertar(
    datos.nombre,
    datos.edad
  );

  if (!id) {
    throw new Error('No se pudo registrar el usuario.');
  }

  return id;
}

// Consultar usuarios
export async function consultarUsuarios() {
  return await listar();
}

// Consultar usuario por ID
export async function consultarUsuarioPorId(id) {
  const identificador = Number(id);

  if (
    !Number.isInteger(identificador) ||
    identificador <= 0
  ) {
    throw new Error('El ID no es válido.');
  }

  return await buscar(identificador);
}

// Actualizar usuario
export async function actualizarUsuario(id, nombre, edad) {
  const identificador = Number(id);

  if (
    !Number.isInteger(identificador) ||
    identificador <= 0
  ) {
    throw new Error('El ID no es válido.');
  }

  const datos = validarDatos(nombre, edad);

  const resultado = await modificar(
    identificador,
    datos.nombre,
    datos.edad
  );

  if (resultado === 0) {
    throw new Error('No se encontró el usuario para actualizar.');
  }

  return resultado;
}

// Eliminar usuario
export async function eliminarUsuario(id) {
  const identificador = Number(id);

  if (
    !Number.isInteger(identificador) ||
    identificador <= 0
  ) {
    throw new Error('El ID no es válido.');
  }

  return await borrar(identificador);
}
