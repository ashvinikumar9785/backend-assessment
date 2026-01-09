const productService = require('../services/product.service');
const fileService = require('../services/file.service');
const ApiError = require('../utils/ApiError');

const createProduct = async (req, res, next) => {
    try {
        if (!req.files || req.files.length === 0) {
            throw new ApiError(400, 'At least one image is required');
        }

        // upload all images to S3
        const uploadTasks = req.files.map(file => fileService.uploadDatatoS3(file));
        const imageUrls = await Promise.all(uploadTasks);

        const productImages = imageUrls.map((url, idx) => ({
            url,
            sequence: idx,
        }));

        const newProduct = await productService.createProduct({
            ...req.body,
            images: productImages,
        });

        res.status(201).send({
            statusCode: 201,
            message: 'Product created successfully',
            data: newProduct
        });
    } catch (err) {
        next(err);
    }
};

const getProducts = async (req, res, next) => {
    try {
        const searchFilter = {};

        if (req.query.name) {
            searchFilter.name = { $regex: req.query.name, $options: 'i' };
        }
        if (req.query.category) {
            searchFilter.category = req.query.category;
        }

        const queryOptions = {};
        if (req.query.sortBy) queryOptions.sortBy = req.query.sortBy;
        if (req.query.limit) queryOptions.limit = parseInt(req.query.limit);
        if (req.query.page) queryOptions.page = parseInt(req.query.page);

        const products = await productService.queryProducts(searchFilter, queryOptions);

        // sort images by sequence for each product
        products.results.forEach(p => {
            if (p.images) {
                p.images.sort((a, b) => a.sequence - b.sequence);
            }
        });

        res.send({
            statusCode: 200,
            message: 'Products retrieved successfully',
            data: products
        });
    } catch (err) {
        next(err);
    }
};

const getProduct = async (req, res, next) => {
    try {
        const product = await productService.getProductById(req.params.productId);
        if (!product) {
            throw new ApiError(404, 'Product not found');
        }
        product.images.sort((a, b) => a.sequence - b.sequence);
        res.send({
            statusCode: 200,
            message: 'Product retrieved successfully',
            data: product
        });
    } catch (err) {
        next(err);
    }
};

const updateProduct = async (req, res, next) => {
    try {
        let updateData = req.body;

        if (req.files && req.files.length > 0) {
            const uploadTasks = req.files.map(file => fileService.uploadDatatoS3(file));
            const imageUrls = await Promise.all(uploadTasks);
            const newImages = imageUrls.map((url, idx) => ({
                url,
                sequence: idx,
            }));
            updateData.images = newImages;
        }

        const updatedProduct = await productService.updateProductById(req.params.productId, updateData);
        res.send({
            statusCode: 200,
            message: 'Product updated successfully',
            data: updatedProduct
        });
    } catch (err) {
        next(err);
    }
};

const deleteProduct = async (req, res, next) => {
    try {
        await productService.deleteProductById(req.params.productId);
        res.status(204).send();
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct,
};
