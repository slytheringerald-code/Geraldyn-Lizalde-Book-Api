/**
 * TCP Client
 * Interactive Command Line Interface (CLI) for the Book API.
 * Connects to the TCP server on port 8080.
 */
const net = require('net');
const readline = require('readline');

const PORT = 8080;
const HOST = 'localhost';

const client = new net.Socket();
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

console.log('Conectando al servidor...');

// Initiate TCP connection
client.connect(PORT, HOST, () => {
    console.log('Conectado al Servidor TCP de la API de Libros.');
    // Start the interactive prompt loop
    promptUser();
});

client.on('data', (data) => {
    console.log('\nRespuesta del Servidor:\n' + data.toString());
    promptUser();
});

client.on('close', () => {
    console.log('Conexión cerrada');
    process.exit(0);
});

client.on('error', (err) => {
    console.error('Error de conexión:', err.message);
    process.exit(1);
});

function promptUser() {
    rl.question('\nIngresa comando (GET BOOKS, ADD BOOK, EXIT): ', (answer) => {
        const command = answer.trim().toUpperCase();

        if (command === 'EXIT') {
            client.end();
            rl.close();
        } else if (command === 'ADD BOOK') {
            // Helper for adding a book
            rl.question('Título: ', (title) => {
                rl.question('Autor: ', (author) => {
                    rl.question('Año: ', (year) => {
                        rl.question('Género: ', (genre) => {
                            const bookData = {
                                title: title,
                                author: author,
                                year: parseInt(year),
                                genre: genre
                            };
                            client.write(`ADD BOOK ${JSON.stringify(bookData)}`);
                        });
                    });
                });
            });
        } else if (command === 'ADD AUTHOR') {
            rl.question('Nombre: ', (name) => {
                rl.question('Nacionalidad: ', (nationality) => {
                    const authorData = { name, nationality };
                    client.write(`ADD AUTHOR ${JSON.stringify(authorData)}`);
                });
            });
        } else if (command === 'ADD PUBLISHER') {
            rl.question('Nombre: ', (name) => {
                rl.question('País: ', (country) => {
                    const pubData = { name, country };
                    client.write(`ADD PUBLISHER ${JSON.stringify(pubData)}`);
                });
            });
        } else if (command === 'GET AUTHORS') {
            rl.question('¿Filtrar por (name/nationality)? (Dejar vacío para todos): ', (filterType) => {
                if (!filterType) {
                    client.write('GET AUTHORS');
                } else {
                    rl.question(`Ingresa ${filterType}: `, (value) => {
                        const query = {};
                        query[filterType] = value;
                        client.write(`GET AUTHORS ${JSON.stringify(query)}`);
                    });
                }
            });
        } else {
            // Send raw command for GET BOOKS, HELP, etc.
            client.write(command);
        }
    });
}
