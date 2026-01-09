const express = require('express');
const authRoute = require('./auth.route');
const productRoute = require('./product.route');
const orderRoute = require('./order.route');

const docsRoute = require('./docs.route');

const router = express.Router();

const defaultRoutes = [
    {
        path: '/auth',
        route: authRoute,
    },
    {
        path: '/products',
        route: productRoute,
    },
    {
        path: '/orders',
        route: orderRoute,
    },
    {
        path: '/docs',
        route: docsRoute,
    },
];

defaultRoutes.forEach((route) => {
    router.use(route.path, route.route);
});

module.exports = router;
