const jwt = require('jsonwebtoken');
const config = require('../config/env');
const ApiError = require('../utils/ApiError');
const userService = require('../services/user.service');

const auth = (requiredRights = []) => async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new ApiError(401, 'Please authenticate');
        }

        const token = authHeader.split(' ')[1];
        let decoded;
        try {
            decoded = jwt.verify(token, config.jwt.secret);
        } catch (err) {
            throw new ApiError(401, 'Invalid token');
        }

        // Check if token kind is 'access'
        if (decoded.type !== 'access') {
            throw new ApiError(401, 'Invalid token type');
        }

        const user = await userService.getUserById(decoded.sub);
        if (!user) {
            throw new ApiError(401, 'User not found');
        }

        req.user = user;

        if (requiredRights.length) {
            if (!requiredRights.includes(user.role)) {
                throw new ApiError(403, 'Forbidden');
            }
        }

        next();
    } catch (err) {
        next(err);
    }
};

module.exports = auth;
