const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const net = require('net'); // Node.js native module for TCP

// Import Data Models
const Book = require('./models/Book');
const Author = require('./models/Author');
const Publisher = require('./models/Publisher');

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const TCP_PORT = 8080;

// --- HTTP Server Middleware ---
app.use(cors()); // Allow cross-origin requests
app.use(express.json()); // Body parser for JSON

// --- HTTP Routes ---
const booksRouter = require('./routes/books');
app.use('/api/books', booksRouter);

// Root Interface
app.get('/', (req, res) => {
    res.send('Bienvenido a la API de Libros (MVC + JSON + TCP)');
});

// --- Start HTTP Server ---
app.listen(PORT, () => {
    console.log(`Servidor HTTP corriendo en el puerto ${PORT}`);
});

// --- TCP Server Implementation ---
const tcpServer = net.createServer((socket) => {
    console.log('Cliente conectado al servidor TCP');

    socket.write('¡Bienvenido al Servidor TCP de la API de Libros!\n');
    socket.write('Comandos disponibles: GET BOOKS, GET AUTHORS, GET PUBLISHERS, HELP\n');
    socket.write('Escribe EXIT para desconectar.\n');

    socket.on('data', (data) => {
        const rawData = data.toString().trim();
        const commandPart = rawData.split(' ')[0].toUpperCase() + (rawData.split(' ')[1] ? ' ' + rawData.split(' ')[1].toUpperCase() : '');

        console.log(`Received raw: ${rawData}`);

        try {
            if (rawData.toUpperCase().startsWith('GET BOOKS')) {
                const books = Book.getAll();
                socket.write(JSON.stringify(books, null, 2) + '\n');
            } else if (rawData.toUpperCase().startsWith('GET AUTHORS')) {
                // Check for filter payload
                const jsonStr = rawData.substring(11).trim(); // remove 'GET AUTHORS'
                if (jsonStr) {
                    try {
                        const query = JSON.parse(jsonStr);
                        const authors = Author.search(query);
                        socket.write(JSON.stringify(authors, null, 2) + '\n');
                    } catch (e) {
                        socket.write('Error: JSON inválido para el filtro GET AUTHORS.\n');
                    }
                } else {
                    const authors = Author.getAll();
                    socket.write(JSON.stringify(authors, null, 2) + '\n');
                }
            } else if (rawData.toUpperCase().startsWith('GET PUBLISHERS')) {
                const publishers = Publisher.getAll();
                socket.write(JSON.stringify(publishers, null, 2) + '\n');
            } else if (rawData.toUpperCase().startsWith('ADD BOOK')) {
                const jsonStr = rawData.substring(8).trim();
                try {
                    const bookData = JSON.parse(jsonStr);
                    if (!bookData.title || !bookData.author || !bookData.year) {
                        socket.write('Error: Faltan título, autor o año. Asegúrate de que las claves estén en minúsculas.\n');
                    } else {
                        const newBook = Book.create(bookData);
                        socket.write('Libro creado exitosamente: ' + JSON.stringify(newBook) + '\n');
                    }
                } catch (e) {
                    socket.write('Error: Formato JSON inválido para ADD BOOK.\n');
                }
            } else if (rawData.toUpperCase().startsWith('ADD AUTHOR')) {
                const jsonStr = rawData.substring(10).trim();
                try {
                    const authorData = JSON.parse(jsonStr);
                    if (!authorData.name || !authorData.nationality) {
                        socket.write('Error: Falta nombre o nacionalidad.\n');
                    } else {
                        const newAuthor = Author.create(authorData);
                        socket.write('Autor creado exitosamente: ' + JSON.stringify(newAuthor) + '\n');
                    }
                } catch (e) {
                    socket.write('Error: Formato JSON inválido para ADD AUTHOR.\n');
                }
            } else if (rawData.toUpperCase().startsWith('ADD PUBLISHER')) {
                const jsonStr = rawData.substring(13).trim();
                try {
                    const pubData = JSON.parse(jsonStr);
                    if (!pubData.name || !pubData.country) {
                        socket.write('Error: Falta nombre o país.\n');
                    } else {
                        const newPub = Publisher.create(pubData);
                        socket.write('Editorial creada exitosamente: ' + JSON.stringify(newPub) + '\n');
                    }
                } catch (e) {
                    socket.write('Error: Formato JSON inválido para ADD PUBLISHER.\n');
                }
            } else if (rawData.toUpperCase() === 'HELP') {
                socket.write('Comandos: GET BOOKS, GET AUTHORS [FILTER], GET PUBLISHERS, ADD BOOK <JSON>, ADD AUTHOR <JSON>, ADD PUBLISHER <JSON>, EXIT\n');
            } else if (rawData.toUpperCase() === 'EXIT') {
                socket.end('¡Adiós!\n');
            } else {
                socket.write('Comando desconocido. Escribe HELP para ver las opciones.\n');
            }
        } catch (err) {
            console.error('TCP Error:', err.message);
            socket.write(`Error procesando comando: ${err.message}\n`);
        }
    });

    socket.on('end', () => {
        console.log('Cliente desconectado');
    });

    socket.on('error', (err) => {
        console.error('Error de socket:', err.message);
    });
});

tcpServer.listen(TCP_PORT, () => {
    console.log(`Servidor TCP escuchando en el puerto ${TCP_PORT}`);
});
