const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ statusCode: res.statusCode, body: JSON.parse(body || '{}') }));
        });
        req.on('error', reject);
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function verify() {
    console.log('Verifying API...');

    // 1. Create a Book
    const newBook = {
        title: 'Test Book',
        author: 'Test Author',
        year: 2024,
        genre: 'Testing'
    };

    try {
        const createRes = await request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/books',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, newBook);

        console.log('Create Book Status:', createRes.statusCode);
        if (createRes.statusCode !== 201) {
            console.error('Failed to create book:', createRes.body);
        } else {
            console.log('Created Book:', createRes.body);
        }

        // 2. Get All Books
        const getRes = await request({
            hostname: 'localhost',
            port: 5000,
            path: '/api/books',
            method: 'GET'
        });

        console.log('Get Books Status:', getRes.statusCode);
        console.log('Books List:', getRes.body);

    } catch (err) {
        console.error('Verification failed:', err);
    }
}

// Give server a moment to start if run immediately
setTimeout(verify, 2000);
