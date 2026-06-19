particlesJS("particles-js", {

    particles: {

        number: {
            value: 60
        },

        color: {
            value: "#A855F7"
        },

        shape: {
            type: "circle"
        },

        opacity: {
            value: 0.3
        },

        size: {
            value: 3
        },

        move: {
            enable: true,
            speed: 1
        }

    }

});

const track = document.getElementById("ofertasTrack");

// Clonar todos los productos
const cards = [...track.children];

cards.forEach(card => {
    const clone = card.cloneNode(true);
    track.appendChild(clone);
});

const track = document.getElementById("ofertasTrack");

console.log("ANTES:", track.children.length);

const cards = [...track.children];

for(let i = 0; i < 3; i++){
    cards.forEach(card => {
        track.appendChild(card.cloneNode(true));
    });
}

console.log("DESPUÉS:", track.children.length);

const formRegistro =
document.getElementById("formRegistro");

if(formRegistro){

    formRegistro.addEventListener("submit", (e)=>{

        e.preventDefault();

        const nombre =
        document.getElementById("nombre").value.trim();

        const apellidos =
        document.getElementById("apellidos").value.trim();

        const telefono =
        document.getElementById("telefono").value.trim();

        const correo =
        document.getElementById("correo").value.trim();

        const password =
        document.getElementById("password").value.trim();

        const mensaje =
        document.getElementById("mensajeRegistro");

        if(
            nombre === "" ||
            apellidos === "" ||
            telefono === "" ||
            correo === "" ||
            password === ""
        ){

            mensaje.style.color = "#ff4d4d";

            mensaje.innerHTML =
            "Completa todos los campos.";

            return;
        }

        if(telefono.length !== 9){

            mensaje.style.color = "#ff4d4d";

            mensaje.innerHTML =
            "El teléfono debe tener 9 dígitos.";

            return;
        }

        if(password.length < 8){

            mensaje.style.color = "#ff4d4d";

            mensaje.innerHTML =
            "La contraseña debe tener al menos 8 caracteres.";

            return;
        }

        mensaje.style.color = "#00ff99";

        mensaje.innerHTML =
        "Registro realizado correctamente.";

        formRegistro.reset();

    });

}

const formContacto =
document.getElementById("formContacto");

if(formContacto){

    formContacto.addEventListener("submit", (e)=>{

        e.preventDefault();

        const nombre =
        document.getElementById("nombreContacto").value.trim();

        const correo =
        document.getElementById("correoContacto").value.trim();

        const asunto =
        document.getElementById("asuntoContacto").value.trim();

        const mensaje =
        document.getElementById("mensajeContacto").value.trim();

        const estado =
        document.getElementById("mensajeContactoEstado");

        if(
            nombre === "" ||
            correo === "" ||
            asunto === "" ||
            mensaje === ""
        ){

            estado.style.color = "#ff4d4d";

            estado.innerHTML =
            "Completa todos los campos.";

            return;
        }

        estado.style.color = "#00ff99";

        estado.innerHTML =
        "Mensaje enviado correctamente.";

        formContacto.reset();

    });

}

const preguntas =
document.querySelectorAll(".faq-question");

preguntas.forEach(pregunta => {

    pregunta.addEventListener("click", () => {

        const respuesta =
        pregunta.nextElementSibling;

        if(respuesta.style.maxHeight){

            respuesta.style.maxHeight = null;

        }else{

            respuesta.style.maxHeight =
            respuesta.scrollHeight + "px";

        }

    });

});