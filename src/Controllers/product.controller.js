// Obtener todos los productos
import productos from "../Data/products.js";

export const getProducts = (req, res) => {
    res.json(productos);
};

// Obtener producto por ID
export const getProductById = (req, res) => {
    const id = parseInt(req.params.id);
    const producto = productos.find(p => p.id === id);
    if (producto) {
        res.json(producto);
    } else {
        res.status(404).json({ message: "Producto no encontrado" });
    }
};

// Crear nuevo producto
export const createProduct = (req, res) => {
    const newProduct = {
        id: productos.length + 1,
        nombre: req.body.nombre,
        precio: req.body.precio,
    };
    productos.push(newProduct);
    res.status(201).json(newProduct);
};

// Eliminar producto por ID
export const deleteProduct = (req, res) => {
    const id = parseInt(req.params.id);
    const index = productos.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Producto no encontrado" });
    }

    const deletedProduct = productos.splice(index, 1)[0];
    res.json({ message: "Producto eliminado", producto: deletedProduct });
};
