const swaggerJsdoc = require('swagger-jsdoc');
const { version } = require('../../package.json');
const config = require('../config/env');

const definition = {
    openapi: '3.0.0',
    info: {
        title: 'E-commerce API',
        version,
        description: 'A robust e-commerce API',
        license: {
            name: 'MIT',
            url: 'https://github.com/hagopj13/node-express-boilerplate/blob/master/LICENSE',
        },
    },
    servers: [
        {
            url: `http://localhost:${config.port}/v1`,
            description: 'Local Server',
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
        },
        schemas: {
            User: {
                type: 'object',
                properties: {
                    id: { type: 'string' },
                    name: { type: 'string' },
                    email: { type: 'string' },
                    role: { type: 'string', enum: ['user', 'admin'] },
                    picture: { type: 'string' },
                },
            },
            Product: {
                type: 'object',
                properties: {
                    id: { type: 'string' },
                    name: { type: 'string' },
                    price: { type: 'number' },
                    description: { type: 'string' },
                    stock: { type: 'number' },
                    images: {
                        type: 'array',
                        items: {
                            type: 'object',
                            properties: {
                                url: { type: 'string' },
                                sequence: { type: 'number' }
                            }
                        }
                    }
                }
            },
            Order: {
                type: 'object',
                properties: {
                    id: { type: 'string' },
                    orderReference: { type: 'string' },
                    total: { type: 'number' },
                    status: { type: 'string' },
                    items: { type: 'array', items: { type: 'object' } }
                }
            }
        },
    },
    security: [
        {
            bearerAuth: [],
        },
    ],
};

const options = {
    definition,
    apis: ['src/routes/*.js', 'src/docs/*.yml'],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
