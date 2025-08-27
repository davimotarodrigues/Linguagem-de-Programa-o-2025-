// Importando o módulo HTTP
const http = require('http');

//Configurando as infos do server
const hostname = '127.0.0.1';
const port = 3000;

//Criando server usando uma função com nome diferente
const meuServidor = http.createServer((req, res) => {
    // Configurando o header da resposta
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');

    //Enviando uma mensagem como resposta
    res.end('Bem vindo ao meu server de Node!\n')
})

//Iniciando o server e escutando na porta especifica
meuServidor.listen(port, hostname, () => {
    console.log(`Server rodando em http://${hostname}:${port}/`)
});