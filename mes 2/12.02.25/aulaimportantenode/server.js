const http = require('http');

const server = http.createServer((req, res) => {
    // rota principal
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Bem-vindo ao meu servidor Node.Js');
    }
    // rota para pagina do aluno
    else if (req.url === '/aluno') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('ALUNOS');
    }
    // rota para página professor
    else if (req.url === '/professor') {
        res.writeHead(200, { 'Content-type': 'text/plain' });
        res.end('PROFESSORES.');
    }
    // rota nao encontrada
    else {
        res.writeHead(404, { 'Content-type': 'text/plain' });
        res.end('Rota não encontrada!');
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});