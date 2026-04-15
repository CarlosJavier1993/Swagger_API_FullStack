import { Router } from 'express';
import { getProducts, getProductById, createProduct, deleteProduct } from '../Controllers/product.controller.js';
import { auth } from '../Middlewares/auth.middleware.js';

/**
 * @swagger
 * tags:
 *   name: Productos
 *   description: API de gestión de productos
 */

/**
 * @swagger
 * /api/productos:
 *   get:
 *     summary: Obtener todos los productos
 *     tags: [Productos]
 *     responses:
 *       200:
 *         description: Lista de productos
 *       500:
 *         description: Error del servidor
 */

/**
 * @swagger
 * /api/productos/{id}:
 *   get:
 *     summary: Obtener producto por ID
 *     tags: [Productos]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID numérico del producto
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto encontrado
 *       404:
 *         description: Producto no encontrado
 */

/**
 * @swagger
 * /api/productos:
 *   post:
 *     summary: Crear un nuevo producto
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - precio
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: "Monitor 4K"
 *               precio:
 *                 type: number
 *                 example: 299.99
 *     responses:
 *       201:
 *         description: Producto creado exitosamente
 *       401:
 *         description: Token requerido
 *       403:
 *         description: Token inválido
 */

/**
 * @swagger
 * /api/productos/{id}:
 *   delete:
 *     summary: Eliminar producto por ID
 *     tags: [Productos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID numérico del producto
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Producto eliminado exitosamente
 *       401:
 *         description: Token requerido
 *       403:
 *         description: Token inválido
 *       404:
 *         description: Producto no encontrado
 */

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', auth, createProduct);
router.delete('/:id', auth, deleteProduct);

export default router;