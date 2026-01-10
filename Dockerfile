FROM node:latest AS base
WORKDIR /usr/local/app


FROM base AS frontend-dev
COPY hollow-frontend/package.json hollow-frontend/package-lock.json ./
RUN npm install
CMD ["npm", "run", "dev"]


FROM base AS backend-dev
COPY hollow-backend/package.json hollow-backend/package-lock.json ./
RUN npm install
CMD ["npm", "run", "dev"]


FROM base AS final
WORKDIR /usr/local/app/frontend

COPY hollow-frontend/package.json hollow-frontend/package-lock.json ./
RUN npm install

COPY hollow-frontend/vite.config.js ./
COPY hollow-frontend/index.html ./
COPY hollow-frontend/eslint.config.js ./
COPY hollow-frontend/.env ./
COPY hollow-frontend/src ./src
COPY hollow-frontend/public ./public
RUN npm run build

WORKDIR /usr/local/app/backend

COPY hollow-backend/package.json hollow-backend/package-lock.json ./
RUN npm install

COPY hollow-backend/index.js hollow-backend/db.js hollow-backend/.env ./
COPY hollow-backend/images ./images
CMD ["npm", "run", "start"]
