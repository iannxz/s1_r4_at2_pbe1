  const express = require("express");
  const app = express();
  const PORT = 8081;

  app.use(express.json());

  // post login
  app.post("/login/:user/:password", (req, res) => {
    try {
      const user = (req.body.user);
      const password = (req.body.password);
 if (user === "admin" && password === "1234") {
    
      res.status(200).json({
        message: `Login bem-sucedido! Bem-vindo, ${user}!`,
      });
    } else {

      res.status(401).json({
        message: "Credenciais inválidas.",
        usuarioInformado: user,
      });
    }
      console.log(`${user}`);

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
