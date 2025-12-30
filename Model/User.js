import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        firstname: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true },
        password: { type: String, required: true, select: true },
        phone: { type: String, required: true },
        userType: { type: String, required: true },
    },
    { timestamps: true }
);

const User = mongoose.model("Users", userSchema);
export default User;
