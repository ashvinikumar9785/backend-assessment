const Product = require('../models/product.model');
const ApiError = require('../utils/ApiError');

const createProduct = async (productBody) => {
    return Product.create(productBody);
};

const queryProducts = async (filter, options) => {
    const products = await Product.paginate(filter, options);
    return products;
};

const getProductById = async (id) => {
    return Product.findById(id);
};

const updateProductById = async (productId, updateBody) => {
    const product = await getProductById(productId);
    if (!product) {
        throw new ApiError(404, 'Product not found');
    }
    Object.assign(product, updateBody);
    await product.save();
    return product;
};

const deleteProductById = async (productId) => {
    const product = await getProductById(productId);
    if (!product) {
        throw new ApiError(404, 'Product not found');
    }
    await product.deleteOne();
    return product;
};

module.exports = {
    createProduct,
    queryProducts,
    getProductById,
    updateProductById,
    deleteProductById,
};
