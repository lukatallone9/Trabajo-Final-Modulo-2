export class Task {
  constructor(id, nombre, completada = false) {
    this.id = id;
    this.nombre = nombre;
    this.completada = completada;
  }
}
