import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
            trim: true,
            match: [/^\S+@\S+\.\S+$/, "Email tidak valid"]
        },
        password: {
            type: String,
            required: true,
            minlength: 8
        }
    },
    {timestamps: true}
)

// index unique
userSchema.index({ email: 1 }, { unique: true });

export default mongoose.model('User', userSchema)