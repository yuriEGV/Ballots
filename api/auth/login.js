const { login } = require('../../src/controllers/authController');
const allowCors = require('../utils/serverlessHandler');

module.exports = allowCors(login);
