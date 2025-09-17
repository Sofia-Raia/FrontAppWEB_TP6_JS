const API_URL = "http://localhost:8080/agenda";

//ELIMINAR CONTACTOS
async function eliminar(id) {
    const response = await fetch(`${API_URL}/${id}`,
        { method: "DELETE" }
    );
    let respuesta = confirm("¿Seguro que desea eliminar el contacto?" + id);
    if (respuesta) {
        alert("Se eliminó el contacto!!")
        window.location.reload();//actualiza la pagina.
    }
}

//BUSCAR CONTACTOS
async function buscar() {
    const busqueda = document.getElementById("busqueda").value;
    const response = await fetch(`${API_URL}/buscar?texto=${busqueda}`);
    const contactos = await response.json();
    dibujarContactos(contactos);
}

//LISTAR CONTACTOS
async function listarContactos() {
    const response = await fetch(`${API_URL}`);
    const contactos = await response.json();
    console.log(contactos); //hasta aca me trae los contactos de la bd.
    dibujarContactos(contactos);
}
function dibujarContactos(contactos) {
    const cuerpoDeLaTabla = document.getElementById("tabla");
    let contenido = "";
    contactos.forEach(contacto => {
        contenido += `<tr>
        <td>${contacto.id}</td>
        <td>${contacto.nombre}</td>
        <td>${contacto.apellido}</td>
        <td>${contacto.telefono}</td>
        <td>${contacto.email}</td>
        <td>${contacto.domicilio}</td>
        <td><a href="formularioEditar.html?id=${contacto.id}"><button>editar</button></a>
        <button onclick="eliminar(${contacto.id})">borrar</button></td></tr>`
    });
    cuerpoDeLaTabla.innerHTML = contenido;
}
listarContactos();
