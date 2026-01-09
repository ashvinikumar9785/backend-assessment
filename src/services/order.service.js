const crypto = require('crypto');
const Order = require('../models/order.model');
const Product = require('../models/product.model');
const ApiError = require('../utils/ApiError');
const emailService = require('./email.service');

const generateOrderReference = () => {
    // Format: ORD-TIMESTAMP-RANDOM
    // e.g. ORD-1701234567-AB12
    const timestamp = Date.now().toString().slice(-6);
    const random = crypto.randomBytes(2).toString('hex').toUpperCase();
    return `ORD-${timestamp}-${random}`;
};

const createOrder = async (user, orderBody) => {
    const { items } = orderBody;
    let total = 0;
    const orderItems = [];

    for (const item of items) {
        const product = await Product.findById(item.productId);
        if (!product) {
            throw new ApiError(404, `Product not found: ${item.productId}`);
        }
        if (product.stock < item.quantity) {
            throw new ApiError(400, `Insufficient stock for product: ${product.name}`);
        }

        total += product.price * item.quantity;
        orderItems.push({
            product: product._id,
            name: product.name,
            quantity: item.quantity,
            price: product.price,
        });
    }

    // Deduct Stock
    const promises = orderItems.map(async (item) => {
        const product = await Product.findOneAndUpdate(
            { _id: item.product, stock: { $gte: item.quantity } },
            { $inc: { stock: -item.quantity } },
            { new: true }
        );
        if (!product) {
            throw new ApiError(400, `Failed to purchase ${item.name} - Out of stock during processing`);
        }
    });

    await Promise.all(promises);

    const orderReference = generateOrderReference();

    const order = await Order.create({
        orderReference,
        user: user.id,
        items: orderItems,
        total,
        status: 'completed',
    });

    await emailService.sendOrderConfirmationEmail(user.email, order);

    return order;
};

const getOrders = async (filter, options) => {
    const orders = await Order.paginate(filter, options);
    return orders;
};

const getOrderById = async (id) => {
    return Order.findById(id).populate('items.product');
};

module.exports = {
    createOrder,
    getOrders,
    getOrderById,
};
