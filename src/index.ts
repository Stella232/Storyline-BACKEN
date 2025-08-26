import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import { HOST, PORT } from './config/config';
import connectDB from './db/connectDB';
import authRouter from './routes/auth.routes';
import validateToken from './middleware/validateToken';
import userRouter from './routes/user.router';
import educationRouter from './routes/education.routes';
import postsRouter from './routes/posts.routes';
import commentsRouter from './routes/comments.routes';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
    cors({
        origin: '*'
    })
);

app.options('*', cors());
app.get('/', (req, res) => {
    return res.status(200).json({ HERE: 'Hello world!' });
});

// Import routes
app.use('/auth', authRouter);
app.use('/user', validateToken, userRouter);
app.use('/education', validateToken, educationRouter);
app.use('/posts', validateToken, postsRouter);
app.use('/comments', validateToken, commentsRouter);

const port = Number(PORT);
const host = HOST;

app.listen(port, host, () => {
    console.log(`Server is running on http://${host}:${port}`);
    connectDB();
});
