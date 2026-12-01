export class TaskUi {
  constructor(manager) {
    this.manager = manager;
    this.listado = document.getElementById("lista-tareas");
    this.formulario = document.getElementById("formulario-tarea");
    this.inputNombre = document.getElementById("input-tarea");
    this.btnAgregar = document.querySelector(".btn-agregar");
    this.tareaEditando = null;
    this.pendientes = document.getElementById("contador-tareas");
    this.mansajeVacio = document.getElementById("mensaje-vacio");

    this.formulario.addEventListener("submit", (evento) => {
      evento.preventDefault();
      this.handleAgregar();
    });
  }

  render() {
    this.listado.innerHTML = "";
    this.manager.tareas.forEach((tarea) => {
      this.listado.append(this.crearItem(tarea));
    });

    const cantidad = this.manager.obtenerPendientes().length;
    this.pendientes.textContent = `Tareas pendientes: ${cantidad}`;

    this.mansajeVacio.classList.toggle(
      "oculto",
      this.manager.tareas.length > 0,
    );
  }

  handleAgregar() {
    const nombre = this.inputNombre.value.trim();

    if (!nombre) {
      return;
    }

    if (this.tareaEditando) {
      this.manager.editar(this.tareaEditando.id, nombre);
    } else {
      this.manager.agregar(nombre);
    }

    this.limpiarFormulario();
    this.render();
  }

  limpiarFormulario() {
    this.inputNombre.value = "";
    this.tareaEditando = null;
    this.btnAgregar.textContent = "Agregar";
  }

  crearItem(tarea) {
    const item = document.createElement("li");
    item.className = "tarea";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;

    checkbox.addEventListener("change", () => {
      this.manager.marcarCompletada(tarea.id);
      this.render();
    });

    const nombre = document.createElement("span");
    nombre.textContent = tarea.nombre;

    const etiqueta = document.createElement("label");
    etiqueta.append(checkbox, nombre);

    if (tarea.completada) {
      item.classList.add("completada");
    }

    const btnEditar = this.crearBoton("Editar", "btn-editar");
    btnEditar.addEventListener("click", () => this.cargarParaEdicion(tarea));

    const btnEliminar = this.crearBoton("Eliminar", "btn-eliminar");
    btnEliminar.addEventListener("click", () => this.handleEliminar(tarea));

    item.append(etiqueta, btnEditar, btnEliminar);
    return item;
  }

  handleEliminar(tarea) {
    if (this.tareaEditando && this.tareaEditando.id === tarea.id) {
      this.limpiarFormulario();
    }

    this.manager.eliminar(tarea.id);
    this.render();
  }

  cargarParaEdicion(tarea) {
    this.inputNombre.value = tarea.nombre;
    this.tareaEditando = tarea;
    this.btnAgregar.textContent = "Guardar cambios";
    this.inputNombre.focus();
  }

  crearBoton(texto, clase) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = texto;
    btn.className = clase;

    return btn;
  }
}
