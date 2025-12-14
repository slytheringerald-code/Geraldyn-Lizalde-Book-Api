Proyecto API de Libros

Aplicación Node.js que consta de una API HTTP (patrón MVC) y un Servidor TCP para gestionar Libros, Autores y Editoriales. Utiliza archivos JSON locales para la persistencia de datos.

🚀 Configuración e Instalación

Requisitos Previos: tener Node.js instalado.

Instalación:
Abre una terminal en la raíz del proyecto y ejecuta:

npm install


Esto instalará las dependencias necesarias como express, cors, dotenv y uuid.

Configuración:

El servidor usa el puerto 5000 para HTTP y 8080 para TCP por defecto.

Puedes crear un archivo .env para personalizar el puerto HTTP:

PORT=5000


🏃 Detalles de Implementación

API HTTP: Construida con Express.js, siguiendo la arquitectura MVC (Modelo-Vista-Controlador).

Servidor TCP: Construido con el módulo nativo net de Node.js.

Persistencia: Los datos se almacenan en data/books.json, data/authors.json y data/publishers.json. No se requiere una base de datos externa.

🖥️ Cómo Ejecutar

Iniciar el Servidor

Para ejecutar el servidor (inicia los servicios HTTP y TCP):

npm run dev


(Utiliza nodemon para la recarga en caliente)

O para producción:

npm start


Iniciar el Cliente TCP

Para interactuar con el servidor TCP usando la interfaz de línea de comandos interactiva:

node client.js


📡 Comandos TCP

Puedes conectarte usando el client.js proporcionado o cualquier cliente TCP (como Telnet o Netcat).

Comando

Descripción

Ejemplo / Carga útil

GET BOOKS

Listar todos los libros

GET BOOKS

GET AUTHORS

Listar todos los autores

GET AUTHORS

GET AUTHORS {filter}

Buscar autores

GET AUTHORS {"name":"Gabriel"}

GET PUBLISHERS

Listar todas las editoriales

GET PUBLISHERS

ADD BOOK

Agregar un nuevo libro

ADD BOOK {"title":"100 Years","author":"Gabo","year":1967,"genre":"Novel"}

ADD AUTHOR

Agregar un nuevo autor

ADD AUTHOR {"name":"Gabriel G. Marquez","nationality":"Colombian"}

ADD PUBLISHER

Agregar una nueva editorial

ADD PUBLISHER {"name":"Penguin","country":"USA"}

HELP

Mostrar menú de ayuda

HELP

EXIT

Cerrar conexión

EXIT

Ejemplo de Interacción

Solicitud:

ADD AUTHOR {"name":"J.K. Rowling", "nationality":"British"}


Respuesta:

Author created successfully: {
  "id": "uuid-v4-string...",
  "name": "J.K. Rowling",
  "nationality": "British"
}


📂 Estructura del Proyecto

server.js: Punto de entrada principal. Configuración de los servidores HTTP y TCP.

client.js: Script interactivo del cliente TCP.

models/: Lógica para la manipulación de datos (CRUD) con archivos JSON.

controllers/: Maneja la lógica de las solicitudes HTTP.

routes/: Define los endpoints de la API HTTP.

data/: Almacenamiento de archivos de datos JSON.
