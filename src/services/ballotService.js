import Ballot from "../models/Ballot.js";

const castVote = async (voterId, electionId, candidateId) => {
    const existingVote = await Ballot.findOne({
        voter: voterId,
        election: electionId
    });

    if (existingVote) {
        throw new Error("Voter has already voted in this election");
    }

    return await Ballot.create({
        voter: voterId,
        election: electionId,
        candidate: candidateId
    });
};

export default {
    castVote
};
