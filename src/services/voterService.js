import Voter from "../models/Voter.js";

const addVoter = async (electionId, identifier) => {
    return await Voter.create({
        election: electionId,
        identifier
    });
};

const getVoters = async (electionId) => {
    return await Voter.find({ election: electionId });
};

export default {
    addVoter,
    getVoters
};
