const { createElection } = require('../../src/controllers/electionController');
const allowCors = require('../utils/serverlessHandler');

module.exports = allowCors(createElection);
