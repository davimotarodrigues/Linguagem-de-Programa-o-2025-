// importando os módulos necessários do Node.JS
const fs = require('fs');   // módulo para manipulação do arquivos
const path = require('path');   // módulo para manipulação de caminhos
const express = require('express'); // módulo para criação de servidores web

// criando uma instância do servidor web usando o express
const app = express();

// configurando a porta em que o servidor irá escutar
const port = 3000;

// caminho do arquivo JSON que contém os dados dos carros
const carrosPath = path.join(__dirname, 'carros_classicos.json');

// lendo e convertendo os dados do arquivo JSON em um objeto JavaScript
const carrosData = fs.readFileSync(carrosPath, 'utf-8');
const carros = JSON.parse(carrosData);

// função para buscar um carro especifico pelo nome
function buscarCarroPorNome(nome) {
    // utilizando o método 'find' para procurar um carro
    // com o nome correspondente no array
    return carros.find(carro =>
        carro.nome.toLowerCase() === nome.toLowerCase());
}

// rota para buscar e exibir um carro pelo nome
app.get('/buscar-carro/:nome', (req, res) => {
    // obtendo o nome do carro a ser buscado a partir dos parâmetros da URL
    const nomeDoCarroBuscado = req.params.nome;

    // chamando a função para buscar o carro pelo nome
    const carroEncontrado = buscarCarroPorNome(nomeDoCarroBuscado);

    // verificando se o carro foi encontrado
    if (carroEncontrado) {
        // enviando uma resposta HTML formatada com os dados do carro encontrado
        res.send(`<h1>Carro encontrado:</h1><pre>
        ${JSON.stringify(carroEncontrado, null, 2)}</pre>}`);
    } else {
        // enviando uma resposta indicando que o carro não foi encontrado
        res.send('<h1>Carro não encontrado.</h1>');
    }
});

// inciar o servidor e escutar na porta especificada
app.listen(port, () => {
    console.log(`Servidor iniciando em http://localhost:${port}`);
});