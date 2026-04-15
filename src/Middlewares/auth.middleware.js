import jwt from 'jsonwebtoken';

export const auth = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: "Token requerido" });
    }

    const token = authHeader.split(" ")[1];

    try {
        const decoded = jwt.verify(token, "secretkey");
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(403).json({ message: "Token inválido" });
    }
};
//Un Middelware es un filtro antes de llegar al endpoint, se ejecuta antes de la logica de la ruta, se puede usar para validar tokens, permisos, etc.
/*
GET http://localhost:3000/api/productos
POST http://localhost:3000/api/productos
Headers:
Authorization: Bearer mi-token-secreto
Body:
{
    "nombre": "Nuevo Producto",
    "precio": 199.99
}

*/