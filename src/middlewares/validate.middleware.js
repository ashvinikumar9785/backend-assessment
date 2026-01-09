const Joi = require('joi');
const ApiError = require('../utils/ApiError');

const validate = (schema) => (req, res, next) => {
    const allowedKeys = ['params', 'query', 'body'];
    const validationSchema = {};

    allowedKeys.forEach(key => {
        if (schema[key]) {
            validationSchema[key] = schema[key];
        }
    });

    const dataToValidate = {};
    Object.keys(validationSchema).forEach(key => {
        if (req[key]) {
            dataToValidate[key] = req[key];
        }
    });

    const { value, error } = Joi.compile(validationSchema)
        .prefs({ errors: { label: 'key' }, abortEarly: false })
        .validate(dataToValidate);

    if (error) {
        const errMsg = error.details.map((detail) => detail.message).join(', ');
        return next(new ApiError(400, errMsg));
    }

    Object.assign(req, value);
    return next();
};

module.exports = validate;
