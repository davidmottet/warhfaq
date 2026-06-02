FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --prefer-offline

COPY . .
RUN node node_modules/next/dist/bin/next build

# ── runner ────────────────────────────────────────────────────────────────────
FROM nginx:alpine

COPY --from=builder /app/out /usr/share/nginx/html

# SPA-style routing: redirect unknown paths to /index.html
RUN printf 'server {\n\
    listen 80;\n\
    root /usr/share/nginx/html;\n\
    index index.html;\n\
    location / {\n\
        try_files $uri $uri/ $uri.html /index.html;\n\
    }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80
