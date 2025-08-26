import Comment from '../models/comment.model';
import Post from '../models/post.model';
import User from '../models/user.model';

export async function getAllComments(req, res) {
    try {
        const comments = await Comment.find();
        return res.status(200).json(comments);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function createComment(req, res) {
    const { comment, postId } = req.body;

    const userId = req.user._id;

    if (!comment || !userId || !postId) {
        return res.status(400).json({ message: 'comment, userId, postId are required' });
    }

    try {
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        const newComment = new Comment({
            comment,
            userId,
            postId
        });

        post.comments.push(newComment._id);
        await post.save();

        await newComment.save();

        return res.status(201).json({ message: 'Comment created', newComment });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
