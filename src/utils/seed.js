const userService = require('../services/user.service');
const logger = require('../config/logger');

const seedAdmin = async () => {
    try {
        // check if admin exists
        const adminEmail = 'admin@example.com';
        const admin = await userService.getUserByEmail(adminEmail);

        if (!admin) {
            await userService.createUser({
                name: 'Default Admin',
                email: adminEmail,
                googleId: 'mock_admin_id',
                role: 'admin',
                picture: 'https://via.placeholder.com/150'
            });
            logger.info('Created default admin: admin@example.com');
        } else {
            logger.info('Admin already exists');
        }

        // check if regular user exists
        const userEmail = 'user@example.com';
        const regularUser = await userService.getUserByEmail(userEmail);

        if (!regularUser) {
            await userService.createUser({
                name: 'Default User',
                email: userEmail,
                googleId: 'mock_user_id',
                role: 'user',
                picture: 'https://via.placeholder.com/150'
            });
            logger.info('Created default user: user@example.com');
        } else {
            logger.info('Regular user already exists');
        }
    } catch (error) {
        logger.error('Seed error:', error);
    }
};

module.exports = seedAdmin;
