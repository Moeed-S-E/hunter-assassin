# Stage 1: Prune
FROM node:20-alpine AS builder
WORKDIR /app
RUN npm install -g turbo
COPY . .
RUN turbo prune --scope=@hunter/api --docker

# Stage 2: Install and Build
FROM node:20-alpine AS installer
WORKDIR /app
COPY --from=builder /app/out/json/ .
COPY --from=builder /app/out/package-lock.json ./package-lock.json
RUN npm install

COPY --from=builder /app/out/full/ .
COPY turbo.json turbo.json
RUN npx turbo run build --filter=@hunter/api

# Stage 3: Runner
FROM node:20-alpine AS runner
WORKDIR /app
COPY --from=installer /app .
EXPOSE 8080
CMD ["npm", "run", "dev", "--workspace=@hunter/api"]
