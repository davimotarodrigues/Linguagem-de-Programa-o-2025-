const http = require('http');

const hostname = '127.1.1.1';
const port = 3005;

const meuServidor = http.createServer((req, res) => {
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');

    res.end('Este é o server node da FIAP School. Em breve novos serviços estarão disponíveis aqui!\n')
})

meuServidor.listen(port, hostname, () => {
    console.log(`Bem vindo ao server node http://${hostname}:${port}/`)
});