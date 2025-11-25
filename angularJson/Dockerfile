# Étape 2 : serveur Nginx pour servir les fichiers Angular
FROM nginx:alpine

# Supprime les fichiers HTML par défaut de Nginx
RUN rm -rf /usr/share/nginx/html/*

# Copie les fichiers buildés Angular dans le dossier public de Nginx
COPY ./dist/angular-json/browser /usr/share/nginx/html

# Expose le port 80 pour y accéder en HTTP
EXPOSE 80

# Démarre Nginx au premier plan
CMD ["nginx", "-g", "daemon off;"]
