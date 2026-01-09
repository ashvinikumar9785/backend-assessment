const jwt = require('jsonwebtoken');
const config = require('../config/env');

const generateToken = (userId, role, expires, secret = config.jwt.secret) => {
    const payload = {
        sub: userId,
        role,
        iat: Math.floor(Date.now() / 1000),
        exp: Math.floor(Date.now() / 1000) + (parseInt(expires) || 60 * 60 * 24), // simple parsing if digits only, or rely on jwt str
    };
    return jwt.sign(payload, secret);
};

const generateAuthTokens = async (user) => {
    const accessTokenExpires = config.jwt.expiresIn;
    // If expiresIn is '1d' or '60m', jwt.sign handles it if passed in options, 
    // but here I constructed payload manually. 
    // Better to use jwt.sign options for expiration to support string formats like '1d'.

    const accessToken = jwt.sign(
        { sub: user.id, role: user.role, type: 'access' },
        config.jwt.secret,
        { expiresIn: config.jwt.expiresIn }
    );

    return {
        access: {
            token: accessToken,
        },
    };
};

module.exports = {
    generateToken,
    generateAuthTokens,
};
