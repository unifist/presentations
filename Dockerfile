FROM node:22.23.3-alpine3.24

RUN mkdir -p /opt/service

WORKDIR /opt/service

COPY package.json package-lock.json ./

RUN npm ci

COPY tsconfig.json eslint.config.js vitest.config.ts ./
COPY template template
COPY decks decks
COPY test test
COPY Jenkinsfile Makefile VERSION CHANGELOG.md ./
