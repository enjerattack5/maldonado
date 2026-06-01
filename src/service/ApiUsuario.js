import api from "../api/conectarAxios";

class UsuarioDB {

    async login(datos) {
        return await api.post('/usuario/login', datos)
    }

    async register(datos) {
        return await api.post('/usuario/register', datos)
    }
}

export default new UsuarioDB();
