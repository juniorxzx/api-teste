# 🐾 Schedule Pet - API Documentação

## 📚 Documentação Swagger

A documentação interativa da API está disponível em:

### **http://localhost:3000/api/docs**

Execute a API com:

```bash
npm run dev
```

Depois acesse o link acima no seu navegador.

---

## 📋 Arquivos de Documentação

1. **[SWAGGER_DOCUMENTATION.md](./SWAGGER_DOCUMENTATION.md)** - Guia completo de todas as rotas com exemplos
2. **[CHANGES_SUMMARY.md](./CHANGES_SUMMARY.md)** - Resumo das mudanças realizadas

---

## 🔑 Quick Start

### 1. Registrar Usuário

```bash
POST /users/create
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "Senha@123"
}
```

### 2. Fazer Login

```bash
POST /auth/login
{
  "email": "joao@example.com",
  "password": "Senha@123"
}
```

### 3. Criar um Pet (com o token recebido)

```bash
POST /pets
Authorization: Bearer {accessToken}
{
  "name": "Fido",
  "species": "DOG",
  "birthDate": "2020-01-15"
}
```

---

## ✨ Melhorias Realizadas

- ✅ Configuração completa do Swagger/OpenAPI
- ✅ Documentação de todas as 20 rotas
- ✅ Documentação de todos os 10 DTOs
- ✅ Exemplos de request/response em cada rota
- ✅ Remoção de comentários desnecessários (14 removidos)
- ✅ Autenticação JWT integrada
- ✅ Categorização de rotas por tags

---

**Acesse http://localhost:3000/api/docs para explorar a API! 🚀**
