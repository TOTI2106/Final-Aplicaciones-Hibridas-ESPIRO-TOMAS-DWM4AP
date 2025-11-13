const express = require('express');
const { getUserTeams, createTeam, updateTeam, deleteTeam } = require('../controllers/teamController');
const auth = require('../middleware/auth');

const router = express.Router();

router.get('/', auth, getUserTeams);
router.post('/', auth, createTeam);
router.put('/:id', auth, updateTeam);
router.delete('/:id', auth, deleteTeam);

module.exports = router;