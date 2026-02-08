# Documentação Swagger - Schedule Pet API

## 📋 Visão Geral

A Schedule Pet API é uma aplicação completa para agendamento de serviços em pet shops. Esta documentação detalha todas as rotas disponíveis, com exemplos de requisições e respostas.

## 🚀 Acesso à Documentação Interativa

Após iniciar a aplicação, acesse a documentação interativa do Swagger em:

```
http://localhost:3000/api/docs
```

## 🔐 Autenticação

A maioria das rotas requer autenticação via **Bearer Token (JWT)**.

### Como obter o token:

1. Faça login em `POST /auth/login`
2. Você receberá `accessToken` e `refreshToken`
3. Use o `accessToken` no header: `Authorization: Bearer {accessToken}`

### Renovar token:

- Utilize `POST /auth/refresh` com o `refreshToken` para obter novos tokens

---

## 📚 Categorias de Rotas

### 1. **Auth** - Autenticação e Autorização

#### POST /auth/login

- **Descrição**: Autentica um usuário com email e senha
- **Requer Autenticação**: ❌ Não
- **Body**:
  ```json
  {
    "email": "usuario@example.com",
    "password": "Senha@123"
  }
  ```
- **Resposta (200)**:
  ```json
  {
    "user": {
      "id": "123e4567-e89b-12d3-a456-426614174000",
      "name": "João Silva",
      "email": "joao@example.com",
      "role": "USER",
      "createdAt": "2026-02-08T12:00:00Z"
    },
    "tokens": {
      "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
    }
  }
  ```

#### POST /auth/refresh

- **Descrição**: Renova os tokens usando o refresh token
- **Requer Autenticação**: ❌ Não
- **Body**:
  ```json
  {
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```
- **Resposta (200)**:
  ```json
  {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
  ```

#### POST /auth/logout

- **Descrição**: Faz logout do usuário (simulado, JWT é stateless)
- **Requer Autenticação**: ✅ Sim
- **Resposta (200)**:
  ```json
  {
    "message": "Logout bem-sucedido (simulado, pois JWT é stateless)"
  }
  ```

---

### 2. **Users** - Gerenciamento de Usuários

#### POST /users/create

- **Descrição**: Registra um novo usuário no sistema
- **Requer Autenticação**: ❌ Não
- **Body**:
  ```json
  {
    "name": "João Silva",
    "email": "joao@example.com",
    "password": "Senha@123"
  }
  ```
- **Validações**:
  - Email deve ser único
  - Senha: mín. 8 caracteres, 1 maiúscula, 1 símbolo
- **Resposta (201)**: Usuário criado com sucesso

#### GET /users/all

- **Descrição**: Lista todos os usuários cadastrados
- **Requer Autenticação**: ❌ Não
- **Resposta (200)**: Array de usuários

#### PATCH /users/upgrade-partner

- **Descrição**: Promove um usuário comum para SHOP_OWNER
- **Requer Autenticação**: ✅ Sim
- **Resposta (200)**:
  ```json
  {
    "message": "Parabéns! Agora você é um parceiro e pode cadastrar seu PetShop."
  }
  ```

---

### 3. **Pets** - Gerenciamento de Pets

**Todas as rotas requerem autenticação JWT **

#### POST /pets

- **Descrição**: Cria um novo pet para o usuário autenticado
- **Body**:
  ```json
  {
    "name": "Fido",
    "species": "DOG",
    "gender": "MALE",
    "birthDate": "2020-01-15",
    "breed": "Labrador",
    "weight": 30,
    "notes": "Pet alérgico a frutos do mar"
  }
  ```
- **Resposta (201)**:
  ```json
  {
    "message": "Pet adicionado com sucesso!",
    "data": [...]
  }
  ```

#### GET /pets

- **Descrição**: Lista todos os pets do usuário autenticado
- **Resposta (200)**:
  ```json
  {
    "message": "Lista de pets recuperada com sucesso.",
    "data": [...]
  }
  ```

#### PATCH /pets/{id}

- **Descrição**: Atualiza informações de um pet específico
- **Parâmetros**:
  - `id` - ID do pet (UUID)
- **Body**: Qualquer campo que deseje atualizar
- **Resposta (200)**: Pet atualizado

#### DELETE /pets/{id}

- **Descrição**: Remove um pet do sistema
- **Parâmetros**:
  - `id` - ID do pet (UUID)
- **Resposta (200)**: Pet removido com sucesso

---

### 4. **Breeds** - Raças de Animais

#### POST /breeds

- **Descrição**: Cria uma nova raça de animal
- **Requer Autenticação**: ❌ Não
- **Body**:
  ```json
  {
    "name": "Labrador",
    "species": "DOG"
  }
  ```
- **Resposta (201)**: Raça criada

#### GET /breeds/search?q={query}&species={species}

- **Descrição**: Busca raças por nome com filtro opcional de espécie
- **Parâmetros Query**:
  - `q` - Nome da raça (mín. 3 caracteres) - **Obrigatório**
  - `species` - Filtro por espécie (DOG, CAT, OTHER) - Opcional
- **Resposta (200)**: Array de raças encontradas

#### GET /breeds

- **Descrição**: Lista todas as raças cadastradas
- **Requer Autenticação**: ❌ Não
- **Resposta (200)**: Array de todas as raças

---

### 5. **PetShops** - Gerenciamento de Pet Shops

**Todas as rotas requerem autenticação JWT **

#### POST /petshops

- **Descrição**: Cria um novo pet shop (apenas para SHOP_OWNER)
- **Requer Role**: SHOP_OWNER
- **Body**:
  ```json
  {
    "name": "Pet Shop Feliz",
    "description": "Melhor pet shop da cidade",
    "address": "Rua das Flores, 123, São Paulo, SP",
    "phone": "(11) 99999-9999",
    "imageUrl": "https://example.com/image.jpg",
    "services": [
      {
        "name": "Banho e Tosa",
        "description": "Banho completo com tosa",
        "price": 150.5,
        "duration": 60
      }
    ],
    "businessHours": [
      {
        "dayOfWeek": 1,
        "openTime": "08:00",
        "closeTime": "18:00"
      }
    ]
  }
  ```
- **Resposta (201)**: Pet shop criado com localização automática

#### PATCH /petshops/{id}

- **Descrição**: Atualiza um pet shop (apenas o proprietário)
- **Parâmetros**:
  - `id` - ID do pet shop (UUID)
- **Body**: Campos a atualizar
- **Resposta (200)**: Pet shop atualizado

#### GET /petshops

- **Descrição**: Lista todos os pet shops
- **Requer Autenticação**: ✅ Sim
- **Resposta (200)**: Array de pet shops com serviços e horários

---

### 6. **Appointments** - Agendamentos de Serviços

**Todas as rotas requerem autenticação JWT **

#### POST /appointments

- **Descrição**: Cria um novo agendamento
- **Validações**:
  - Data não pode ser no passado
  - Pet deve pertencer ao usuário
  - Serviço deve existir na loja
  - Horário deve estar dentro do funcionamento da loja
  - Não deve haver conflito com outro agendamento
- **Body**:
  ```json
  {
    "date": "2026-02-15T14:30:00Z",
    "petShopId": "123e4567-e89b-12d3-a456-426614174000",
    "serviceId": "123e4567-e89b-12d3-a456-426614174001",
    "petId": "123e4567-e89b-12d3-a456-426614174002",
    "notes": "Meu cachorro é bravo"
  }
  ```
- **Resposta (201)**: Agendamento criado

#### GET /appointments

- **Descrição**: Lista agendamentos
  - **SHOP_OWNER**: vê todos os agendamentos de seus pet shops
  - **USER**: vê apenas seus agendamentos
- **Resposta (200)**: Array de agendamentos

#### PATCH /appointments/{id}/status

- **Descrição**: Atualiza o status de um agendamento
- **Parâmetros**:
  - `id` - ID do agendamento (UUID)
- **Body**:
  ```json
  {
    "status": "CONFIRMED"
  }
  ```
- **Status Permitidos**:
  - PENDING - Agendamento pendente
  - CONFIRMED - Agendamento confirmado
  - COMPLETED - Serviço realizado
  - CANCELED - Agendamento cancelado
- **Permissões**:
  - **SHOP_OWNER**: pode confirmar, cancelar ou marcar como completo
  - **USER**: pode apenas cancelar seus agendamentos
- **Resposta (200)**: Status atualizado

---

## 📌 Códigos de Status HTTP

| Código | Descrição                      |
| ------ | ------------------------------ |
| 200    | Sucesso                        |
| 201    | Criado com sucesso             |
| 400    | Requisição inválida            |
| 401    | Não autenticado                |
| 403    | Sem permissão                  |
| 404    | Não encontrado                 |
| 409    | Conflito (ex: email duplicado) |
| 500    | Erro do servidor               |

---

## 🔑 Roles e Permissões

| Role       | Descrição        | Permissões                                                     |
| ---------- | ---------------- | -------------------------------------------------------------- |
| USER       | Usuário comum    | Criar e gerenciar pets, fazer agendamentos                     |
| SHOP_OWNER | Dono de pet shop | Tudo do USER + criar e gerenciar pet shops e seus agendamentos |

---

## 🌐 Enums

### PetSpecies

- `DOG` - Cachorro
- `CAT` - Gato
- `OTHER` - Outro

### PetGender

- `MALE` - Macho
- `FEMALE` - Fêmea

### AppointmentStatus

- `PENDING` - Pendente
- `CONFIRMED` - Confirmado
- `COMPLETED` - Completo
- `CANCELED` - Cancelado

---

## 📝 Exemplos de Fluxo Completo

### 1. Usuário se registra e cria um pet

```bash
# 1. Registrarse
POST /users/create
{
  "name": "Maria Silva",
  "email": "maria@example.com",
  "password": "Senha@123"
}

# 2. Fazer login
POST /auth/login
{
  "email": "maria@example.com",
  "password": "Senha@123"
}
# Guardar o accessToken

# 3. Criar um pet (usando o token)
POST /pets
Authorization: Bearer {accessToken}
{
  "name": "Luna",
  "species": "CAT",
  "birthDate": "2022-05-10",
  "breed": "Persa"
}
```

### 2. SHOP_OWNER cria seu pet shop

```bash
# 1. Registrarse como usuário comum
# ... (mesmo fluxo anterior)

# 2. Promover a parceiro
PATCH /users/upgrade-partner
Authorization: Bearer {accessToken}

# 3. Criar pet shop
POST /petshops
Authorization: Bearer {accessToken}
{
  "name": "Pet Shop Luna Feliz",
  "address": "Avenida Paulista, 1000, São Paulo, SP",
  "services": [
    {
      "name": "Banho",
      "description": "Banho completo",
      "price": 100,
      "duration": 45
    }
  ],
  "businessHours": [
    {
      "dayOfWeek": 1,
      "openTime": "09:00",
      "closeTime": "18:00"
    }
  ]
}
```

---

## 🔍 Tratamento de Erros

Todos os erros seguem o padrão:

```json
{
  "statusCode": 400,
  "message": "Descrição do erro",
  "error": "Bad Request"
}
```

---

## ⚙️ Configuração do Swagger

O Swagger foi configurado em [src/main.ts](src/main.ts) com:

- Título: Schedule Pet API
- Descrição: API completa para agendamento de serviços em pet shops
- Versão: 1.0.0
- Suporte a Bearer Token (JWT)
- Categorização por tags

---

## 💡 Dicas Úteis

1. **Teste no Swagger**: Use a interface interativa do Swagger para testar todas as rotas
2. **Armazene o Token**: Guarde o JWT em um local seguro
3. **Horários**: Use formato 24h (HH:MM) para horários
4. **Datas**: Use formato ISO8601 para datas
5. **Geolocalização**: O endereço é automaticamente convertido em coordenadas

---

## 📞 Suporte

Para dúvidas ou problemas, consulte a documentação interativa em `/api/docs`
