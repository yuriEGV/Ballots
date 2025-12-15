import VoterService from "../services/voterService.js";

export const createVoter = async (req, res) => {
    try {
        const voter = await VoterService.addVoter(
            req.body.electionId,
            req.body.identifier
        );

        res.status(201).json({
            success: true,
            data: voter
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message
        });
    }
};

export const getVoters = async (req, res) => {
    try {
        const voters = await VoterService.getVoters(req.params.electionId);
        res.status(200).json({
            success: true,
            data: voters
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message
        });
    }
};
