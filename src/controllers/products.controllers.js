import * as productService from "../services/products.services.js";

export const addProduct = async (req, res) => {
  try {
    const product = req.body;
    const newProduct = await productService.addProductService(product);
    res.status(200).json(newProduct);
  } catch (error) {
    res.status(500);
  }
};

/*export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    if (id) {
      await productService.deleteProductService(id);
      res.sendStatus(200);
    } else {
      res.status(400).json({error: "ID requerido"});
    }
  } catch (error) {
    res.status(500);
  }
};*/

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ error: "ID requerido" });
    }

    const deletedProduct = await productService.deleteProductService(id);

    if (!deletedProduct) {
      return res.status(404).json({ error: "Producto no encontrado" });
    }

    res.status(200).json({ 
      message: "Producto eliminado correctamente", 
      product: deletedProduct
     });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
};


export const editProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = req.body;

    if (id && product) {
      const newProduct = await productService.editProductService(id, product);
      res.status(200).json(newProduct);
    } else {
      res.status(400).json(error);
    }
  } catch (error) {
    res.status(500);
  }
};

export const getAllProducts = async (req, res) => {
  try {
    console.log("paso1");
    const products = await productService.getAllProductsService();
    console.log(products);
    res.status(200).json(products);
  } catch (error) {
    res.status(400).json(error);
  }
};

export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    if (id) {
      const product = await productService.getProductByIdService(id);
      if (product) {
        res.status(200).json(product);
      } else {
        res.status(404).json({ message: "Producto no encontrado" });
      }
    } else {
      res.status(400).json(error);
    }
  } catch (error) {
    res.status(500);
  }
};
