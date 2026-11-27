# Matreshka NestJS Starter

Пустой шаблон приложения на NestJS 11 с Matreshka BFF и browser-клиентом.
Одно BFF-приложение, прямой WebSocket к BFF.

## Vibe-coding: сначала skills

Если разрабатываете с AI-агентом (Cursor и др.), **первым делом** установите
Matreshka Agent Skills из корня этого репозитория:

```bash
npx skills add matreshka-dev/agents--skill
```

Только для Cursor:

```bash
npx skills add matreshka-dev/agents--skill --agent cursor
```

Skills подскажут соглашения BFF: `Context`, формы, layout, safe area, маршруты.
Каталог и когда какой скилл нужен:
[Agent Skills](https://github.com/matreshka-dev/agents--skill) ·
[документация](https://github.com/matreshka-dev/matreshka/blob/main/docs/ai/agent-skills.md).

Обновление:

```bash
npx skills update
```

## Быстрый старт

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

- HTTP API Nest: `http://localhost:3000`
- Matreshka WS: `ws://127.0.0.1:3001`

### 2. Frontend

```bash
cd frontend
npm install
npm start
```

Откройте [http://localhost:4200](http://localhost:4200) — должна появиться строка
«Hello Matreshka».

`applicationId` клиента = `window.location.host` (`localhost:4200`). Он должен
совпадать с `APPLICATION_IDS` в `backend/.env`.

### Docker

```bash
docker compose up --build
```

- Frontend: [http://localhost:4200](http://localhost:4200)
- Backend HTTP: `http://localhost:3000`
- Matreshka WS: `ws://127.0.0.1:3001` (браузер на хосте ходит на проброшенный порт)

Образы: `backend/Dockerfile`, `frontend/Dockerfile`. Compose: `docker-compose.yml`.

## Структура

```text
backend/
  Dockerfile
  src/                 # NestJS (HTTP + Matreshka WS adapter/TLS)
  matreshka/
    host/              # instance, routes composition, client settings
    apps/app/          # одно BFF-приложение
    packages/theme/    # fonts + color tokens
  certs/               # тестовые mkcert-сертификаты (в git)
frontend/
  Dockerfile
  nginx.conf
  matreshka.config.json
  scripts/sync-matreshka-client.mjs
  browser/             # generated из @matreshka/client-browser (не править)
docker-compose.yml
```

## Пакеты Matreshka

BFF и клиент якорятся на один dist-tag протокола:

```text
@matreshka/bff@client-bff-protocol-0.8.0
@matreshka/client-browser@client-bff-protocol-0.8.0
@matreshka/client-bff-protocol@0.8.0
```

Обновление — см.
[updating](https://github.com/matreshka-dev/matreshka/blob/main/docs/getting-started/updating.md)
и
[versioning](https://github.com/matreshka-dev/matreshka/blob/main/docs/reference/versioning.md).

## Env

| Переменная                               | По умолчанию            | Назначение                                   |
| ---------------------------------------- | ----------------------- | -------------------------------------------- |
| `PORT`                                   | `3000`                  | Nest HTTP                                    |
| `MATRESHKA_WS_PORT`                      | `3001`                  | Matreshka WebSocket                          |
| `APPLICATION_IDS`                        | `localhost:4200`        | `applicationId` клиентов (через запятую)     |
| `FRONTEND_PUBLIC_URL`                    | `http://localhost:4200` | Origin фронта (логотип, favicon)             |
| `MATRESHKA_WS_SSL_CERT` / `_KEY` / `_CA` | —                       | WSS, если заданы cert+key и файлы существуют |

## WSS (опционально)

В репозитории уже есть тестовые сертификаты `backend/certs/{cert,key}.pem`
(localhost, 127.0.0.1, 10.0.2.2, ::1).

1. В `backend/.env` раскомментируйте:

   ```env
   MATRESHKA_WS_SSL_CERT=./certs/cert.pem
   MATRESHKA_WS_SSL_KEY=./certs/key.pem
   ```

2. В `frontend/matreshka.config.json` поставьте `wss://127.0.0.1:3001` и
   выполните `npm run sync:client` в `frontend/`.

3. Чтобы браузер доверял сертификату: `brew install mkcert && mkcert -install`.

Перевыпуск:

```bash
cd backend/certs
mkcert -cert-file cert.pem -key-file key.pem localhost 127.0.0.1 10.0.2.2 ::1
```

## Документация Matreshka

1. [Overview](https://github.com/matreshka-dev/matreshka/blob/main/docs/getting-started/overview.md)
2. [Local setup](https://github.com/matreshka-dev/matreshka/blob/main/docs/getting-started/local-setup.md)
3. [First app](https://github.com/matreshka-dev/matreshka/blob/main/docs/getting-started/first-app.md)
4. [Client from npm](https://github.com/matreshka-dev/matreshka/blob/main/docs/getting-started/client-from-npm.md)

Для агентов в этом репозитории — см. [AGENTS.md](./AGENTS.md).
