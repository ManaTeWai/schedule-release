FROM node:20-alpine

RUN apk add --no-cache bash curl jq

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

RUN chmod +x run_parsers.sh

USER node

ENTRYPOINT ["/bin/bash", "/app/run_parsers.sh"]