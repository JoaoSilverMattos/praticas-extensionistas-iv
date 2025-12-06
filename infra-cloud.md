# Infraestrutura Cloud – Práticas Extensionistas IV

## Visão Geral
A aplicação utiliza uma arquitetura cliente-servidor, composta por um frontend em HTML, CSS e JavaScript, e um backend desenvolvido em Node.js com Express.

## Backend
O backend expõe uma API REST para autenticação de usuários (cadastro e login), executada em ambiente Node.js.

Durante o desenvolvimento, a aplicação é executada localmente utilizando Nodemon.

## Banco de Dados em Cloud
O banco de dados utilizado é o MongoDB Atlas, um serviço de banco de dados NoSQL hospedado na cloud.

A conexão é realizada por meio de uma string de conexão segura, utilizando usuário e senha configurados no painel do MongoDB Atlas.

## Segurança
As credenciais de acesso ao banco não são expostas diretamente no frontend, sendo utilizadas apenas no backend.

## Justificativa da Escolha
O MongoDB Atlas foi escolhido por ser um serviço em cloud amplamente utilizado, escalável e compatível com aplicações web modernas.
