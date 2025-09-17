const API_URL = "http://localhost:8080/agenda";

//CREAR CONTACTO
async function crearContacto(){
    const contacto={};
    contacto.nombre= document.getElementById("nombre").value;
    contacto.apellido= document.getElementById("apellido").value;
    contacto.telefono= document.getElementById("telefono").value;
    contacto.email= document.getElementById("email").value;
    contacto.domicilio= document.getElementById("domicilio").value;
    const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contacto)//convierte un objeto js a json. (hace validaciones)
    });
    alert("Se guardo el contacto exitosamente!!!");
    window.location.href = "index.html";//actualiza la pagina al index.
}