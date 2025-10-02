const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());


app.post('/produtos', (req, res) => {
  try {
    // forma 1 - desestruturação
    // const {id, descricao, valor} = req.body.dadosProdutos;
    // const {nome, cpf} = req
    
    
    // // forma 2 = desestruturação
    // const { dadosProdutos, dadosCliente } = req.body;


      
    // forma 3 = desestruturação
    const { dadosProdutos:{id, descricao, valor}, dadosCliente:{nome, cpf} = req.body.dadosProdutos;

    console.log(id, descricao, valor);
    console.log(nome, cpf);

  

console.log(id, descricao, valor);
res.status(201).json({ result: `dados recebidos com sucesso no servidor` });

  } catch (error) {
console.error(error);
res.status(500).json({ message: 'ocorreu um erro ao processar a solicitação', errorMessage: error.message })
}
})

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
}); 