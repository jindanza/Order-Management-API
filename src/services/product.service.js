import { Product } from "../models/index.js";

export const createProduct = async (productData) => {
  const product = await Product.create(productData);
  return product;
};

export const getAllProducts = async () => {
  const products = await Product.findAll({ order: [["id", "ASC"]] });
  return products;
};

export const updateProduct = async (id, productData) => {
  const product = await Product.findByPk(id);
  if (!product) {
    return null;
  }
  await product.update(productData);
  return product;
};

export const deleteProduct = async (id) => {
  const product = await Product.findByPk(id);
  if (!product) {
    return false;
  }
  await product.destroy();
  return true;
};
