const http = require('node:http'); // importing node 'http' module

const server = http.createServer((req, res) => { // creating server & passing back callback func
    // All request handling goes here
    const { method, url } = req;

    if (method === 'GET' && url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Hello World!');
        return;
    }

    if (method === 'GET' && url === '/api/joke') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const responseBody = JSON.stringify({ setup: 'Why was 6 scared of 7?', punchline: 'Because 7 ATE 9!' });
        res.end(responseBody);
    }

    if (method === 'GET' && url === '/api/rollDie') {
        const { pathname, searchParams } = new URL(req.url, 'http://localhost:8080');
        const quantity = parseInt(searchParams.get('quantity'));
        const dieArr = [];
        if (!searchParams) {
            dieArr.push(Math.random())
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const responseBody = JSON.stringify({ rolls: [...dieArr] });
        res.end(responseBody);
    }
});

server.listen(8081, () => { // starting the server to listen for requests
    console.log('Server listening on http://localhost:8081');
    // I was not able to get 8080 to work so used 8081
});