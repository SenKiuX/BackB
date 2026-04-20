import express from "express";
import productRoutes from "./routers/product.routes.js"
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import { LoginRouter } from "./routers/login.routes.js";


//swagger


const app = express();

// permite recibir JSON

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        proyecto: "DevMarket API",
        version: "1.0.0",
        descripcion: "API para gestionar productos en un mercado digital",
        estado: "En desarrollo",
        autor: "BackB",
        documentacion: "/docs",
        endpoints: {
            productos: {
                "GET /api/products": "Listar todos los productos",
                "GET /api/products/:id": "Obtener producto por ID",
                "POST /api/products": "Crear producto (requiere auth)"
            }
        },
        autenticacion: {
            tipo: "Header",
            header: "authorization",
            ejemplo: "authorization: 123ABC"
        }
    });
});


const options = {
    definition: {
        openapi: "3.0.0",
        info: {
            title: "API DevMarket",
            version: "1.0.0",
            description: "Documentación completa de la API DevMarket. Una API REST para gestión de productos con autenticación por token.",
            contact: {
                name: "BackB Team"
            }
        },
        servers: [
            {
                url: "http://localhost:3000",
                description: "Servidor de desarrollo"
            }
        ],
        components: {
            securitySchemes: {
                ApiKeyAuth: {
                    type: "apiKey",
                    in: "header",
                    name: "authorization",
                    description: "Token de autenticación. Valor: 123ABC"
                }
            },
            schemas: {
                Product: {
                    type: "object",
                    properties: {
                        id: { type: "integer", example: 1 },
                        name: { type: "string", example: "Portátil" },
                        price: { type: "number", example: 200 }
                    }
                },
                NewProduct: {
                    type: "object",
                    required: ["name", "price"],
                    properties: {
                        name: { type: "string", example: "Teclado" },
                        price: { type: "number", example: 100 }
                    }
                },
                Error: {
                    type: "object",
                    properties: {
                        message: { type: "string" }
                    }
                }
            }
        }
    },
    apis: ["./src/routers/*.js", "./src/app.js"]
};


//Rutas Principales
app.use("/api/products", productRoutes);

app.use("/admin-1234", LoginRouter);

const swaggerSpec = swaggerJsdoc(options);

// endpoint de documentacion
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
    customSiteTitle: "Documentación API DevMarket",
    swaggerOptions: {
        persisAuthorization: true
    }
}));

export default app;
