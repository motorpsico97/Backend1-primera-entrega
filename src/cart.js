import fs from 'fs/promises';
import crypto from 'crypto';

class CartManager {

    

    constructor(pathFile) {
        this.pathFile = pathFile;
    }

    generateNewIdCart() {
        return crypto.randomUUID();
    }

    async createCart(newIdCart) {
        try {
            // Recuperar los carritos del archivo JSON
            const fileData = await fs.readFile(this.pathFile, 'utf-8');
            const carts = JSON.parse(fileData);

            // Crear nuevo carrito con id autogenerado y array de productos vacío
            const newIdCart = this.generateNewIdCart();
            const newCart = { 
                id: newIdCart, 
                products: [] 
            };
            
            carts.push(newCart);

            // Guardar el carrito en el archivo JSON
            await fs.writeFile(this.pathFile, JSON.stringify(carts, null, 2), 'utf-8');
            return newCart;
        } catch (error) {
            throw new Error(`No se pudo crear el carrito: ${error.message}`);
        }
    }

    async getCarts() {
        try {
            const fileData = await fs.readFile(this.pathFile, 'utf-8');
            const carts = JSON.parse(fileData);
            return carts;
        } catch (error) {
            throw new Error(`No se pudo obtener el carrito: ${error.message}`);
        }
    }

    async getCartById(cid) {
        try {
            const carts = await this.getCarts();
            const cart = carts.find((cart) => cart.id === cid);
            
            if (!cart) throw new Error(`El carrito con el id: ${cid} no existe`);
            
            return cart;
        } catch (error) {
            throw new Error(`No se pudo obtener el carrito: ${error.message}`);
        }
    }

    async addProductToCart(cid, pid) {
        try {
            const carts = await this.getCarts();
            const cartIndex = carts.findIndex((cart) => cart.id === cid);
            
            if (cartIndex === -1) throw new Error(`El carrito con el id: ${cid} no existe`);
            
            // Buscar si el producto ya existe en el carrito
            const productIndex = carts[cartIndex].products.findIndex((p) => p.product === pid);
            
            if (productIndex !== -1) {
                // Si el producto ya existe, incrementar quantity
                carts[cartIndex].products[productIndex].quantity += 1;
            } else {
                // Si el producto no existe, agregarlo con quantity = 1
                carts[cartIndex].products.push({ product: pid, quantity: 1 });
            }
            
            // Guardar cambios en el archivo JSON
            await fs.writeFile(this.pathFile, JSON.stringify(carts, null, 2), 'utf-8');
            return carts[cartIndex];
        } catch (error) {
            throw new Error(`No se pudo agregar el producto al carrito: ${error.message}`);
        }
    }
}

export default CartManager;
