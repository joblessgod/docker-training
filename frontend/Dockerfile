FROM node:20

WORKDIR /app

COPY package.json .

EXPOSE 3000

RUN npm install

COPY . .

CMD ["npm", "run", "dev"]