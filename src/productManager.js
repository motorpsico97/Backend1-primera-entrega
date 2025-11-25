import fs from 'fs/promises';

import crypto, { generateKey } from 'crypto';

class ProductManager {

    constructor(pathFile) {
        this.pathFile = pathFile;
    }

    generateNewId() {
        return crypto.randomUUID();
    }

    generateProductCode() {
        // Genera letras aleatorias con crypto 
        const randomBytes = crypto.randomBytes(2);
        const letters = randomBytes.toString('hex').substring(0, 3).toLowerCase();
        
        // Generar números aleatorios con crypto 
        const randomNum = crypto.randomInt(0, 1000);
        const numbers = randomNum.toString().padStart(3, '0');
        
        return `${letters}-${numbers}`;
    }


    async addProduct(newProduct) {
        try {
            // recuperar los productos de mi archivo JSON
            const fileData = await fs.readFile(this.pathFile, 'utf-8');
            const products = JSON.parse(fileData);

            const newId = this.generateNewId();
            const newCode = this.generateProductCode();

            const product = { id: newId, code: newCode, ...newProduct };
            products.push(product);

            //guardamos el producto en el archivo JSNON
            await fs.writeFile(this.pathFile, JSON.stringify(products, null, 2), 'utf-8');
            return products;
        } catch (error) {
            throw new Error(`No se pudo agregar el producto: ${error.message}`);
        }
    }

    async getProducts() {
        try {
            // recuperar los productos de mi archivo JSON
            const fileData = await fs.readFile(this.pathFile, 'utf-8');
            const products = JSON.parse(fileData);
            return products;
        } catch (error) {
            throw new Error(`No se pudieron obtener los productos: ${error.message}`);
        }
    }

    // Editar productos ya existentes
    async setProductById(pid, updates) {
        try {
            // recuperar los productos de mi archivo JSON
            const products = await this.getProducts();

            const indexProduct = products.findIndex((product) => product.id === pid);
            if (indexProduct === -1) throw new Error(`El producto con el id: ${pid} no existe`);
            products[indexProduct] = { ...products[indexProduct], ...updates };

            //guardamos el producto en el archivo JSNON
            await fs.writeFile(this.pathFile, JSON.stringify(products, null, 2), 'utf-8');
            return products;

        } catch (error) {
            throw new Error(`No se pudo actualizar el producto: ${error.message}`);
        }
    }


    async deleteProductById(pid) {
        try {
            const products = await this.getProducts();

            const filterProducts = products.filter((product) => product.id !== pid);

            await fs.writeFile(this.pathFile, JSON.stringify(filterProducts, null, 2), 'utf-8');
            return filterProducts;

        } catch (error) {
            throw new Error(`No se pudo eliminar el producto: ${error.message}`);
        }

    }
};


async function main() {
    try {
        const productManager = new ProductManager("./products.json");
        const products = await productManager.getProducts();
        console.log(products);
    } catch (error) {
        console.error(error);
    }
}

export default ProductManager;