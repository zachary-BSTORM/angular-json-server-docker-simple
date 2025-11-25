FROM node:18-alpine

# Installer json-server
RUN npm install -g json-server

# Crée le dossier de l'application
WORKDIR /app

# Copier le fichier db.json dans l'image
COPY db.json /app/db.json

# Exposer le port
EXPOSE 3000

# Lancer json-server sur ce fichier
CMD ["json-server", "--watch", "db.json", "--port", "3000"]
