const orderService = require('../services/order.service');
const ApiError = require('../utils/ApiError');

const createOrder = async (req, res, next) => {
    try {
        const newOrder = await orderService.createOrder(req.user, req.body);
        res.status(201).send({
            statusCode: 201,
            message: 'Order placed successfully',
            data: newOrder
        });
    } catch (err) {
        next(err);
    }
};

const getOrders = async (req, res, next) => {
    try {
        const searchFilter = { user: req.user.id };

        // admins can see all orders
        if (req.user.role === 'admin') {
            delete searchFilter.user;
        }

        const queryOptions = {};
        if (req.query.sortBy) queryOptions.sortBy = req.query.sortBy;
        if (req.query.limit) queryOptions.limit = parseInt(req.query.limit);
        if (req.query.page) queryOptions.page = parseInt(req.query.page);

        const orders = await orderService.getOrders(searchFilter, queryOptions);

        res.send({
            statusCode: 200,
            message: 'Orders retrieved successfully',
            data: orders
        });
    } catch (err) {
        next(err);
    }
};

const getOrder = async (req, res, next) => {
    try {
        const order = await orderService.getOrderById(req.params.orderId);
        if (!order) {
            throw new ApiError(404, 'Order not found');
        }
        if (req.user.role !== 'admin' && order.user.toString() !== req.user.id) {
            throw new ApiError(403, 'Forbidden');
        }
        res.send({
            statusCode: 200,
            message: 'Order details retrieved successfully',
            data: order
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    createOrder,
    getOrders,
    getOrder,
};
