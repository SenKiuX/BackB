export const auth = (req, res, next) => {
    const token = req.headers.autthorization;

    if (token !== "123ABC"){
        return res.status(403).json({message: "No autorizado"});
    }
    next();
};

// Un middleware es un filtro antes de llegar al endpoint

/*

GET http://localhost:3000/api/products

POST http://localhost:3000/api/products

body
{
        "name": "Teclado",
        "price": 100
}

- Header
    - APi auth
        authorization: 123ABC 
*/