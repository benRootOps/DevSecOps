FROM node:20-alpine

WORKDIR /app

# Copier uniquement les fichiers de dépendances
COPY package.json package-lock.json ./

COPY node_modules ./
# Installer dans le conteneur
# RUN npm install

# Copier le reste du projet
COPY . .



EXPOSE 5173

CMD ["npm", "run", "dev", "--", "--host", "0.0.0.0", "--port", "5173"]