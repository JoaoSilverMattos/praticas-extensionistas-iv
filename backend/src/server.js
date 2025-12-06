const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth.routes");


const app = express();

// middlewares
app.use(cors());
app.use(express.json());



// conexão com banco
connectDB();

app.use("/api/auth", authRoutes);

// rota de teste
app.get("/", (req, res) => {
  res.send("API rodando ✅");
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
