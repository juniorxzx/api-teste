# 📅 Guia de Disponibilidade do Pet Shop

## 🎯 O que é?

Uma rota que retorna **todos os horários disponíveis** para agendar em um pet shop em uma data específica.

Exemplo:

- Data: **07/02/2026** (sábado)
- Pet Shop abre às: **09:00**
- Pet Shop fecha às: **14:00**
- Horários já ocupados: **10:00 - 11:00**
- A rota retorna: Todos os horários disponíveis em intervalos de 30 minutos

---

## 🔗 Rota

```
GET /petshops/{petShopId}/availability?date={data}
```

### Parâmetros:

- **petShopId** - ID do pet shop (UUID) - Obrigatório
- **date** - Data no formato ISO8601 - Obrigatório
  - Exemplos válidos: `2026-02-07`, `2026-02-07T00:00:00Z`

---

## 📋 Resposta

### Exemplo: Sábado (07/02/2026) - Pet Shop aberto de 09:00 a 14:00

```json
{
  "petShopId": "123e4567-e89b-12d3-a456-426614174000",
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
      "id": "service-123",
      "name": "Banho e Tosa",
      "description": "Banho completo com tosa de raça",
      "price": 150.5,
      "duration": 60
    },
    {
      "id": "service-456",
      "name": "Banho",
      "description": "Apenas banho",
      "price": 80,
      "duration": 45
    }
  ],
  "occupiedHours": [
    {
      "startTime": "2026-02-07T10:00:00Z",
      "endTime": "2026-02-07T11:00:00Z",
      "service": "Banho e Tosa",
      "duration": 60
    },
    {
      "startTime": "2026-02-07T12:00:00Z",
      "endTime": "2026-02-07T12:45:00Z",
      "service": "Banho",
      "duration": 45
    }
  ],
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
      "available": false
    },
    {
      "startTime": "2026-02-07T10:30:00Z",
      "endTime": "2026-02-07T11:00:00Z",
      "hour": "10:30",
      "available": false
    },
    {
      "startTime": "2026-02-07T11:00:00Z",
      "endTime": "2026-02-07T11:30:00Z",
      "hour": "11:00",
      "available": true
    },
    {
      "startTime": "2026-02-07T11:30:00Z",
      "endTime": "2026-02-07T12:00:00Z",
      "hour": "11:30",
      "available": true
    },
    {
      "startTime": "2026-02-07T12:00:00Z",
      "endTime": "2026-02-07T12:30:00Z",
      "hour": "12:00",
      "available": false
    },
    {
      "startTime": "2026-02-07T12:30:00Z",
      "endTime": "2026-02-07T13:00:00Z",
      "hour": "12:30",
      "available": false
    },
    {
      "startTime": "2026-02-07T13:00:00Z",
      "endTime": "2026-02-07T13:30:00Z",
      "hour": "13:00",
      "available": true
    },
    {
      "startTime": "2026-02-07T13:30:00Z",
      "endTime": "2026-02-07T14:00:00Z",
      "hour": "13:30",
      "available": true
    }
  ]
}
```

---

## 📖 Entendendo a Resposta

### **petShopName** e **selectedDate**

- Nome do pet shop e data selecionada

### **dayOfWeek**

- Qual dia da semana é: Domingo, Segunda, Terça, etc.

### **isOpen**

- `true` = Pet shop aberto neste dia
- `false` = Pet shop fechado neste dia

### **businessHours**

- Horário de abertura e fechamento
- No exemplo: 09:00 até 14:00

### **services**

- Lista de serviços disponíveis neste pet shop
- Cada serviço tem:
  - `name` - Nome do serviço
  - `duration` - Quanto tempo leva (em minutos)
  - `price` - Preço em reais

### **occupiedHours**

- Horários que JÁ têm agendamentos
- Mostra qual serviço ocupou cada horário
- No exemplo:
  - **10:00-11:00** ocupado por "Banho e Tosa"
  - **12:00-12:45** ocupado por "Banho"

### **availableHours**

- Lista de **TODOS os horários** em blocos de 30 minutos
- Cada horário tem:
  - `hour` - Hora formatada (09:00, 09:30, etc)
  - `available` - Se o horário está livre ou não

---

## 🧪 Como Testar

### **No Swagger UI:**

1. Acesse: `http://localhost:3000/api/docs`

2. Procure: **GET /petshops/{id}/availability**

3. Clique **"Try it out"**

4. Preencha:
   - **id**: `cole-aqui-o-id-do-petshop`
   - **date**: `2026-02-07`

5. Clique **"Execute"**

### **Com cURL:**

```bash
curl -X GET "http://localhost:3000/petshops/123e4567-e89b-12d3-a456-426614174000/availability?date=2026-02-07" \
  -H "Content-Type: application/json"
```

---

## 💡 Exemplos de Uso

### **Exemplo 1: Verificar Disponibilidade para Segunda**

```bash
GET /petshops/pet-shop-123/availability?date=2026-02-09
```

**Resposta:**

```json
{
  "dayOfWeek": "Segunda",
  "isOpen": true,
  "businessHours": {
    "openTime": "09:00",
    "closeTime": "18:00"
  },
  "availableHours": [
    {
      "hour": "09:00",
      "available": true
    },
    {
      "hour": "09:30",
      "available": true
    }
    // ... mais horários...
  ]
}
```

### **Exemplo 2: Pet Shop Fechado no Domingo**

```bash
GET /petshops/pet-shop-123/availability?date=2026-02-08
```

**Resposta:**

```json
{
  "dayOfWeek": "Domingo",
  "isOpen": false,
  "message": "O pet shop Pet Shop Feliz está fechado neste dia.",
  "availableHours": []
}
```

### **Exemplo 3: Data no Passado**

```bash
GET /petshops/pet-shop-123/availability?date=2026-01-01
```

**Resposta (Erro 400):**

```json
{
  "statusCode": 400,
  "message": "A data não pode ser no passado.",
  "error": "Bad Request"
}
```

---

## 🛠️ Frontend - Como Usar

### **Passo 1: Usuário seleciona uma data no calendário**

Data selecionada: **07/02/2026**

### **Passo 2: Chamar a API**

```javascript
const response = await fetch(
  `/petshops/${petShopId}/availability?date=2026-02-07`,
);
const availability = await response.json();
```

### **Passo 3: Mostrar Informações**

```javascript
console.log(`${availability.petShopName} - ${availability.dayOfWeek}`);
console.log(
  `Aberto de ${availability.businessHours.openTime} até ${availability.businessHours.closeTime}`,
);

// Mostrar apenas horários disponíveis
const availableHours = availability.availableHours
  .filter((h) => h.available)
  .map((h) => h.hour);

console.log('Horários disponíveis:', availableHours);
// Output: ["09:00", "09:30", "11:00", "11:30", "13:00", "13:30"]
```

### **Passo 4: Usuário seleciona um horário e um serviço**

```javascript
const selectedTime = '11:00';
const selectedService = availability.services[0]; // "Banho e Tosa"

// Construir data+hora para o agendamento
const appointmentDate = `2026-02-07T${selectedTime}:00Z`;
```

### **Passo 5: Enviar agendamento**

```javascript
const appointmentData = {
  date: appointmentDate,
  petShopId: petShopId,
  serviceId: selectedService.id,
  petId: selectedPetId,
  notes: 'Meu cachorro é muito ativo',
};

const appointmentResponse = await fetch('/appointments', {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify(appointmentData),
});
```

---

## 📊 Tabela de Referência - Dias da Semana

| dayOfWeek | Nome    | Número             |
| --------- | ------- | ------------------ |
| 0         | Domingo | Fechado            |
| 1         | Segunda | Aberto             |
| 2         | Terça   | Aberto             |
| 3         | Quarta  | Aberto             |
| 4         | Quinta  | Aberto             |
| 5         | Sexta   | Aberto             |
| 6         | Sábado  | Aberto (até 14:00) |

---

## ✨ Recursos Importantes

✅ **Verifica automaticamente:**

- Se o pet shop está aberto no dia
- Quais horários já têm agendamentos
- Calcula disponibilidade baseado na duração dos serviços
- Retorna horários em blocos de 30 minutos (menor duração de serviço)

✅ **Evita conflitos:**

- Não permite agendar em horários ocupados
- Valida se a data é no futuro

✅ **Retorna dados completos:**

- Informações do pet shop
- Lista de serviços com preços
- Horários ocupados (para mostrar por que está indisponível)
- Horários disponíveis (para seleção do usuário)

---

## 🎓 Próximas Etapas

1. ✅ Obter disponibilidade: `GET /petshops/{id}/availability`
2. ✅ Usuário seleciona horário disponível
3. ✅ Criar agendamento: `POST /appointments`
4. ✅ Confirmar agendamento: `PATCH /appointments/{id}/status`

---

**Pronto! Agora você sabe como verificar disponibilidade! 🚀**
