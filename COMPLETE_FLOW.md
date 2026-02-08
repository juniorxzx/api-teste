# 🚀 Fluxo Completo: Criar Pet Shop e Verificar Disponibilidade

## 📌 Visão Geral do Fluxo

```
1. Criar um Pet Shop
2. Adicionar Horários de Funcionamento
3. Adicionar Serviços
4. Agendar um Compromisso
5. Verificar Disponibilidade
```

---

## 🔐 Passo 1: Autenticação

Primeiro, faça login para obter um token JWT.

### **Request:**

```bash
POST /auth/login
Content-Type: application/json

{
  "email": "dono@petshop.com",
  "password": "senha123"
}
```

### **Response:**

```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-123",
    "email": "dono@petshop.com",
    "role": "SHOP_OWNER"
  }
}
```

**Guarde:** `accessToken` para os próximos passos!

---

## 🏢 Passo 2: Criar um Pet Shop

### **Request:**

```bash
POST /petshops
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "Pet Shop Feliz",
  "description": "Melhor pet shop da cidade",
  "address": "Rua das Flores, 123",
  "phone": "(11) 99999-8888",
  "email": "contato@petshopfeliz.com"
}
```

### **Response:**

```json
{
  "id": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "name": "Pet Shop Feliz",
  "description": "Melhor pet shop da cidade",
  "address": "Rua das Flores, 123",
  "phone": "(11) 99999-8888",
  "email": "contato@petshopfeliz.com",
  "createdAt": "2026-02-01T10:30:00Z"
}
```

**Guarde:** `id` para os próximos passos!

---

## ⏰ Passo 3: Adicionar Horários de Funcionamento

Você precisa adicionar um horário para cada dia da semana.

### **Entender os Horários:**

| Dia     | Número | Status        |
| ------- | ------ | ------------- |
| Domingo | 0      | Fechado       |
| Segunda | 1      | 09:00 - 18:00 |
| Terça   | 2      | 09:00 - 18:00 |
| Quarta  | 3      | 09:00 - 18:00 |
| Quinta  | 4      | 09:00 - 18:00 |
| Sexta   | 5      | 09:00 - 18:00 |
| Sábado  | 6      | 09:00 - 14:00 |

### **Request - Segunda (dayOfWeek = 1):**

```bash
POST /petshops/petshop-123e4567-e89b-12d3-a456-426614174000/business-hours
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "dayOfWeek": 1,
  "openTime": "09:00",
  "closeTime": "18:00"
}
```

### **Request - Sábado (dayOfWeek = 6):**

```bash
POST /petshops/petshop-123e4567-e89b-12d3-a456-426614174000/business-hours
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "dayOfWeek": 6,
  "openTime": "09:00",
  "closeTime": "14:00"
}
```

### **Response:**

```json
{
  "id": "bh-987654321",
  "petShopId": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "dayOfWeek": 6,
  "openTime": "09:00",
  "closeTime": "14:00",
  "createdAt": "2026-02-01T11:00:00Z"
}
```

---

## 💈 Passo 4: Adicionar Serviços

Crie os serviços que seu pet shop oferece.

### **Request - Banho e Tosa:**

```bash
POST /petshops/petshop-123e4567-e89b-12d3-a456-426614174000/services
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "Banho e Tosa",
  "description": "Banho completo com tosa de raça",
  "price": 150.50,
  "duration": 60
}
```

### **Response:**

```json
{
  "id": "service-abc123",
  "petShopId": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "name": "Banho e Tosa",
  "description": "Banho completo com tosa de raça",
  "price": 150.5,
  "duration": 60,
  "createdAt": "2026-02-01T11:30:00Z"
}
```

### **Request - Banho Simples:**

```bash
POST /petshops/petshop-123e4567-e89b-12d3-a456-426614174000/services
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "Banho Simples",
  "description": "Apenas banho sem tosa",
  "price": 80.00,
  "duration": 45
}
```

---

## 🐾 Passo 5: Criar um Pet (Necessário para Agendamento)

O usuário precisa ter um pet para agendar um serviço.

### **Request:**

```bash
POST /pets
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "name": "Rex",
  "species": "Cachorro",
  "breedId": "breed-123",
  "age": 3,
  "weight": 25.5,
  "color": "Marrom"
}
```

### **Response:**

```json
{
  "id": "pet-xyz789",
  "name": "Rex",
  "species": "Cachorro",
  "breedId": "breed-123",
  "age": 3,
  "weight": 25.5,
  "color": "Marrom",
  "userId": "user-123",
  "createdAt": "2026-02-01T12:00:00Z"
}
```

**Guarde:** `id` para criar agendamento!

---

## 📅 Passo 6: Verificar Disponibilidade

Agora você pode ver quais horários estão disponíveis!

### **Request para Sábado (07/02/2026):**

```bash
GET /petshops/petshop-123e4567-e89b-12d3-a456-426614174000/availability?date=2026-02-07
Content-Type: application/json
```

### **Response:**

```json
{
  "petShopId": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "petShopName": "Pet Shop Feliz",
  "selectedDate": "2026-02-07",
  "dayOfWeek": "Sábado",
  "isOpen": true,
  "businessHours": {
    "openTime": "09:00",
    "closeTime": "14:00"
  },
  "services": [
    {
      "id": "service-abc123",
      "name": "Banho e Tosa",
      "description": "Banho completo com tosa de raça",
      "price": 150.5,
      "duration": 60
    },
    {
      "id": "service-def456",
      "name": "Banho Simples",
      "description": "Apenas banho sem tosa",
      "price": 80.0,
      "duration": 45
    }
  ],
  "occupiedHours": [],
  "availableHours": [
    {
      "startTime": "2026-02-07T09:00:00Z",
      "endTime": "2026-02-07T09:30:00Z",
      "hour": "09:00",
      "available": true
    },
    {
      "startTime": "2026-02-07T09:30:00Z",
      "endTime": "2026-02-07T10:00:00Z",
      "hour": "09:30",
      "available": true
    },
    {
      "startTime": "2026-02-07T10:00:00Z",
      "endTime": "2026-02-07T10:30:00Z",
      "hour": "10:00",
      "available": true
    }
    // ... mais horários até 13:30...
  ]
}
```

---

## 📝 Passo 7: Agendar um Serviço

Agora vamos criar um agendamento para o horário **10:00** com **Banho e Tosa**.

### **Request:**

```bash
POST /appointments
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
Content-Type: application/json

{
  "date": "2026-02-07T10:00:00Z",
  "petShopId": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "serviceId": "service-abc123",
  "petId": "pet-xyz789",
  "notes": "Meu cachorro é agressivo, cuidado ao tosar"
}
```

### **Response:**

```json
{
  "id": "appointment-12345",
  "date": "2026-02-07T10:00:00Z",
  "petShopId": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "serviceId": "service-abc123",
  "petId": "pet-xyz789",
  "status": "SCHEDULED",
  "notes": "Meu cachorro é agressivo, cuidado ao tosar",
  "createdAt": "2026-02-02T14:30:00Z"
}
```

---

## 🔄 Passo 8: Verificar Disponibilidade Novamente

Agora que temos um agendamento, vamos ver como a disponibilidade mudou!

### **Request:**

```bash
GET /petshops/petshop-123e4567-e89b-12d3-a456-426614174000/availability?date=2026-02-07
```

### **Response (Observar a diferença!):**

```json
{
  "petShopId": "petshop-123e4567-e89b-12d3-a456-426614174000",
  "petShopName": "Pet Shop Feliz",
  "selectedDate": "2026-02-07",
  "dayOfWeek": "Sábado",
  "isOpen": true,
  "businessHours": {
    "openTime": "09:00",
    "closeTime": "14:00"
  },
  "services": [
    {
      "id": "service-abc123",
      "name": "Banho e Tosa",
      "description": "Banho completo com tosa de raça",
      "price": 150.5,
      "duration": 60
    }
  ],
  "occupiedHours": [
    {
      "startTime": "2026-02-07T10:00:00Z",
      "endTime": "2026-02-07T11:00:00Z",
      "service": "Banho e Tosa",
      "duration": 60
    }
  ],
  "availableHours": [
    {
      "startTime": "2026-02-07T09:00:00Z",
      "hour": "09:00",
      "available": true
    },
    {
      "startTime": "2026-02-07T09:30:00Z",
      "hour": "09:30",
      "available": true
    },
    {
      "startTime": "2026-02-07T10:00:00Z",
      "hour": "10:00",
      "available": false
    },
    {
      "startTime": "2026-02-07T10:30:00Z",
      "hour": "10:30",
      "available": false
    },
    {
      "startTime": "2026-02-07T11:00:00Z",
      "hour": "11:00",
      "available": true
    }
    // ... horários até 13:30 disponíveis ...
  ]
}
```

### **Observações:**

✅ **Antes do agendamento:**

- `occupiedHours`: Vazio `[]`
- `availableHours`: Todos com `available: true`

✅ **Depois do agendamento:**

- `occupiedHours`: Mostra o agendamento de **10:00 a 11:00**
- `availableHours`: **10:00 e 10:30** agora têm `available: false`

---

## 🎯 Resumo Visual

```
Sábado: 09:00 ━━━━━━━━━━━━━━━━━━━━━━━ 14:00 (Fecha às 14:00)

Antes:
██████████████████████████ Tudo disponível!

Depois do agendamento "Banho e Tosa" (60 min):
████████ [REX] ████████████████████
09:00  10:00  11:00  12:00  13:00  14:00

Disponível:  ✅ 09:00, 09:30, 11:00, 11:30, 12:00, 12:30, 13:00, 13:30
Ocupado:     ❌ 10:00, 10:30
```

---

## 📱 Exemplo com cURL Completo

```bash
#!/bin/bash

# 1. Login
LOGIN=$(curl -s -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "dono@petshop.com",
    "password": "senha123"
  }')

TOKEN=$(echo $LOGIN | jq -r '.accessToken')

# 2. Criar Pet Shop
PETSHOP=$(curl -s -X POST http://localhost:3000/petshops \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Pet Shop Feliz",
    "description": "Melhor pet shop da cidade",
    "address": "Rua das Flores, 123",
    "phone": "(11) 99999-8888"
  }')

PETSHOP_ID=$(echo $PETSHOP | jq -r '.id')

# 3. Verificar Disponibilidade para Sábado
AVAILABILITY=$(curl -s -X GET "http://localhost:3000/petshops/$PETSHOP_ID/availability?date=2026-02-07" \
  -H "Content-Type: application/json")

echo $AVAILABILITY | jq '.'
```

---

## ✨ Próximas Etapas

1. ✅ Criar Pet Shop
2. ✅ Adicionar Horários
3. ✅ Adicionar Serviços
4. ✅ Crear um Pet
5. ✅ Verificar Disponibilidade
6. ✅ Criar Agendamento
7. ⏭️ Confirmar Agendamento: `PATCH /appointments/{id}/status`
8. ⏭️ Visualizar Agendamentos: `GET /appointments`

---

**Parabéns! 🎉 Você completou o fluxo completo de agendamento com verificação de disponibilidade!**
