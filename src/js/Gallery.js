export class Gallery {
  constructor() {
    this.destinos = [
      {
        nombre: "Bariloche",
        descripcion: "lagos, bosques y montañas.",
        imagen: "img/bariloche.jpg",
      },
      {
        nombre: "Iguazú",
        descripcion: "cataratas y selva misionera.",
        imagen: "img/iguazu.jpg",
      },
      {
        nombre: "jujuy",
        descripcion: "quebradas y cerros de colores.",
        imagen: "img/jujuy.jpg",
      },
      {
        nombre: "Mendoza",
        descripcion: "viñedos al pie de la cordillera.",
        imagen: "img/mendoza.jpg",
      },
      {
        nombre: "Ushuaia",
        descripcion: "el fin del mundo entre mar y montañas.",
        imagen: "img/ushuaia.jpg",
      },
    ];

    this.imagenPrincipal = document.getElementById("imagen-principal");
    this.nombreDestino = document.getElementById("nombre-destino");
    this.descripcionDestino = document.getElementById("descripcion-destino");
    this.miniaturas = document.querySelectorAll(".miniatura");

    this.miniaturas.forEach((miniatura) => {
      miniatura.addEventListener("click", () => {
        const indice = Number(miniatura.dataset.indice);
        this.mostrarDestino(indice);
      });
    });
  }

  mostrarDestino(indice) {
    const destino = this.destinos[indice];

    this.imagenPrincipal.src = destino.imagen;
    this.imagenPrincipal.alt = destino.nombre;
    this.nombreDestino.textContent = destino.nombre;
    this.descripcionDestino.textContent = destino.descripcion;

    this.miniaturas.forEach((miniatura) => {
      miniatura.classList.remove("activa");
    });
    this.miniaturas[indice].classList.add("activa");
  }
}
