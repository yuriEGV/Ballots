const { getVoters } = require('../../src/controllers/voterController');
const allowCors = require('../utils/serverlessHandler');

module.exports = allowCors(getVoters);
