import { Router } from "express";
const router = Router();

// Importar funciones del controlador
// getProducts, getProductById .....
import {
    getProducts,
    getProductById,
    createProduct

} from "../controllers/product.controller.js";

// Middleware 
import {auth} from "../middlewares/auth.middleware.js";

/**
 * @swagger
 * /api/products:
 * get:
 *      summary: obtener todos los productos
 *      responses:
 *            200:
 *               description: Lista de productos
 */

router.get("/", getProducts);

router.get("/:id", getProductById);

// Rutas protegidas
router.post("/", auth, createProduct);

export default router;

