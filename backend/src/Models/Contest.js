import mongoose from "mongoose";

const contestSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    contestType: {
        type: String,
        enum: ["global", "friend"],
        required: true
    },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },

    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },

    participants: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

    problems: [{ type: mongoose.Schema.Types.ObjectId, ref: "Problem" }],

    problemSelectionType: {
        type: String,
        enum: ["manual", "random"],
        default: "manual"
    },

    invitedFriends: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

    isActive: { type: Boolean, default: true },
    isCompleted: { type: Boolean, default: false }

}, { timestamps: true });

// Automatically mark as inactive when contest ends
contestSchema.pre("save", function (next) {
    if (this.endTime < new Date()) {
        this.isActive = false;
        this.isCompleted = true;
    }
    next();
});

const Contest = mongoose.model("Contest", contestSchema);
export default Contest;
