# 📘 Frontend – Agenda App REST

Esta es la *parte frontend* del proyecto Agenda que se cominca con el **back de Agenda**, donde se consume la API desarrollada en el backend con **Java + Spring Boot**.  
La aplicación permite administrar una agenda de contactos realizando operaciones CRUD sobre la base de datos `restdb`.
Link al back: Raia/tp4SpringBoot_prog3/tree/main/src/main/java/com/example/tp4Spring

---

## 🎯 Funcionalidad del Frontend

El frontend permite:

- Ver todos los ítems de la agenda  
- Buscar un contacto por *ID*  
- Buscar contactos por *nombre o apellido* utilizando LIKE  
- Agregar un nuevo ítem  
- Editar un contacto existente  
- Eliminar contactos  
- Mostrar resultados en pantalla y comunicar el estado de las operaciones

Este proyecto funciona consumiendo una **API REST** previamente levantada desde el backend.

---

## 🛠️ Tecnologías utilizadas

- **JavaScript**
- **HTML5**
- **CSS3**
- Fetch API para las solicitudes HTTP


---

## 📡 Conexión al Backend

El frontend se comunica con la API REST del backend Spring usando los siguientes endpoints:

| Acción | Método | Endpoint |
|-------|--------|----------|
| Obtener todos los contactos | GET | `/agenda` |
| Obtener contacto por ID | GET | `/agenda/{id}` |
| Buscar por nombre/apellido (LIKE) | GET | `/agenda/buscar/{texto}` |
| Crear contacto | POST | `/agenda` |
| Actualizar contacto | PUT | `/agenda/{id}` |
| Eliminar contacto | DELETE | `/agenda/{id}` |

> Asegurate de que la API esté corriendo en tu backend, por ejemplo en:  
> **http://localhost:8080**

---



