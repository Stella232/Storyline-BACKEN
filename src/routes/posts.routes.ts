import express from 'express';
import { createPost, deletePost, getPosts, getPost, updatePost, approvePost, rejectPost } from '../controller/posts.controller';

const postsRouter = express.Router();

postsRouter.post('/', createPost);
postsRouter.get('/', getPosts);
postsRouter.get('/:id', getPost);
postsRouter.delete('/:id', deletePost);
postsRouter.patch('/:id', updatePost);
postsRouter.patch('/:id/approve', approvePost);
postsRouter.patch('/:id/reject', rejectPost);

export default postsRouter;
