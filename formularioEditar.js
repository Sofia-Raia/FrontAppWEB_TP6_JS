const API_URL = "http://localhost:8080/agenda";

// Obtener la URL actual
const params = new URLSearchParams(window.location.search);

// Obtener valor por nombre de parámetro
const id = params.get("id");

//ACTUALIZAR CONTACTOS
async function actualizarContacto() {
    const contacto = {};
    contacto.nombre = document.getElementById("nombre").value;
    contacto.apellido = document.getElementById("apellido").value;
    contacto.telefono = document.getElementById("telefono").value;
    contacto.email = document.getElementById("email").value;
    contacto.domicilio = document.getElementById("domicilio").value;
    const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contacto)//convierte un objeto js a json. (hace validaciones)
    });
    alert("Se actualizó el contacto exitosamente!!!");
}

//BUSCAR CONTACTO POR ID
async function buscarXid() {
    
    const response = await fetch(`${API_URL}/${id}`);
    const contacto = await response.json();
    //lleno el formulario, para solo cambiar los campos necesarios.
    document.getElementById("nombre").value = contacto.nombre;
    document.getElementById("apellido").value = contacto.apellido;
    document.getElementById("telefono").value = contacto.telefono;
    document.getElementById("email").value = contacto.email;
    document.getElementById("domicilio").value = contacto.domicilio;

}
buscarXid();