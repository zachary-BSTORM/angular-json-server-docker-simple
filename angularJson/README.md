installation de json server : 

    dans le projet : npm install json-server --save-dev
    global : npm install -g json-server



Creer un fichier db.json a la racine au niveau de package.json


lancer le server : 

    json-server --watch db.json

     json-server --watch public/db.json --port 3000



"scripts": {
  "api": "json-server --watch db.json --port 3000"
}

npm run api