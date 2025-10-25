document.getElementById("pagina-emergente").addEventListener("click", iniciarSesion);
document.getElementById("btn-registrarse").addEventListener("click", register);
window.addEventListener("resize", anchoPagina);

//Declarando variables
var contenedor_login_register = document.querySelector(".contenedor__login-register");
var formulario_login = document.querySelector(".formulario-login");
var formulario_register = document.querySelector(".formulario-register");
var caja_trasera_login = document.querySelector(".caja-trasera-login");
var caja_trasera_register = document.querySelector(".caja-trasera-register");

function anchoPagina(){
    if(window.innerWidth > 850){
        caja_trasera_login.style.display ="block";
        caja_trasera_register.style.display = "block";
    }else{
        caja_trasera_register.style.display = "block";
        caja_trasera_register.style.opacity = "1";
        caja_trasera_login.style.display = "none";
        // formulario_login.style.display = "block";
        formulario_register.style.display ="none";
        contenedor_login_register.style.left = "0px";
    }
}

anchoPagina();

function iniciarSesion(){
    if (window.innerWidth > 850){
        formulario_register.style.display ="none";
        contenedor_login_register.style.left = "10px";
        formulario_login.style.display = "block";
        caja_trasera_register.style.opacity ="1";
        caja_trasera_login.style.opacity = "0";
    }else{
        formulario_register.style.display ="none";
        contenedor_login_register.style.left = "10px";
        formulario_login.style.display = "block";
        caja_trasera_register.style.display ="block";
        caja_trasera_login.style.display = "none";
    }
    
}

function register(){
    if(window.innerWidth > 850){
        formulario_register.style.display ="block";
        contenedor_login_register.style.left = "410px";
        formulario_login.style.display = "none";
        caja_trasera_register.style.opacity ="0";
        caja_trasera_login.style.opacity = "1";
    }else{
        formulario_register.style.display ="block";
        contenedor_login_register.style.left = "0px";
        // formulario_login.style.display = "none";
        caja_trasera_register.style.display ="none";
        caja_trasera_login.style.display = "block";
        caja_trasera_login.style.opacity = "1";
    }
}

document.getElementById('register').addEventListener('submit', async (event) => {
    event.preventDefault();

const username = document.getElementById('username').value;
const email = document.getElementById('email').value;
const password = document.getElementById('password').value;

if (!username || !email || !password){
    Swal.fire({
        title: "Campos requeridos",
        text : "Por favor, completa los campos",
        icon: "Warnign"
    });
    return;
}

try {
    
    // Enviar la solicitud `POST` al backend
    const response = await fetch('http://localhost:3000/register', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ username, password, email })
    });

    const data = await response.json();
    document.getElementById('responseMessage').textContent = data.message;

    if (response.ok) {
        Swal.fire({
            title: "Enhorabuena!",
            text: "Has sido registrado exitosamente",
            icon: "success"
        })
        } else {Swal.fire({
            text: "El usuario ya existe"
        });


    }
} catch (err) {
    console.error('Error:', err);
}})

// const usuarioSchema = new mongoose.Schema({
//     email: {
//         type: String,
//         required: true, 
//         uniqued: true
//     }
// })