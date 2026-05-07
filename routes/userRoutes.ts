import express from 'express';
import {
  approveUserProfile,
  getAllUsers,
  getUserProfile,
  removeUser,
  updateUserProfile,
  userLogin,
  userSignup
} from '../controllers/userController.ts';
import isAuthorized from '../middleware/isAuth.ts';
import isAdmin from '../middleware/isAdmin.ts';
import { validateSignUp } from '../middleware/validator.ts';
const router = express.Router();

// get all users
router.get('/', isAuthorized, isAdmin, getAllUsers);

// user sign up
router.post('/signup', validateSignUp, userSignup);

// user login
router.post('/login', userLogin);

// get user profile
router.get('/profile', isAuthorized, getUserProfile);

// Update specific allowed fields for the logged-in user.
router.patch('/profile', isAuthorized, updateUserProfile);

// Admin action to change a user's status to active.
router.patch('/approve/:id', isAuthorized, isAdmin, approveUserProfile);

// Admin action to remove a user from the system.
router.delete('/:id', isAuthorized, isAdmin, removeUser);

export default router;
