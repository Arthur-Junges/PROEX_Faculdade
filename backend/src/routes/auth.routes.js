const express = require("express");
const bcrypt = require("bcryptjs");
const supabase = require("../config/supabase");

const router = express.Router();

const TABLE = "usuarios";

// POST /api/auth/cadastro
router.post("/cadastro", async (req, res) => {
  try {
    const { nome, email, telefone, senha } = req.body;

    if (!nome || !email || !senha) {
      return res
        .status(400)
        .json({ error: "Nome, e-mail e senha são obrigatórios" });
    }
    if (senha.length < 8) {
      return res
        .status(400)
        .json({ error: "A senha deve ter no mínimo 8 caracteres" });
    }

    const { data: existente } = await supabase
      .from(TABLE)
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existente) {
      return res.status(409).json({ error: "E-mail já cadastrado" });
    }

    const senhaHash = await bcrypt.hash(senha, 10);

    const { data, error } = await supabase
      .from(TABLE)
      .insert({
        nome,
        email,
        telefone: telefone || null,
        senha_hash: senhaHash,
      })
      .select("id, nome, email, telefone, criado_em")
      .single();

    if (error) throw error;

    res
      .status(201)
      .json({ message: "Conta criada com sucesso!", usuario: data });
  } catch (err) {
    console.error("Erro no cadastro:", err);
    res.status(500).json({ error: "Erro ao criar conta" });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({ error: "E-mail e senha são obrigatórios" });
    }

    const { data: usuario, error } = await supabase
      .from(TABLE)
      .select("id, nome, email, telefone, senha_hash")
      .eq("email", email)
      .maybeSingle();

    if (error) throw error;

    if (!usuario) {
      return res.status(401).json({ error: "E-mail ou senha incorretos" });
    }

    const senhaOk = await bcrypt.compare(senha, usuario.senha_hash);
    if (!senhaOk) {
      return res.status(401).json({ error: "E-mail ou senha incorretos" });
    }

    delete usuario.senha_hash;

    res.json({ message: "Login realizado com sucesso!", usuario });
  } catch (err) {
    console.error("Erro no login:", err);
    res.status(500).json({ error: "Erro ao fazer login" });
  }
});

/**
 * GET /api/auth/usuarios/:id — busca um usuário pelo id
 */
router.get("/usuarios/:id", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from(TABLE)
      .select("id, nome, email, telefone, criado_em")
      .eq("id", req.params.id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return res.status(404).json({ error: "Usuário não encontrado" });

    res.json(data);
  } catch (err) {
    console.error("Erro ao buscar usuário:", err);
    res.status(500).json({ error: "Erro ao buscar usuário" });
  }
});

module.exports = router;
