// backend/src/routes/teams.js
const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/teamController');
const { Employee, Team, EmployeeTeam } = require('../models');
const writeLog = require('../utils/logger');

router.use(auth);

router.get('/', ctrl.listTeams);
router.get('/:id', ctrl.getTeam);
router.post('/', ctrl.createTeam);
router.put('/:id', ctrl.updateTeam);
router.delete('/:id', ctrl.deleteTeam);

// assign employee(s) to a team — supports single or batch
router.post('/:teamId/assign', async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const teamId = req.params.teamId;
    const team = await Team.findOne({ where: { id: teamId, organisation_id: orgId }});
    if (!team) return res.status(404).json({ message: 'Team not found' });

    const { employeeId, employeeIds } = req.body;
    const ids = employeeIds || (employeeId ? [employeeId] : []);
    if (!ids.length) return res.status(400).json({ message: 'No employees provided' });

    // verify employees belong to org
    const employees = await Employee.findAll({ where: { id: ids, organisation_id: orgId }});
    const foundIds = employees.map(e => e.id);
    const toCreate = foundIds.map(eid => ({ employee_id: eid, team_id: teamId }));
    for (const entry of toCreate) {
      await EmployeeTeam.findOrCreate({ where: entry, defaults: entry });
    }

    await writeLog({ orgId, userId: req.user.userId, action: 'assign_employees_to_team', meta: { teamId, employeeIds: foundIds }});
    res.json({ assigned: foundIds });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

// unassign
router.post('/:teamId/unassign', async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const teamId = req.params.teamId;
    const { employeeId, employeeIds } = req.body;
    const ids = employeeIds || (employeeId ? [employeeId] : []);
    if (!ids.length) return res.status(400).json({ message: 'No employees provided' });

    // delete records that match employee ids and team and org ownership (via employee)
    await EmployeeTeam.destroy({
      where: { team_id: teamId, employee_id: ids }
    });

    await writeLog({ orgId, userId: req.user.userId, action: 'unassign_employees_from_team', meta: { teamId, employeeIds: ids }});
    res.json({ unassigned: ids });
  } catch (err) { res.status(500).json({ error: err.message }); }
});

module.exports = router;
