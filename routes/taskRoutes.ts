import express from 'express';
import {
  createTask,
  getTasksByTeam,
  getTaskById,
  getTaskByUser,
  updateTask,
  deleteTask
} from '../controllers/taskController.ts';
import isAuthorized from '../middleware/isAuth.ts';
import isAdmin from '../middleware/isAdmin.ts';
import { validateTask } from '../middleware/validator.ts';
const router = express.Router();

// create task
router.post('/', isAuthorized, validateTask, createTask);

// get the tasks by team id
router.get('/team/:teamId', isAuthorized, getTasksByTeam);

// get the task by task id
router.get('/:taskId', isAuthorized, getTaskById);

// get the task by assigned user
router.get('/user/:userId', isAuthorized, getTaskByUser);

// update the task
router.patch('/:id', isAuthorized, updateTask);

//delete the task
router.delete('/:id', isAuthorized, isAdmin, deleteTask);

export default router;
