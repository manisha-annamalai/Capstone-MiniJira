import express, { type Application } from 'express';
import connectDB from './config/database.ts';
import userRouter from './routes/userRoutes.ts';
import teamRouter from './routes/teamRoutes.ts';
import taskRouter from './routes/taskRoutes.ts';
import logger from './middleware/Logger.ts';
import errorHandler from './middleware/ErrorHandler.ts';

const app: Application = express();
const PORT: number = 9000;

app.use(express.json());

app.use(logger);

app.use('/users', userRouter);
app.use('/teams', teamRouter);
app.use('/tasks', taskRouter);

// Manually triggering an error bypasses the controller and hits the global handler
app.get('/test-error', (req, res, next) => {
  next(new Error('This is a simulated server crash!'));
});

app.use(errorHandler);

connectDB().then(() => {
  console.log('Successfully connected to DataBase');
  app.listen(PORT, () => {
    console.log(`Server started listening on port - ${PORT}`)
  });
}).catch((err: Error) => {
  console.log(`Error occurred -> ${err}`)
});
