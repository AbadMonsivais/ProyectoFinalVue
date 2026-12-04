
import { openDB } from 'idb'

// Crear o abrir la base de datos
const dbPromesa = openDB('mi-inventario', 1, {
  upgrade(db) {
    db.createObjectStore('pendientes', {
      keyPath: 'idLocal',
      autoIncrement: true
    })
  }
})

// Agregar una operación pendiente
export async function agregarPendiente(operacion) {
  const db = await dbPromesa
  return db.add('pendientes', operacion)
}

// Obtener todas las operaciones pendientes
export async function obtenerPendientes() {
  const db = await dbPromesa
  return db.getAll('pendientes')
}

// Eliminar una operación pendiente
export async function borrarPendiente(idLocal) {
  const db = await dbPromesa
  return db.delete('pendientes', idLocal)
}

// Eliminar todas las operaciones pendientes
export async function borrarTodosLosPendientes() {
  const db = await dbPromesa
  return db.clear('pendientes')
}
