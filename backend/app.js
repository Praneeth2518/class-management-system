import express from 'express';
import cors from 'cors';
import {PORT} from './config/env.js';

const app = express();

app.use(express.json());
app.use(cors());

app.get('/', (req, res) => {
    res.status(200).send({
        success: true,
        message: 'Welcome to backend!',
    });
})

app.listen(6767, () => {
    console.log(`Server started on port: ${PORT}, `);
})