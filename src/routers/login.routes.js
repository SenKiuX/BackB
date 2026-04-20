import { Router } from "express";

const router = Router();

const SECRET_NAME = process.env.SECRET_NAME;
const SECRET_PASSWORD = process.env.SECRET_PASSWORD; 
const SECRET_TOKEN = process.env.SECRET_TOKEN;

router.get("/", (req, res) => {
    const { name, password, token } = req.query;

    if (
        name === SECRET_NAME &&
        password === SECRET_PASSWORD &&
        token === SECRET_TOKEN
    ) {
        return res.json({
            sucess: true,
            message: "Acceso concedido. Bienvenido al panel de administración.",
            admin: name,
            sessionToken: "dev-session-" + Date.now(),
            acceso: new Date().toISOString()
        });
    }

    // Respuesta generica - igual que una ruta no existente
    res.status(404).json({
        sucess: false,
        message: "Not Found"
    });
});

export { router as LoginRouter };