import Post from '../models/post.model';
import User from '../models/user.model';

export async function createPost(req, res) {
    const { photo, title, description, video, audio } = req.body;
    const authorId = req.user._id;

    if (!photo || !title || !description) {
        return res.status(400).json({ message: 'photo, title, authorId, description are required' });
    }

    try {
        const user = await User.findById(authorId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const newPost = new Post({
            photo,
            video,
            audio,
            title,
            authorId,
            description
        });

        user.posts.push(newPost._id);
        user.address = user.address || 'Unknown';
        user.occupation = user.occupation || 'Unknown';
        await user.save();

        await newPost.save();

        return res.status(201).json({ message: 'Post created', newPost });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: error.message });
    }
}

export async function getPosts(req, res) {
    try {
        const posts = await Post.find()
            .populate({
                path: 'authorId',
                select: '-password'
            })
            .populate({
                path: 'comments',
                populate: {
                    path: 'userId',
                    select: '-password'
                }
            })
            .select('-authorId.password')
            .sort({ createdAt: -1 });
        return res.status(200).json(posts);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function getPost(req, res) {
    const { id } = req.params;
    try {
        const post = await Post.findById(id)
            .populate({
                path: 'authorId',
                select: '-password'
            })
            .populate({
                path: 'comments',
                populate: {
                    path: 'userId',
                    select: '-password'
                }
            })
            .select('-authorId.password');
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }
        return res.status(200).json(post);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function deletePost(req, res) {
    const { id } = req.params;
    try {
        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        await post.deleteOne();
        return res.status(200).json({ message: 'Post deleted' });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function updatePost(req, res) {
    const { id } = req.params;
    const { photo, title, description } = req.body;
    try {
        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        post.photo = photo || post.photo;
        post.title = title || post.title;
        post.description = description || post.description;

        await post.save();
        return res.status(200).json({ message: 'Post updated', post });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function approvePost(req, res) {
    const { id } = req.params;
    try {
        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        post.isApproved = true;
        post.isRejected = false;

        await post.save();
        return res.status(200).json({ message: 'Post approved', post });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

export async function rejectPost(req, res) {
    const { id } = req.params;
    try {
        const post = await Post.findById(id);
        if (!post) {
            return res.status(404).json({ message: 'Post not found' });
        }

        post.isApproved = false;
        post.isRejected = true;

        await post.save();
        return res.status(200).json({ message: 'Post rejected', post });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}
