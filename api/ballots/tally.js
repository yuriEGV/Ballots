const { getResults } = require('../../src/controllers/ballotController');
const allowCors = require('../utils/serverlessHandler');

module.exports = allowCors(getResults);
