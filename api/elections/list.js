const { getElections } = require('../../src/controllers/electionController');
const allowCors = require('../utils/serverlessHandler');

module.exports = allowCors(getElections);
