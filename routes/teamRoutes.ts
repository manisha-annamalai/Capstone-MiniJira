import express from 'express';
import {
  addMember,
  createTeam,
  getAllTeams,
  getTeamById
} from '../controllers/teamController.ts';
import isAuthorized from '../middleware/isAuth.ts';
import isAdmin from '../middleware/isAdmin.ts';
import { validateTeam } from '../middleware/validator.ts';
const router = express.Router();

//get all teams
router.get('/', isAuthorized, isAdmin, getAllTeams);

// get team by id
router.get('/:id', isAuthorized, getTeamById);

// create team
router.post('/', isAuthorized, isAdmin, validateTeam, createTeam);

// add member
router.patch('/:teamId/members', isAuthorized, isAdmin, addMember);

export default router;
