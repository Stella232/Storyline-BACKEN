import express from 'express';
import { createComment, getAllComments } from '../controller/comment.controller';

const commentsRouter = express.Router();

commentsRouter.get('/', getAllComments);
commentsRouter.post('/', createComment);

export default commentsRouter;
