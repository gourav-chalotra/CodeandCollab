import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    userId: {
         type: String, required: true, unique: true
        },
    username: {
         type: String, required: true, unique: true 
        },
    password: {
         type: String, required: true 
        },
    otp_confirm: {
         type: String 
        },
    verified_user: {
         type: Boolean, default: false 
        },

    totalSolvedQuestion: { type: Number, default: 0 },
    friendList: {
        type: String
    }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);
export default User;
