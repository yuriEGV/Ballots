import ballotService from "../services/ballotService.js";

export const castVote = async (req, res) => {
    try {
        const vote = await ballotService.castVote(
            req.user.id,
            req.body.electionId,
            req.body.candidateId
        );

        res.status(201).json({
            success: true,
            data: vote
        });
    } catch (err) {
        res.status(400).json({
            success: false,
            error: err.message
        });
    }
};
