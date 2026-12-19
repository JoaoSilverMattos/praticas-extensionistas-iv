<h1 align="center">🔐 App de Cadastro e Login</h1>

<p align="center">
  Aplicação cliente-servidor com cadastro e login de usuários, front-end instalável (PWA) e banco de dados na nuvem com <b>MongoDB Atlas</b>.<br>
  Projeto da disciplina <b>Práticas Extensionistas IV</b>, curso de Análise e Desenvolvimento de Sistemas.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E" alt="JavaScript"/>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5"/>
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express"/>
  <img src="https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB Atlas"/>
</p>

---

## 🧱 Arquitetura

```text
Navegador (HTML, CSS, JS, PWA)
        │  fetch JSON
        ▼
API REST: Node.js + Express  (/api/auth/register, /api/auth/login)
        │  Mongoose
        ▼
MongoDB Atlas (banco NoSQL na nuvem)
```

| Parte | Arquivos |
|---|---|
| Front-end | `index.html` (cadastro), `login.html`, `script.js`, `login.js`, `manifest.json` |
| Back-end | `backend/src/server.js`, `routes/auth.routes.js`, `models/User.js`, `config/db.js` |
| Infraestrutura | [infra-cloud.md](infra-cloud.md) |

## ▶️ Como rodar

Requisito: Node.js 20.6 ou mais recente.

```bash
cd backend
cp .env.example .env      # coloque sua string de conexão do MongoDB Atlas
npm install
npm run dev               # http://localhost:3000
```

Depois, abra o `index.html` no navegador.

## 🔒 Segurança

- A string de conexão do banco fica só no back-end, na variável de ambiente `MONGODB_URI`, e o `.env` não vai para o repositório.

## 🚀 Próximos passos

- Guardar as senhas com hash (bcrypt) em vez de texto puro.
- Devolver um token (JWT) no login e não retornar os dados completos do usuário.
- Validar os campos de entrada no back-end.

---

<p align="center">Feito por <a href="https://github.com/JoaoSilverMattos">João de Mattos</a> · Análise e Desenvolvimento de Sistemas</p>
