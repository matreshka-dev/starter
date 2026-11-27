FROM node:24-alpine AS sync
WORKDIR /app

COPY package.json package-lock.json ./
COPY scripts ./scripts
COPY matreshka.config.json ./
COPY overlay ./overlay

RUN npm ci

FROM nginx:1.30-alpine
RUN rm -rf /usr/share/nginx/html/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=sync /app/browser/ /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
