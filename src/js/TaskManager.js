import { Task } from "./Task.js";

export class TaskManager {
  constructor() {
    this.tareas = [];
    this.nextId = 1;
  }

  agregar(nombre) {
    const tarea = new Task(this.nextId, nombre);
    this.tareas.push(tarea);
    this.nextId = this.nextId + 1;
  }

  eliminar(id) {
    this.tareas = this.tareas.filter((t) => t.id !== id);
  }

  buscarPorId(id) {
    return this.tareas.find((t) => t.id === id);
  }

  marcarCompletada(id) {
    const tarea = this.buscarPorId(id);

    if (tarea) {
      tarea.completada = !tarea.completada;
    }
  }

  editar(id, nombre) {
    const tarea = this.buscarPorId(id);

    if (!tarea) {
      throw new Error("No se encontro la tarea con id ${id}");
    }

    tarea.nombre = nombre;
  }

  obtenerPendientes() {
    return this.tareas.filter((t) => !t.completada);
  }
}
