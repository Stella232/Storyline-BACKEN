import mongoose from 'mongoose';

const PostSchema = new mongoose.Schema(
    {
        photo: String,
        video: String,
        audio: String,
        title: String,
        authorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        description: String,
        comments: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'Comment',
                default: []
            }
        ],
        isApproved: {
            type: Boolean,
            default: false
        },
        isRejected: {
            type: Boolean,
            default: false
        }
    },
    { timestamps: true }
);

const Post = mongoose.model('Post', PostSchema);
export default Post;
