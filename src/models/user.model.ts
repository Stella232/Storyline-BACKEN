import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
    {
        firstName: { type: String, required: true },
        lastName: { type: String, required: true },
        profilePicture: { type: String, default: '' },
        phone: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        address: { type: String, required: true },
        occupation: { type: String, required: true },
        isAdmin: { type: Boolean, default: false },
        isExpert: { type: Boolean, default: false },
        posts: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Post', default: [] }],
        disabled: { type: Boolean, default: false }
    },
    { timestamps: true }
);

const User = mongoose.model('User', userSchema);
export default User;
