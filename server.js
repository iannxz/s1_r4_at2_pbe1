  const express = require("express");
  const app = express();
  const PORT = 8081;

  app.use(express.json());

  // post soma
  app.post("/soma/:num1/:num2/:num3", (req, res) => {
    if (isNaN(req.params.num1) || isNaN(req.params.num2)|| isNaN(req.params.num3  )) {
    return res.status(400).send("digite um numero valido nos dois parametros");
  } else {
    try {
      const num1 = Number(req.params.num1);
      const num2 = Number(req.params.num2);
      const num3 = Number(req.params.num2);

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
