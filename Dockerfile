# syntax=docker/dockerfile:1

# 1) Gera o site estático com Astro
FROM node:24-alpine AS build
WORKDIR /app
RUN --mount=type=bind,source=package.json,target=package.json \
    --mount=type=bind,source=package-lock.json,target=package-lock.json \
    --mount=type=cache,target=/root/.npm \
    npm ci
COPY . .
RUN npm run build

# 2) Serve o resultado com nginx, sem root, na porta 8080
FROM nginxinc/nginx-unprivileged:1.29-alpine AS runtime
LABEL org.opencontainers.image.source="https://github.com/emanuelgomesqa/emanuelgomesqa.github.io"
LABEL org.opencontainers.image.description="Site pessoal emanuel.gomes"
COPY --link deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --link --from=build /app/dist /usr/share/nginx/html
EXPOSE 8080
USER 101
HEALTHCHECK --interval=30s --timeout=3s --retries=3 CMD wget -q --spider http://127.0.0.1:8080/ || exit 1
