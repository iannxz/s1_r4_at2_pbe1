ex2  

const express = require("express");
  const app = express();
  const PORT = 8081;

  app.use(express.json());

  // post soma
  app.post("/soma/", (req, res) => {
    if (isNaN(req.body.num1) || isNaN(req.body.num2)|| isNaN(req.body.num3  )) {
    return res.status(400).send("digite um numero valido nos dois parametros");
  } else {
    try {
      const num1 = Number(req.body.num1);
      const num2 = Number(req.body.num2);
      const num3 = Number(req.body.num3);

      const resultado = num1 + num2 + num3;
      
      console.log(`${resultado}`);

      res.status(201).json({
        message: "Dados recebidos com sucesso no servidor",
        soma: { num1, num2, num3 },
        resultado: {resultado}
      });

      // erro solicitação
    } catch (error) {
      console.error(error);
      res.status(500).json({
        message: "Ocorreu um erro ao processar a solicitação",
        errorMessage: error.message,
      });
    }
  }});

  app.listen(PORT, () => {
    console.log(`Servidor respondendo em: http://localhost:${PORT}`);
  });
