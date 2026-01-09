const { OAuth2Client } = require('google-auth-library');
const config = require('../config/env');
const userService = require('./user.service');
const tokenService = require('./token.service');

const googleClient = new OAuth2Client(config.google.clientId);

const verifyGoogleToken = async (token) => {
    try {
        const ticket = await googleClient.verifyIdToken({
            idToken: token,
            audience: config.google.clientId,
        });
        return ticket.getPayload();
    } catch (error) {
        // for dev/test env, allow mock tokens
        if ((config.env === 'development' || config.env === 'test') &&
            (token.startsWith('mock_') || token.startsWith('google_'))) {
            const parts = token.split('_');
            const mockName = parts[1] || 'User';
            return {
                email: `${mockName}@example.com`,
                name: mockName,
                sub: token,
                picture: 'https://via.placeholder.com/150'
            };
        }
        throw new Error('Invalid Google Token');
    }
};

const loginWithGoogle = async (idToken) => {
    const payload = await verifyGoogleToken(idToken);
    const { email, name, sub: googleId, picture } = payload;

    let existingUser = await userService.getUserByEmail(email);

    if (!existingUser) {
        const userRole = email.includes('admin') ? 'admin' : 'user';
        existingUser = await userService.createUser({
            name,
            email,
            googleId,
            picture,
            role: userRole,
        });
    } else {
        // update google info if missing
        if (!existingUser.googleId) {
            existingUser.googleId = googleId;
            existingUser.picture = picture;
            await existingUser.save();
        }
    }

    const authTokens = await tokenService.generateAuthTokens(existingUser);
    return { user: existingUser, tokens: authTokens };
};

module.exports = {
    loginWithGoogle,
};
