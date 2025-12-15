import mongoose from "mongoose";

const electionSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    organizer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    status: {
        type: String,
        enum: ["draft", "active", "ended"],
        default: "draft"
    },
    candidates: [
        {
            name: { type: String, required: true },
            description: String,
            imageUrl: String
        }
    ],
    settings: {
        anonymous: { type: Boolean, default: true },
        publicResults: { type: Boolean, default: false }
    },
    createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Election", electionSchema);
