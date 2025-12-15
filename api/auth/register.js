const { register } = require('../../src/controllers/authController');
const allowCors = require('../utils/serverlessHandler');

module.exports = allowCors(register);
