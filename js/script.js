
        AOS.init({
        duration: 1000,
        once: false,
        easing: 'ease-in-out',
    });

        
        function abrirModal(imagen) {
            document.getElementById("modal-galeria").style.display = "flex";
            document.getElementById("img-modal").src = imagen.src;
        }

        function cerrarModal() {
            document.getElementById("modal-galeria").style.display = "none";
        }

        const noticias = [
    {
        imagen: "./img/noticia.jpg",
        titulo: "Noticias",
        texto: "Conoce las noticias más relevantes del semillero y sus actividades recientes.   "
    },
    {
        imagen: "./img/noticia2.jpg",
        titulo: "Nueva participación académica",
        texto: "El semillero participó en una jornada de divulgación con estudiantes e investigadores ."
        
    },
    {
        imagen: "./img/noticia3.jpg",
        titulo: "Evento destacado",
        texto: "Se desarrolló una actividad académica enfocada en visitar las instalaciones de la multinacional pragma en medellín."
    }
];

const blogs = [
    {
        imagen: "./img/blog.jpg",
        titulo: "Blog",
        texto: "Explora artículos, reflexiones y publicaciones académicas."
    },
    {
        imagen: "img/blog2.jpg",
        titulo: "Reflexiones académicas",
        texto: "Compartimos ideas y experiencias relacionadas con investigación y aprendizaje."
    },
    {
        imagen: "./img/blog3.jpg",
        titulo: "Tendencias tecnológicas",
        texto: "Análisis sobre temas actuales en desarrollo, tecnología e innovación."
    }
];

const testimonios = [
    {
        imagen: "./img/foto.jpeg",
        titulo: "Testimonios",
        texto: "Descubre experiencias de estudiantes y participantes del semillero."
    },
    {
        imagen: "./img/logo.png",
        titulo: "Experiencia estudiantil",
        texto: "Participar en el semillero fortaleció mis habilidades de investigación y trabajo en equipo."
    },
    {
        imagen: "./img/2.jpg",
        titulo: "Aprendizaje significativo",
        texto: "El semillero me permitió aplicar conocimientos en contextos reales y académicos."
    }
];

const convocatorias = [
    {
        imagen: "./img/convocatoria.png",
        titulo: "Convocatorias",
        texto: "Infórmate sobre convocatorias, eventos y oportunidades académicas."
    },
    {
        imagen: "./img/convocatorias.jpg",
        titulo: "Nueva convocatoria",
        texto: "Se encuentra abierta la inscripción para nuevos integrantes del semillero."
    },
    {
        imagen: "./img/convocatoria1.png",
        titulo: "Participa con nosotros",
        texto: "Consulta fechas, requisitos y procesos para vincularte a las actividades del semillero."
    }
];

let indiceNoticia = 0;
let indiceBlog = 0;
let indiceTestimonio = 0;
let indiceConvocatoria = 0;


function rotarContenido() {
    indiceNoticia = (indiceNoticia + 1) % noticias.length;
    document.getElementById("img-noticia").src = noticias[indiceNoticia].imagen;
    document.getElementById("titulo-noticia").textContent = noticias[indiceNoticia].titulo;
    document.getElementById("texto-noticia").textContent = noticias[indiceNoticia].texto;

    indiceBlog = (indiceBlog + 1) % blogs.length;
    document.getElementById("img-blog").src = blogs[indiceBlog].imagen;
    document.getElementById("titulo-blog").textContent = blogs[indiceBlog].titulo;
    document.getElementById("texto-blog").textContent = blogs[indiceBlog].texto;

    indiceTestimonio = (indiceTestimonio + 1) % testimonios.length;
    document.getElementById("img-testimonio").src = testimonios[indiceTestimonio].imagen;
    document.getElementById("titulo-testimonio").textContent = testimonios[indiceTestimonio].titulo;
    document.getElementById("texto-testimonio").textContent = testimonios[indiceTestimonio].texto;

    indiceConvocatoria = (indiceConvocatoria + 1) % convocatorias.length;
    document.getElementById("img-convocatoria").src = convocatorias[indiceConvocatoria].imagen;
    document.getElementById("titulo-convocatoria").textContent = convocatorias[indiceConvocatoria].titulo;
    document.getElementById("texto-convocatoria").textContent = convocatorias[indiceConvocatoria].texto;
}

setInterval(rotarContenido, 5000);
  
let indiceEquipo = 0;
const equipos = document.querySelectorAll(".contenedor-slider .equipo-card");

function mostrarEquipo(indice) {
    equipos.forEach((equipo) => {
        equipo.classList.remove("activo");
    });

    equipos[indice].classList.add("activo");
}

function cambiarEquipo(direccion) {
    indiceEquipo += direccion;

    if (indiceEquipo < 0) {
        indiceEquipo = equipos.length - 1;
    }

    if (indiceEquipo >= equipos.length) {
        indiceEquipo = 0;
    }

    mostrarEquipo(indiceEquipo);
}

document.getElementById("formulario-contacto").addEventListener("submit", function(e) {
    e.preventDefault();

    const mensaje = document.getElementById("mensaje-exito");

    mensaje.style.display = "block";

    setTimeout(() => {
        mensaje.style.display = "none";
    }, 3000);

    this.reset();
});

let indiceResultado = 0;
const gruposResultados = document.querySelectorAll(".grupo-resultados");

function mostrarResultado(indice) {
    gruposResultados.forEach(grupo => {
        grupo.classList.remove("activo");
    });

    gruposResultados[indice].classList.add("activo");
}

function cambiarResultado(direccion) {
    indiceResultado += direccion;

    if (indiceResultado < 0) {
        indiceResultado = gruposResultados.length - 1;
    }

    if (indiceResultado >= gruposResultados.length) {
        indiceResultado = 0;
    }

    mostrarResultado(indiceResultado);
}