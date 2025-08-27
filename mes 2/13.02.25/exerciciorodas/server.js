const http = require('http');

const server = http.createServer((req, res) => {
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Bem-vindo ao meu servidor Node.Js');
    }
    else if (req.url === '/clientes') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('clientes');
    }
    else if (req.url === '/fornecedores') {
        res.writeHead(200, { 'Content-type': 'text/plain' });
        res.end('fornecedores.');
    }
    else if (req.url === '/produtos') {
        res.writeHead(200, { 'Content-type': 'text/plain' });
        res.end('produtos.');
    }
    else if (req.url === '/vendas') {
        res.writeHead(200, { 'Content-type': 'text/plain' });
        res.end('vendas.');
    }
    else if (req.url === '/vendedores') {
        res.writeHead(200, { 'Content-type': 'text/plain' });
        res.end('vendedores.');
    }
    else {
        res.writeHead(404, { 'Content-type': 'text/plain' });
        res.end('Rota não encontrada!');
    }
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});