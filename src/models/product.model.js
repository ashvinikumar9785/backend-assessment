const mongoose = require('mongoose');

const productSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        category: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        price: {
            type: Number,
            required: true,
            min: 0,
        },
        stock: {
            type: Number,
            required: true,
            min: 0,
            default: 0,
        },
        images: [
            {
                url: { type: String, required: true },
                sequence: { type: Number, required: true }, // Order of display
            }
        ],
    },
    {
        timestamps: true,
    }
);

productSchema.plugin(require('../utils/paginate.plugin'));

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
