const net = require('net');

const PORT = 8080;
const HOST = 'localhost';

function sendCommand(command) {
    return new Promise((resolve, reject) => {
        const client = new net.Socket();
        let received = '';

        client.connect(PORT, HOST, () => {
            // Wait slightly for greeting
            setTimeout(() => {
                client.write(command);
            }, 100);
        });

        client.on('data', (data) => {
            received += data.toString();
        });

        client.on('error', (err) => reject(err));

        // Wait for response
        setTimeout(() => {
            client.end();
            resolve(received);
        }, 1000);
    });
}

async function verify() {
    console.log('--- Verifying Expanded Features ---');
    try {
        // 1. Add Author
        const newAuthor = { name: "Verification Author", nationality: "TestLand" };
        const addAuthorRes = await sendCommand(`ADD AUTHOR ${JSON.stringify(newAuthor)}`);
        console.log('ADD AUTHOR Output includes success:', addAuthorRes.includes('Author created successfully'));

        // 2. Add Publisher
        const newPub = { name: "Verification Pub", country: "TestCountry" };
        const addPubRes = await sendCommand(`ADD PUBLISHER ${JSON.stringify(newPub)}`);
        console.log('ADD PUBLISHER Output includes success:', addPubRes.includes('Publisher created successfully'));

        // 3. Get Authors (All)
        const allAuthors = await sendCommand('GET AUTHORS');
        const jsonMatch = allAuthors.match(/\[.*\]/s);
        if (jsonMatch) {
            const authors = JSON.parse(jsonMatch[0]);
            console.log('GET AUTHORS (All) Length:', authors.length);
        } else {
            console.log('GET AUTHORS Failed to find JSON');
        }

        // 4. Get Authors (Filtered)
        const filter = { nationality: "TestLand" };
        const filteredAuthors = await sendCommand(`GET AUTHORS ${JSON.stringify(filter)}`);
        const jsonMatchFiltered = filteredAuthors.match(/\[.*\]/s);
        if (jsonMatchFiltered) {
            const authors = JSON.parse(jsonMatchFiltered[0]);
            const found = authors.find(a => a.name === "Verification Author");
            console.log('GET AUTHORS (Filtered) Match:', !!found);
        } else {
            console.log('GET AUTHORS (Filtered) Failed to find JSON');
        }

    } catch (err) {
        console.error('Verification Failed:', err);
    }
}

verify();
