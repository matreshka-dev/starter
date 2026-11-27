FROM node:24-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
COPY nest-cli.json tsconfig.json tsconfig.build.json ./

RUN npm ci

COPY src ./src
COPY matreshka ./matreshka
COPY certs ./certs

RUN npm run build
RUN npm prune --omit=dev

FROM node:24-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder /app/package.json /app/package-lock.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/certs ./certs

EXPOSE 3000
EXPOSE 3001

CMD ["node", "dist/src/main.js"]
