# 🏆 Champions League API

API REST para gerenciamento de jogadores de futebol, inspirada no universo da Champions League. Projeto desenvolvido como parte do bootcamp da **DIO** (Digital Innovation One).

> 📌 **Projeto base:** [Felipe Aguiar (Felipão)](https://github.com/felipeAguiarCode) — instrutor da DIO.

---

## 🚀 Tecnologias

- **Node.js** + **TypeScript**
- **Express** — framework web
- **Biome** — lint e formatação
- **tsup** — bundler
- **tsx** — runtime TS com hot reload

---

## 📦 Instalação

```bash
# 1. Clone o repositório
git clone <url-do-repo>
cd dio-champions-league-api

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env

# 4. rode o projeto
npm run start:dev
```

O servidor estará disponível em `http://localhost:3000`.

---

## 🔧 Scripts

| Script               | Descrição                                         |
| -------------------- | ------------------------------------------------- |
| `npm run start:dev`  | Inicia o servidor em modo desenvolvimento         |
| `npm run start:watch`| Inicia com watch (reload automático)              |
| `npm run dist`       | Gera o bundle de produção com tsup                |
| `npm run start:dist` | Gera e roda a versão de produção                  |
| `npm run lint`       | Verifica o código com Biome                       |
| `npm run lint:fix`   | Corrige problemas automaticamente                 |
| `npm run format`     | Formata o código                                  |

---

## 📡 Endpoints

Base URL: `/api`

### Jogadores

| Método   | Rota              | Descrição                          |
| -------- | ----------------- | ---------------------------------- |
| `GET`    | `/players`        | Lista todos os jogadores           |
| `GET`    | `/players/:id`    | Busca um jogador pelo ID           |
| `POST`   | `/players`        | Cria um novo jogador (auto-ID)     |
| `PATCH`  | `/players/:id`    | Atualiza parcialmente um jogador   |
| `DELETE` | `/players/:id`    | Remove um jogador                  |

### Clubes

| Método | Rota     | Descrição                  |
| ------ | -------- | -------------------------- |
| `GET`  | `/clubs` | Lista todos os clubes      |

---

## 💡 Exemplos com HTTPie

```bash
# Listar jogadores
http GET :3000/api/players

# Buscar por ID
http GET :3000/api/players/1

# Criar jogador (ID gerado automaticamente)
http POST :3000/api/players \
  name="Vinicius Jr" club="Real Madrid" nationality="Brazil" position="LW" \
  statistics:='{"Overall":89,"Pace":95,"Shooting":82,"Passing":81,"Dribbling":90,"Defending":33,"Physical":72}'

# Atualizar parcialmente (qualquer campo)
http PATCH :3000/api/players/1 name="Vini Jr"

# Remover
http DELETE :3000/api/players/1
```

---

## 🛠️ Melhorias implementadas

Este projeto é uma evolução do projeto original do Felipão, com as seguintes correções e melhorias:

### 🔧 Correções de bugs

- **POST sem ID automático**: o `insertPlayer` apenas fazia `push` no array sem gerar ID. Agora o ID é gerado automaticamente via `Math.max(ids) + 1`, garantindo unicidade mesmo após deleções.
- **PATCH sobrescrevendo `statistics`**: o update substituía o objeto `statistics` inteiro pelo body da requisição (ex.: enviar `name="X"` produzia `statistics: { name: "X" }`). Corrigido para fazer **merge** dos campos via spread operator.
- **Crash no PATCH sem body / com ID inexistente**: `Object.keys(undefined)` quebrava o servidor (unhandled exception). Adicionada validação que retorna HTTP **400** quando o body é vazio ou o jogador não existe.

### ♻️ Refatorações

- `findAndModifyPlayer` agora aceita `Partial<PlayerModel>` (qualquer campo) em vez de apenas `StatisticsModel`.
- `updatePlayerService` e controller tipados como `Partial<PlayerModel>`.
- Helper `created` em `http-helper.ts` passou a receber o recurso criado no body da resposta (antes retornava apenas `{ message: "successful" }`).
- Remoção de imports não utilizados (`StatisticsModel` em locais onde não era mais necessário).

---

## 📁 Estrutura

```
src/
├── controllers/    # Handlers das rotas HTTP
├── services/       # Regras de negócio
├── repositories/   # Acesso aos dados (em memória)
├── models/         # Tipagens TypeScript
├── utils/          # Helpers (respostas HTTP, etc.)
├── app.ts          # Configuração do Express
├── routes.ts       # Definição das rotas
└── server.ts       # Entry point
```

---

## 📄 Licença

ISC. Projeto educacional — uso livre para fins de estudo.
