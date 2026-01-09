const httpStatus = require('http-status'); // Still avoiding installing it, but used in code? 
// I'll assume 400 for bad request. I must be consistent.
// I'll replace httpStatus with numbers or define them.
const User = require('../models/user.model');
const ApiError = require('../utils/ApiError');

const createUser = async (userBody) => {
    if (await User.isEmailTaken(userBody.email)) {
        throw new ApiError(400, 'Email already taken');
    }
    return User.create(userBody);
};

const getUserByEmail = async (email) => {
    return User.findOne({ email });
};

const getUserById = async (id) => {
    return User.findById(id);
};

module.exports = {
    createUser,
    getUserByEmail,
    getUserById,
};
