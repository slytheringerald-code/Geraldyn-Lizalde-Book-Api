const net = require('net');

const client = new net.Socket();
const PORT = 8080;
const HOST = 'localhost';

console.log('--- Verifying TCP Server ---');

client.connect(PORT, HOST, () => {
    console.log('Connected to TCP Server');

    // Send a sequence of commands
    setTimeout(() => {
        console.log('Sending: GET BOOKS');
        client.write('GET BOOKS');
    }, 1000);

    setTimeout(() => {
        console.log('Sending: GET AUTHORS');
        client.write('GET AUTHORS');
    }, 2000);

    setTimeout(() => {
        console.log('Sending: EXIT');
        client.write('EXIT');
    }, 3000);
});

client.on('data', (data) => {
    console.log('Received: ' + data.toString());
});

client.on('close', () => {
    console.log('Connection closed');
});

client.on('error', (err) => {
    console.error('Connection error:', err.message);
});
