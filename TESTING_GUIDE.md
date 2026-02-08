# 🧪 Guia de Testes - Schedule Pet API

## 1️⃣ **OPÇÃO MAIS FÁCIL - Usar o Swagger UI**

### Passo 1: Iniciar a API

```bash
npm run dev
```

### Passo 2: Acessar o Swagger

Abra no navegador:

```
http://localhost:3000/api/docs
```

### Passo 3: Testar as rotas

1. Clique em qualquer rota (ex: `POST /auth/login`)
2. Clique no botão **"Try it out"**
3. Preencha o formulário com os dados
4. Clique em **"Execute"**
5. Veja a resposta em tempo real

---

## 2️⃣ **Teste Completo - Fluxo de Uso**

### **PASSO 1: Criar um Usuário**

**Rota:** `POST /users/create`

No Swagger UI:

1. Procure por **"POST /users/create"** na seção **Users**
2. Clique **"Try it out"**
3. Preencha o body:

```json
{
  "name": "João Silva",
  "email": "joao@email.com",
  "password": "Senha@123"
}
```

4. Clique **"Execute"**

**Resposta esperada (201):**

```json
{
  "id": "uuid-aqui",
  "name": "João Silva",
  "email": "joao@email.com",
  "role": "USER",
  "createdAt": "2026-02-08T12:00:00Z",
  "updatedAt": "2026-02-08T12:00:00Z"
}
```

---

### **PASSO 2: Fazer Login**

**Rota:** `POST /auth/login`

1. Procure **"POST /auth/login"** na seção **Auth**
2. Clique **"Try it out"**
3. Preencha com os mesmos dados:

```json
{
  "email": "joao@email.com",
  "password": "Senha@123"
}
```

4. Clique **"Execute"**

**Resposta esperada (200):**

```json
{
  "user": {
    "id": "uuid-aqui",
    "name": "João Silva",
    "email": "joao@email.com",
    "role": "USER"
  },
  "tokens": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ..."
  }
}
```

**⚠️ IMPORTANTE:** Copie o `accessToken`! Você vai precisar dele.

---

### **PASSO 3: Copiar o Token para Usar em Rotas Autenticadas**

1. Clique no botão **🔒 Authorize** (canto superior direito do Swagger)
2. Cole o `accessToken` assim:

```
Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. Clique **"Authorize"**
4. Clique **"Close"**

Agora todos os testes com rotas autenticadas funcionarão! ✅

---

### **PASSO 4: Criar um Pet**

**Rota:** `POST /pets`

1. Procure **"POST /pets"** na seção **Pets**
2. Clique **"Try it out"**
3. Preencha o body:

```json
{
  "name": "Fido",
  "species": "DOG",
  "birthDate": "2020-01-15",
  "breed": "Labrador",
  "gender": "MALE",
  "weight": 30,
  "notes": "Muito ativo"
}
```

4. Clique **"Execute"**

**Resposta esperada (201):**

```json
{
  "message": "Pet adicionado com sucesso!",
  "data": [
    {
      "id": "pet-uuid-aqui",
      "name": "Fido",
      "species": "DOG",
      "birthDate": "2020-01-15",
      "breed": "Labrador",
      "gender": "MALE",
      "weight": 30,
      "ownerId": "seu-user-uuid"
    }
  ]
}
```

---

### **PASSO 5: Criar uma Raça (se não existir)**

**Rota:** `POST /breeds`

1. Procure **"POST /breeds"** na seção **Breeds**
2. Clique **"Try it out"**
3. Preencha:

```json
{
  "name": "Poodle",
  "species": "DOG"
}
```

4. Clique **"Execute"**

---

### **PASSO 6: Promover a Shop Owner (Opcional)**

Se quiser testar funcionalidades de pet shop:

**Rota:** `PATCH /users/upgrade-partner`

1. Procure **"PATCH /users/upgrade-partner"** na seção **Users**
2. Clique **"Try it out"**
3. Nenhum body necessário (deixe vazio)
4. Clique **"Execute"**

**Resposta esperada (200):**

```json
{
  "message": "Parabéns! Agora você é um parceiro e pode cadastrar seu PetShop."
}
```

---

### **PASSO 7: Criar um Pet Shop**

**Rota:** `POST /petshops`

1. Procure **"POST /petshops"** na seção **PetShops**
2. Clique **"Try it out"**
3. Preencha:

```json
{
  "name": "Pet Shop Feliz",
  "description": "Melhor pet shop da região",
  "address": "Avenida Paulista, 1000, São Paulo, SP",
  "phone": "(11) 99999-9999",
  "services": [
    {
      "name": "Banho e Tosa",
      "description": "Banho completo com tosa",
      "price": 150.5,
      "duration": 60
    },
    {
      "name": "Banho",
      "description": "Apenas banho",
      "price": 80,
      "duration": 45
    }
  ],
  "businessHours": [
    {
      "dayOfWeek": 1,
      "openTime": "09:00",
      "closeTime": "18:00"
    },
    {
      "dayOfWeek": 2,
      "openTime": "09:00",
      "closeTime": "18:00"
    },
    {
      "dayOfWeek": 3,
      "openTime": "09:00",
      "closeTime": "18:00"
    },
    {
      "dayOfWeek": 4,
      "openTime": "09:00",
      "closeTime": "18:00"
    },
    {
      "dayOfWeek": 5,
      "openTime": "09:00",
      "closeTime": "18:00"
    },
    {
      "dayOfWeek": 6,
      "openTime": "09:00",
      "closeTime": "14:00"
    }
  ]
}
```

**Notas:**

- `dayOfWeek`: 0=Domingo, 1=Segunda, 2=Terça, ..., 6=Sábado
- `duration` em minutos
- `price` em reais

---

### **PASSO 8: Criar um Agendamento**

**Rota:** `POST /appointments`

Primeiro você precisa de:

- ✅ Um pet criado (temos `petId`)
- ✅ Um pet shop criado (temos `petShopId`)
- ✅ Um serviço do pet shop (temos `serviceId`)

1. Procure **"POST /appointments"** na seção **Appointments**
2. Clique **"Try it out"**
3. Preencha:

```json
{
  "date": "2026-02-15T14:30:00Z",
  "petShopId": "uuid-do-petshop-criado",
  "serviceId": "uuid-do-servico-criado",
  "petId": "uuid-do-pet-criado",
  "notes": "Meu cachorro é muito ativo"
}
```

**Resposta esperada (201):**

```json
{
  "id": "appointment-uuid",
  "date": "2026-02-15T14:30:00Z",
  "status": "PENDING",
  "notes": "Meu cachorro é muito ativo",
  "petShop": {
    "name": "Pet Shop Feliz"
  },
  "service": {
    "name": "Banho e Tosa",
    "duration": 60
  },
  "pet": {
    "name": "Fido"
  }
}
```

---

## 3️⃣ **Teste com cURL (Para Automatizar)**

### **Login e Copiar Token**

```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "joao@email.com",
    "password": "Senha@123"
  }' | jq .tokens.accessToken
```

### **Usar o Token em Requisições**

```bash
# Listar pets
curl -X GET http://localhost:3000/pets \
  -H "Authorization: Bearer SEU_TOKEN_AQUI"

# Criar pet
curl -X POST http://localhost:3000/pets \
  -H "Authorization: Bearer SEU_TOKEN_AQUI" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Fido",
    "species": "DOG",
    "birthDate": "2020-01-15"
  }'
```

---

## 4️⃣ **Teste com Postman**

### **Passo 1: Importar Collection**

1. Abra Postman
2. Clique **"Import"**
3. Selecione **"Link"**
4. Cole:

```
http://localhost:3000/api-json
```

5. Clique **"Continue"** e depois **"Import"**

### **Passo 2: Configurar Autenticação**

1. Faça login primeiro: `POST /auth/login`
2. Copie o `accessToken`
3. Em todas as outras requisições, vá até **Headers**
4. Adicione:
   - **Key:** `Authorization`
   - **Value:** `Bearer seu_token_aqui`

---

## 5️⃣ **Checklist de Testes Básicos**

- [ ] **POST /users/create** - Criar usuário
- [ ] **POST /auth/login** - Fazer login
- [ ] **POST /pets** - Criar pet
- [ ] **GET /pets** - Listar pets
- [ ] **PATCH /pets/{id}** - Atualizar pet
- [ ] **DELETE /pets/{id}** - Deletar pet
- [ ] **GET /breeds** - Listar raças
- [ ] **GET /breeds/search?q=Labrador** - Buscar raça
- [ ] **PATCH /users/upgrade-partner** - Virar shop owner
- [ ] **POST /petshops** - Criar pet shop
- [ ] **GET /petshops** - Listar pet shops
- [ ] **POST /appointments** - Criar agendamento
- [ ] **GET /appointments** - Listar agendamentos
- [ ] **PATCH /appointments/{id}/status** - Atualizar status

---

## 🐛 **Erros Comuns e Soluções**

### ❌ "Unauthorized (401)"

**Solução:** Você não tem um token válido. Faça login primeiro com `/auth/login`

### ❌ "Forbidden (403)"

**Solução:** Você não tem permissão. Verifique se é SHOP_OWNER para criar pet shops

### ❌ "Bad Request (400)"

**Solução:** Verifique os campos obrigatórios:

- Email deve ser válido
- Senha deve ter 8+ caracteres, 1 maiúscula, 1 símbolo
- Data deve ser ISO8601
- Horários em HH:MM

### ❌ "Conflict (409)"

**Solução:** Email já existe ou há conflito de agendamento no horário

---

## 💡 **Dicas Úteis**

1. **Salve dados importantes** - Guarde UUIDs de pets, pet shops e serviços
2. **Use o Swagger** - É a forma mais fácil para iniciantes
3. **Veja os exemplos** - O Swagger mostra exemplos de resposta
4. **Teste a autenticação primeiro** - Login deve ser o primeiro teste
5. **Use datas futuras** - Para agendamentos, sempre use data no futuro

---

**Pronto! Agora você sabe como testar! 🚀**

Comece pelo Swagger: http://localhost:3000/api/docs
