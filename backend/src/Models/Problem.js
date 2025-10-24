import mongoose from "mongoose";

const problemSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    difficulty: {
        type: String,
        enum: ["easy", "medium", "hard"],
        required: true
    },
    tags: {
        type: [String],
        default: []
    },
    constraints: {
        type: [String],
        default: []
    },
    examples: [
        {
            input: { type: String },
            output: { type: String },
            explanation: { type: String }
        }
    ],
    testCases: [
        {
            input: { type: String },
            output: { type: String }
        }
    ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    },
    totalSubmissions: {
        type: Number,
        default: 0
    },
    successfulSubmissions: {
        type: Number,
        default: 0
    },

}, { timestamps: true });

problemSchema.pre("save", function (next) {
    if (this.totalSubmissions > 0) {
        this.acceptanceRate = (this.successfulSubmissions / this.totalSubmissions) * 100;
    }
    next();
});

const Problem = mongoose.model("Problem", problemSchema);
export default Problem;