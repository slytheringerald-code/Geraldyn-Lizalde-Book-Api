const net = require('net');
const Book = require('./models/Book');

const PORT = 8080;
const HOST = 'localhost';

function testAddBook() {
    return new Promise((resolve, reject) => {
        const client = new net.Socket();

        const newBook = {
            title: "TCP Integration Book",
            author: "Automated Tester",
            year: 2025,
            genre: "Integration Test"
        };

        console.log('Connecting to TCP Server...');
        client.connect(PORT, HOST, () => {
            console.log('Sending ADD BOOK command...');
            client.write(`ADD BOOK ${JSON.stringify(newBook)}`);
        });

        client.on('data', (data) => {
            console.log('Received:', data.toString());
            if (data.toString().includes('successfully')) {
                client.end();
                resolve();
            } else {
                client.end();
                reject(new Error('Failed to add book via TCP'));
            }
        });

        client.on('error', (err) => reject(err));
    });
}

async function verify() {
    console.log('--- Full TCP Verification ---');
    try {
        await testAddBook();

        console.log('Verifying persistence...');
        // Wait a small moment for fs write
        setTimeout(() => {
            const books = Book.getAll();
            const found = books.find(b => b.title === "TCP Integration Book");

            if (found) {
                console.log('SUCCESS: Book found in persistent storage:', found);
            } else {
                console.error('FAILURE: Book not found in storage.');
            }
        }, 1000);

    } catch (err) {
        console.error('Verification Failed:', err);
    }
}

verify();
