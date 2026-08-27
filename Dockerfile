# Imagen base
FROM node:20-alpine

# Directorio de trabajo
WORKDIR /app

# Copiar dependencias
COPY package*.json ./

# Instalar dependencias
RUN npm install --omit=dev

# Copiar aplicación
COPY . .

# Puerto de la API
EXPOSE 3002

# Iniciar aplicación
CMD ["node", "index.js"]