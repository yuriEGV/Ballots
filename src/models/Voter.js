import mongoose from "mongoose";

const voterSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    hasVoted: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

const Voter = mongoose.model("Voter", voterSchema);
export default Voter;
