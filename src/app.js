import express from 'express';
import ProductManager from './productManager.js';
import CartManager from './cart.js';

// La función principal de la aplicación debe tener el mismo nombre que el archivo principal
const app = express();

// Habilitamos el uso de JSON en las solicitudes
app.use(express.json());


const productManager = new ProductManager('./src/products.json');
const cartManager = new CartManager('./src/carts.json');

// endpoints
app.get('/', (req, res) => {
    res.json({ message: '¡Hola, mundo!' });
});




// Endpoint para obtener todos los productos
app.get('/api/products', async (req, res) => {
    try {
        const products = await productManager.getProducts();
        // el tipo de return, dependerá del return de la función getProducts del productManager. Cuidado !
        res.status(200).json({ message: 'Lista de productos', products: products });
    } catch (error) {
        res.status(500).json({ message: 'Error al obtener los productos', error: error.message });
    }
});


// Endpoint para eliminar un producto por su ID
app.delete('/api/products/:pid', async (req, res) => {
    try {
        const pid = req.params.pid;

        const products = await productManager.deleteProductById(pid);
        res.status(200).json({ message: 'Producto eliminado', products: products });
    } catch (error) {
        res.status(500).json({ message: 'Error al eliminar el producto', error: error.message });
    }
});

// Endpoint para agregar un nuevo producto  
app.post('/api/products', async (req, res) => {

    try {
        const newProduct = req.body;
        const products = await productManager.addProduct(newProduct);
        res.status(201).json({ message: 'Producto agregado', product: products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



app.put('/api/products/:pid', async (req, res) => {

    try {
        const pid = req.params.pid;
        const updates = req.body;

        const updatedProduct = await productManager.setProductById(pid, updates);
        res.status(200).json({ message: 'Producto actualizado', product: updatedProduct });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// Endpoint para crear un nuevo carrito
app.post('/api/carts', async (req, res) => {
    try {
        const newCart = await cartManager.createCart();
        res.status(201).json({ message: 'Carrito creado', cart: newCart });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

////////////////////////////////////
// Carrito

app.get('/api/carts', async (req, res) => {
    try {
        const carts = await cartManager.getCarts();
        res.status(200).json({ message: 'Lista de carritos', carts: carts });
    }       catch (error) {
        res.status(500).json({ message: 'Error al obtener los carritos', error: error.message });
    }
});

// Endpoint para obtener los productos de un carrito específico
app.get('/api/carts/:cid', async (req, res) => {
    try {
        const cid = req.params.cid;
        const cart = await cartManager.getCartById(cid);
        res.status(200).json({ message: 'Productos del carrito', products: cart.products });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Endpoint para agregar un producto a un carrito
app.post('/api/carts/:cid/product/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const updatedCart = await cartManager.addProductToCart(cid, pid);
        res.status(200).json({ message: 'Producto agregado al carrito', cart: updatedCart });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});



app.listen(8080, () => {
    console.log('Servidor iniciado en el puerto 8080');
});