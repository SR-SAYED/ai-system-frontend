FROM node:20

WORKDIR /app

# copy package files first (better caching)
COPY package.json package-lock.json ./

RUN npm install

# copy full project
COPY . .

# expose Vite dev server port
EXPOSE 5173

# run Vite in host mode (IMPORTANT for Docker)
CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0"]
