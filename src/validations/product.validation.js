const Joi = require('joi');

const createProduct = {
    body: Joi.object().keys({
        name: Joi.string().required(),
        category: Joi.string().required(),
        description: Joi.string().required(),
        price: Joi.number().required().min(0),
        stock: Joi.number().required().min(0),
        // Images handled by multer, but user can optionally provide sequences if complex upload.
        // We'll relax validation here as images are files.
    }).unknown(true),
};

const getProducts = {
    query: Joi.object().keys({
        name: Joi.string(),
        category: Joi.string(),
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

const getProduct = {
    params: Joi.object().keys({
        productId: Joi.string().required(),
    }),
};

const updateProduct = {
    params: Joi.object().keys({
        productId: Joi.string().required(),
    }),
    body: Joi.object()
        .keys({
            name: Joi.string(),
            description: Joi.string(),
            category: Joi.string(),
            price: Joi.number().min(0),
            stock: Joi.number().min(0),
            images: Joi.array().items(
                Joi.object().keys({
                    url: Joi.string().required(),
                    sequence: Joi.number().required(),
                })
            )
        })
        .min(1),
};

const deleteProduct = {
    params: Joi.object().keys({
        productId: Joi.string().required(),
    }),
};

module.exports = {
    createProduct,
    getProducts,
    getProduct,
    updateProduct,
    deleteProduct,
};
