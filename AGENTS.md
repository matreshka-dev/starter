# Matreshka Starter — инструкции для агентов

## Перед работой (vibe-coding)

Если skills ещё не установлены в проекте / Cursor:

```bash
npx skills add matreshka-dev/agents--skill
```

При правках страниц и форм сверяйся со skills (context ref, submit форм, safe area,
типизация ref, focus-within-style-field-wrappers и т.д.).

## Структура

- `backend/src/` — NestJS: HTTP API, Matreshka WS adapter / TLS.
- `backend/matreshka/` — прикладной BFF:
  - `host/` — instance, composition маршрутов, client settings resolver
  - `apps/app/` — одно приложение (`app/`, `features/`)
  - `packages/theme/` — fonts и color tokens (регистрируются в client-settings)
- `frontend/` — `@matreshka/client-browser` + sync в `browser/` (generated, не править);
  runtime-конфиг — `matreshka.config.json`

Пакеты `@matreshka/bff` и `@matreshka/client-bff-protocol` — npm-зависимости backend;
`@matreshka/client-browser` — frontend. Якорь: dist-tag `client-bff-protocol-<ver>`.

## Правила изменений

- Не изменяй файлы за пределами текущей задачи.
- Не редактируй `frontend/browser/` вручную — только через `npm run sync:client`.
- Не публикуй пакеты и не создавай релизы без прямого запроса.
- Цветовые токены: определение в `packages/theme` + регистрация в
  `apps/app/app/config/client-settings.ts` (`colors.registry`).

## Форматирование и проверки

Из `backend/`:

```bash
npm run format --silent -- --log-level=error
npm run lint --silent
npx tsc --noEmit --pretty false
npm run build --silent
```

Запускай только проверки, релевантные текущей задаче.
