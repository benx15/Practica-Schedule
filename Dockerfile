FROM node:18-alpine3.16

WORKDIR /app

COPY app.js package.json ./

RUN npm install

CMD ["node", "app.js"]