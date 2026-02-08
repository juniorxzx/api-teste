# 📋 Exemplos Prontos para Testar

Copie e cole esses exemplos no Swagger UI para testar rapidamente!

---

## 👤 1. CRIAR USUÁRIO

**Rota:** `POST /users/create`

```json
{
  "name": "Maria Silva",
  "email": "maria@example.com",
  "password": "Senha@123"
}
```

---

## 🔐 2. FAZER LOGIN

**Rota:** `POST /auth/login`

```json
{
  "email": "maria@example.com",
  "password": "Senha@123"
}
```

💾 **Salve o `accessToken` que você receber!**

---

## 🐕 3. CRIAR PET (Precisa do token)

**Rota:** `POST /pets`

```json
{
  "name": "Fido",
  "species": "DOG",
  "birthDate": "2020-01-15",
  "breed": "Labrador",
  "gender": "MALE",
  "weight": 30,
  "notes": "Muito ativo e brincalhão"
}
```

---

## 🐱 4. CRIAR OUTRO PET (Gato)

**Rota:** `POST /pets`

```json
{
  "name": "Luna",
  "species": "CAT",
  "birthDate": "2021-06-20",
  "breed": "Persa",
  "gender": "FEMALE",
  "weight": 4.5,
  "notes": "Calma e dócil"
}
```

---

## 🏷️ 5. CRIAR RAÇAS

**Rota:** `POST /breeds`

```json
{
  "name": "Labrador",
  "species": "DOG"
}
```

Teste também:

```json
{
  "name": "Poodle",
  "species": "DOG"
}
```

```json
{
  "name": "Persa",
  "species": "CAT"
}
```

---

## 🔍 6. BUSCAR RAÇAS

**Rota:** `GET /breeds/search?q=Labrador&species=DOG`

Ou no Swagger, use:

- **q:** `Labrador`
- **species:** `DOG`

---

## 👑 7. PROMOVER A SHOP OWNER

**Rota:** `PATCH /users/upgrade-partner`

⚠️ Digite: **Nenhum corpo** (deixe vazio)

---

## 🏪 8. CRIAR PET SHOP (Precisa ser SHOP_OWNER)

**Rota:** `POST /petshops`

```json
{
  "name": "Pet Shop Feliz",
  "description": "Melhor pet shop da região com profissionais experientes",
  "address": "Avenida Paulista, 1000, São Paulo, SP",
  "phone": "(11) 99999-9999",
  "imageUrl": "https://example.com/petshop.jpg",
  "services": [
    {
      "name": "Banho e Tosa",
      "description": "Banho completo com tosa de raça",
      "price": 150.5,
      "duration": 60
    },
    {
      "name": "Banho Simples",
      "description": "Apenas banho",
      "price": 80,
      "duration": 45
    },
    {
      "name": "Tosa Higiênica",
      "description": "Tosa apenas das áreas de higiene",
      "price": 50,
      "duration": 30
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

**Referência de dias:**

- 0 = Domingo
- 1 = Segunda
- 2 = Terça
- 3 = Quarta
- 4 = Quinta
- 5 = Sexta
- 6 = Sábado

---

## 🗽 9. LISTAR TODOS OS PET SHOPS

**Rota:** `GET /petshops`

⚠️ Digite: **Nenhum corpo** (deixe vazio)

---

## 📅 10. CRIAR AGENDAMENTO

**Rota:** `POST /appointments`

**⚠️ IMPORTANTE:** Substitua os UUIDs pelos valores reais que você salvou!

```json
{
  "date": "2026-02-20T14:30:00Z",
  "petShopId": "COLE_AQUI_O_ID_DO_PETSHOP",
  "serviceId": "COLE_AQUI_O_ID_DO_SERVICO",
  "petId": "COLE_AQUI_O_ID_DO_PET",
  "notes": "Meu cachorro é muito ativo, tem medo de secador"
}
```

**Dicas de Datas:**

- Sempre use data FUTURA
- Formato: `YYYY-MM-DDTHH:MM:SSZ`
- Exemplos válidos:
  - `2026-02-20T14:30:00Z` ✅
  - `2026-03-01T09:00:00Z` ✅
  - `2026-02-08T10:00:00Z` ❌ (data passada)

---

## 📋 11. LISTAR AGENDAMENTOS

**Rota:** `GET /appointments`

⚠️ Digite: **Nenhum corpo** (deixe vazio)

**Resultado varia por papel:**

- **USER:** Vê apenas seus agendamentos
- **SHOP_OWNER:** Vê todos os agendamentos de seus pet shops

---

## ✅ 12. ATUALIZAR STATUS DE AGENDAMENTO

**Rota:** `PATCH /appointments/{id}/status`

**Cole aqui o ID do agendamento que criou:**

Para confirmar:

```json
{
  "status": "CONFIRMED"
}
```

Para completar:

```json
{
  "status": "COMPLETED"
}
```

Para cancelar:

```json
{
  "status": "CANCELED"
}
```

---

## 🔄 13. RENOVAR TOKEN (Quando expirar)

**Rota:** `POST /auth/refresh`

```json
{
  "refreshToken": "COLE_AQUI_O_REFRESH_TOKEN_QUE_RECEBEU"
}
```

---

## ✏️ 14. ATUALIZAR PET

**Rota:** `PATCH /pets/{id}`

**Cole aqui o ID do pet:**

```json
{
  "name": "Fido Novo",
  "weight": 32,
  "notes": "Ganhou peso"
}
```

---

## 🗑️ 15. DELETAR PET

**Rota:** `DELETE /pets/{id}`

**Cole aqui o ID do pet:**

⚠️ Digite: **Nenhum corpo** (deixe vazio)

---

## 📝 TEMPLATE - Copie e Customize

```json
{
  "name": "SEU_VALOR_AQUI",
  "species": "DOG ou CAT ou OTHER",
  "birthDate": "YYYY-MM-DD",
  "breed": "NOME_DA_RACA",
  "gender": "MALE ou FEMALE",
  "weight": 30,
  "notes": "OBSERVACOES_OPCIONAIS"
}
```

---

## 🎯 RESUMO RÁPIDO

| O que fazer      | Rota                        | Tipo  |
| ---------------- | --------------------------- | ----- |
| Registrar        | `/users/create`             | POST  |
| Login            | `/auth/login`               | POST  |
| Criar Pet        | `/pets`                     | POST  |
| Ver Pets         | `/pets`                     | GET   |
| Buscar Raça      | `/breeds/search?q=XXX`      | GET   |
| Virar Parceiro   | `/users/upgrade-partner`    | PATCH |
| Criar Pet Shop   | `/petshops`                 | POST  |
| Ver Pet Shops    | `/petshops`                 | GET   |
| Agendar          | `/appointments`             | POST  |
| Ver Agendamentos | `/appointments`             | GET   |
| Atualizar Status | `/appointments/{id}/status` | PATCH |

---

**Dúvidas? Veja [TESTING_GUIDE.md](./TESTING_GUIDE.md) para instruções detalhadas!**
