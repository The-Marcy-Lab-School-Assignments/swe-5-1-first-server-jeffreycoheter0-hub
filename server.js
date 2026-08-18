const http = require('node:http'); // importing node 'http' module

const server = http.createServer((req, res) => { // creating server & passing back callback func
    // All request handling goes here
    const { method, url } = req;

    console.log(`${method} ${url} ${new Date().toISOString()}`);

    if (method === 'GET' && url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Hello World!');
        return;
    }

    if (method === 'GET' && url === '/api/joke') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const responseBody = JSON.stringify({ setup: 'Why was 6 scared of 7?', punchline: 'Because 7 ATE 9!' });
        res.end(responseBody);
        return;
    }

    if (method === 'GET' && url.startsWith('/api/rollDie')) {
        const { searchParams } = new URL(req.url, 'http://localhost:8080');
        let quantity = parseInt(searchParams.get('quantity'));
        if (!Number.isInteger(quantity) || quantity < 1) {
            quantity = 1;
        }
        const dieArr = [];
        for (let i = 0; i < quantity; i++) {
            dieArr.push(Math.floor(Math.random() * 6) + 1);
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const responseBody = JSON.stringify({ rolls: dieArr });
        res.end(responseBody);
        return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found' }));
    return;
});

server.listen(8080, () => { // starting the server to listen for requests
    console.log('Server listening on http://localhost:8080');
});