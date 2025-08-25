import express from 'express';
import morgan from 'morgan';
import { api, auth } from './routes/index.js';
export { api, auth };
import logger from './logger.js';
import errorHandler from './middlewares/error-handler.js';

const app = express();

app.use(morgan('combined', { stream: logger.stream }));

app.use('/api', api);
app.use('/auth', auth);

app.use(errorHandler);

export default app;
