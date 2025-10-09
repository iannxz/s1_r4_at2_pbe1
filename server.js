ex3
  const express = require("express");
  const app = express();
  const PORT = 8081;

  app.use(express.json());

  // post login
  app.post("/login", (req, res) => {
    try {
    const user = req.query.user;
    const password = req.query.password;
 if (user === "admin" && password === "1234") {
    
      res.status(200).json({
        message: `login bem sucedido!`,
      });
    } else {

      res.status(401).json({
        message: "Credenciais inválidas.",
        login: {user}
      });
    }
  

      res.status(201).json({
        message: "Dados recebidos com sucesso no servidor",
        resultado: {user}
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
