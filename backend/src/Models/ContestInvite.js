import mongoose from "mongoose";

const contestInviteSchema = new mongoose.Schema({
    contestId: { type: mongoose.Schema.Types.ObjectId, ref: "Contest", required: true },
    sender: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    status: {
        type: String,
        enum: ["pending", "accepted", "declined"],
        default: "pending"
    }
}, { timestamps: true });

const ContestInvite = mongoose.model("ContestInvite", contestInviteSchema);
export default ContestInvite;
