import mongoose from 'mongoose';

const ContentSchema = new mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        images: { type: String }
    },
    { timestamps: true }
);

const Content = mongoose.model('Content', ContentSchema);
export default Content;
