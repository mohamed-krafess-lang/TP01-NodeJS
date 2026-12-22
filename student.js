
const http = require('http');

const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Amrani', prenom: 'Youssef', filiere: 'DEV' },
    { id: 3, nom: 'Bennani', prenom: 'Salma', filiere: 'DEV' },
    { id: 4, nom: 'Karimi', prenom: 'Omar', filiere: 'DEV' },
    { id: 5, nom: 'Idrissi', prenom: 'Nadia', filiere: 'DEV' }
];

const server = http.createServer((req, res) => {

    if (req.url === '/' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Bienvenue dans notre Student API');
    }

    
    else if (req.url === '/students' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(students));
    }

    else if (req.url === '/about' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Student API - Application de gestion des étudiants');
    }

    else if (req.url === '/health' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({
            status: 'OK',
            message: 'Server is running'
        }));
    }
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('404 - Page Not Found');
    }

});

server.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});
