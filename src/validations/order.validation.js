const Joi = require('joi');

const createOrder = {
    body: Joi.object().keys({
        items: Joi.array().items(
            Joi.object().keys({
                productId: Joi.string().required(), // Should be mongodb id
                quantity: Joi.number().integer().min(1).required(),
            })
        ).required().min(1),
    }),
};

const getOrders = {
    query: Joi.object().keys({
        sortBy: Joi.string(),
        limit: Joi.number().integer(),
        page: Joi.number().integer(),
    }),
};

const getOrder = {
    params: Joi.object().keys({
        orderId: Joi.string().required(),
    }),
};

module.exports = {
    createOrder,
    getOrders,
    getOrder,
};
