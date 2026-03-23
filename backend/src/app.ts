import dotenv from 'dotenv';
dotenv.config();

import express from 'express';
import cors from 'cors';
import { errorMiddleware } from './middlewares/error';
import swaggerUi from 'swagger-ui-express';
import openApiDocument from '../docs/openapi.json';
import gameRoutes from './routes/game.routes';

export const app = express();

app.use(cors());
app.use(express.json());

app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiDocument));

app.use('/api', gameRoutes);
app.use(errorMiddleware);

app.get('/health', (_, res) => {
    res.json({ status: 'ok' });
});
