# Builds and runs the FixIT website. The addresses are built into the pages, so they are build arguments, and a new
# address needs a new build. The backend's deploy/docker-compose.yml passes them. By hand:
#   docker build -t fixit-web --build-arg NEXT_PUBLIC_SITE_URL=https://fixit.example .

FROM node:22-alpine AS build
WORKDIR /app
ENV NEXT_TELEMETRY_DISABLED=1
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
# Empty: the API is on the website's own address, under /api.
ARG NEXT_PUBLIC_API_URL=""
ARG NEXT_PUBLIC_SITE_URL
# Where the storage serves files from (see next.config.ts), separated by spaces.
ARG FILE_ORIGINS=""
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL NEXT_PUBLIC_SITE_URL=$NEXT_PUBLIC_SITE_URL FILE_ORIGINS=$FILE_ORIGINS
ENV NEXT_OUTPUT=standalone
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production NEXT_TELEMETRY_DISABLED=1 HOSTNAME=0.0.0.0 PORT=3000
COPY --from=build --chown=node:node /app/.next/standalone ./
COPY --from=build --chown=node:node /app/.next/static ./.next/static
COPY --from=build --chown=node:node /app/public ./public
USER node
EXPOSE 3000
CMD ["node", "server.js"]
