//import
import Products from "../data/products.js";


// Obtener todos los productos 
export const getProducts = (req, res) => {
    res.json(Products);
};


// Obtener producto por ID
export const getProductById = (req, res) => {
    const id = Number(req.params.id);

    const product = Products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({message: "Producto no encontrado"});
    }
    // Definir el formato de entrega
    req.json(product);
};


// Crear producto
export const createProduct = (req, res) => {
    //Estructura
    const newProduct = {
        id: Products.length +1,
        name: req.body.name,
        price: req.body.price
    };

    Products.push(newProduct);

    res.status(201).json(newProduct);
};

