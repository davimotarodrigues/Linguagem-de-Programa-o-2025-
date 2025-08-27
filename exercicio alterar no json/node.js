const fs = require('fs');
const path = require('path');
const express = require('express');
const app = express();
const port = 3001;
const produtosPath = path.join(__dirname, 'produtos.json');
// Middleware para parsing do corpo das requisições
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// Função para salvar os dados atualizados no arquivo JSON
function salvarDados(produtos) {
    fs.writeFileSync(produtosPath, JSON.stringify(produtos, null, 2));
}
// Rota para exibir o formulário HTML para atualizar o preço do produto
app.get('/atualizar-preco', (req, res) => {
    res.sendFile(path.join(__dirname, 'atualizarpreco.html'));
});
// Rota para processar a requisição POST do formulário e atualizar o preço do
produto
app.post('/atualizar-preco', (req, res) => {
    const { nome, novoPreco } = req.body;
    // Lendo os dados do arquivo JSON
    let produtosData = fs.readFileSync(produtosPath, 'utf-8');
    let produtos = JSON.parse(produtosData);
    // Procurando o produto pelo nome
    const produtoIndex = produtos.findIndex(produto =>
        produto.nome.toLowerCase() ===
        nome.toLowerCase());
    // Verificando se o produto existe
    if (produtoIndex === -1) {
        res.send('<h1>Produto não encontrado.</h1>');
        return;
    }
    // Atualizando o preço do produto
    produtos[produtoIndex].preço = parseFloat(novoPreco);
    // Salvando os dados atualizados no arquivo JSON
    salvarDados(produtos);
    // Enviando uma resposta indicando que os dados foram atualizados com
    sucesso
    res.send('<h1>Preço do produto atualizado com sucesso!</h1>');
});
// Iniciar o servidor e escutar na porta especificada
app.listen(port, () => {
    console.log(`Servidor iniciado em http://localhost:${port}`);
});