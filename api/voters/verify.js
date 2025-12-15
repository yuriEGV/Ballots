// This would typically verify a token or status
const Voter = require('../../src/models/Voter');
const allowCors = require('../utils/serverlessHandler');

const verifyVoter = async (req, res) => {
    const { electionId, identifier } = req.body;
    try {
        const voter = await Voter.findOne({ electionId, identifier });
        if (!voter) return res.status(404).json({ success: false, message: 'Voter not found' });
        res.status(200).json({ success: true, verified: voter.verified, voted: voter.voted });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = allowCors(verifyVoter);
