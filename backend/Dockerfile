FROM node:20

WORKDIR /back

COPY package.json .

EXPOSE 5000

RUN npm install

COPY . .

CMD ["npm", "run", "start"]