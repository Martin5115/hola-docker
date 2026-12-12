# Imagen base ligera de Node.js
FROM node:20-alpine

# Carpeta de trabajo dentro del contenedor
WORKDIR /app

# Copiar dependencias primero (aprovecha la caché de Docker)
COPY package*.json ./
RUN npm install --omit=dev

# Copiar el resto del código
COPY . .

# Puerto que expone la app
EXPOSE 3000

# Comando de arranque
CMD ["npm", "start"]
