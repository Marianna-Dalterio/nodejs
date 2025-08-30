import axios from ("axios"); //importo libreria dopo averla installata con npm install axios

axios.get("https://api.github.com/users/boolean-uk") //faccio richiesta get all'url
    .then(response => { console.log(response.data); })
    .catch(error => { console.error("Error fetching data:", error); });


//passaggi: prima inizializzo con npm init -y
//creo file index.js
//installo libreria con npm i axios
//importo la libreria in index.js con sintassi import axios from ("axios");
//faccio la chiamata
//eseguo output in terminale
//per pushare attenzione al commit in github per non caricare anche le librerie, crea nuovo file .gitignore e scrivi node_modules/ cioè il nome della cartella node con i file della libreria