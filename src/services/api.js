// Utilisation de Axios

import axios from "axios";

// Creer l'instace axios
const api = axios.create({
    baseURL : "https://jsonplaceholder.typicode.com"
})

export default api