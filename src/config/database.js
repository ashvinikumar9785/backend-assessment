const mongoose = require('mongoose');
const config = require('./env');
const logger = require('./logger');
const seedAdmin = require('../utils/seed');

const connectDB = async () => {
    try {
        await mongoose.connect(config.mongoose.url, config.mongoose.options);
        logger.info('Connected to MongoDB');

        // Seed Admin
        await seedAdmin();

    } catch (error) {
        logger.error('Could not connect to MongoDB', error);
        process.exit(1);
    }
};

module.exports = connectDB;
