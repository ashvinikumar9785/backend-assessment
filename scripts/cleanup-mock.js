const mongoose = require('mongoose');
const config = require('../src/config/env');
const Product = require('../src/models/product.model');

const cleanUp = async () => {
    try {
        await mongoose.connect(config.mongoose.url, config.mongoose.options);
        console.log('Connected to MongoDB');

        const result = await Product.deleteMany({ name: 'Cloud Product' });
        console.log(`Deleted ${result.deletedCount} mock products.`);

        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

cleanUp();
