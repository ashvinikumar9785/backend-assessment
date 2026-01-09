const authService = require('../services/auth.service');
const ApiError = require('../utils/ApiError');

const googleLogin = async (req, res, next) => {
    try {
        const { idToken } = req.body;
        if (!idToken) {
            throw new ApiError(400, 'ID Token is required');
        }
        const { user, tokens } = await authService.loginWithGoogle(idToken);
        res.send({
            statusCode: 200,
            message: 'Login successful',
            data: { user, tokens }
        });
    } catch (err) {
        next(err);
    }
};

module.exports = {
    googleLogin,
};
