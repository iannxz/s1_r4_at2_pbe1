const express = require("express");
const app = express();
const PORT = 8081;

app.use(express.json());

// post informações
app.post("/informacoes", (req, res) => {
  try {
    const { nome, idade, time } = req.body.informacoes;
    if (!nome || !idade || !time) {
      return res.status(400).json({
        message: "preencha todos os campos",
      });
    }
    console.log(`Olá, ${nome}! Você tem ${idade} anos e torce para o ${time}!`);

    res.status(201).json({
      message: "Dados recebidos com sucesso no servidor",
      informacoes: { nome, idade, time },
    });

    // erro solicitação
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Ocorreu um erro ao processar a solicitação",
      errorMessage: error.message,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor respondendo em: http://localhost:${PORT}`);
});
