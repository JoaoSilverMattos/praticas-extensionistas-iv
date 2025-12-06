const express = require("express");
const User = require("../models/User");

const router = express.Router();

// CADASTRO
router.post("/register", async (req, res) => {
  try {
    const { nome, email, senha } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: "Usuário já existe" });
    }

    const user = await User.create({ nome, email, senha });
    res.status(201).json({ message: "Usuário criado com sucesso", user });
  } catch (error) {
    res.status(500).json({ message: "Erro no cadastro" });
  }
});

// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    const user = await User.findOne({ email, senha });
    if (!user) {
      return res.status(401).json({ message: "Email ou senha inválidos" });
    }

    res.json({ message: "Login realizado com sucesso", user });
  } catch (error) {
    res.status(500).json({ message: "Erro no login" });
  }
});

module.exports = router;
