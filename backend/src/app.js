const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/auth.routes");

const app = express();

app.use(cors());
app.use(express.json());

// rotas
app.use("/api/auth", authRoutes);

// rota de teste
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Backend BookMe rodando " });
});

// 404 para rotas de API
app.use("/api", (req, res) => {
  res.status(404).json({ error: "Rota não encontrada" });
});

// tratamento de erros
app.use((err, req, res, next) => {
  console.error("Erro:", err);
  res.status(500).json({ error: "Erro interno no servidor" });
});

module.exports = app;
