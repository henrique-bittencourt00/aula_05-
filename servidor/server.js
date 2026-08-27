const express = require("express");
const app = express();
const mysql = require("mysql2");
const cors = require("cors");

const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  port: 3307,
  database: "crudereact",
});

app.use(
  cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);

app.use(express.json());

app.get("/listar", (req, res) => {
  const SQL = "SELECT * FROM alunos";
  db.query(SQL, (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao listar alunos" });
    }

    return res.json(result);
  });
});

app.delete("/excluir/:id", (req, res) => {
  const alunoId = req.params.id;
  const SQL = "DELETE FROM alunos WHERE id = ?";

  db.query(SQL, [alunoId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao excluir aluno" });
    }

    // Verifica se realmente deletou algum registro
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Aluno não encontrado" });
    }

    return res.json({ message: "Aluno excluído com sucesso" });
  });
});

app.post("/register", (req, res) => {
  const { nome, idade } = req.body;

  if (!nome || !idade) {
    return res.status(400).json({ error: "Nome e idade são obrigatórios" });
  }

  const SQL = "INSERT INTO alunos (nome, idade) VALUES (?, ?)";
  db.query(SQL, [nome, idade], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao cadastrar aluno" });
    }

    return res.status(201).json({
      message: "Aluno cadastrado com sucesso",
      alunoId: result.insertId,
    });
  });
});

app.put("/editar/:id", (req, res) => {
  const alunoId = req.params.id;
  const { nome, idade } = req.body;

  // Validação para garantir que os dados foram enviados
  if (!nome || !idade) {
    return res.status(400).json({ error: "Nome e idade são obrigatórios para edição" });
  }

  const SQL = "UPDATE alunos SET nome = ?, idade = ? WHERE id = ?";

  db.query(SQL, [nome, idade, alunoId], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ error: "Erro ao editar aluno" });
    }

    // Verifica se o aluno existia para ser atualizado
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Aluno não encontrado" });
    }

    return res.json({ message: "Aluno editado com sucesso" });
  });
});

app.listen(3001, () => {
  console.log("rodando servidor na porta 3001");
});