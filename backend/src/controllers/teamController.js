// backend/src/controllers/teamController.js
const { Team, Employee, EmployeeTeam } = require('../models');
const writeLog = require('../utils/logger');

exports.listTeams = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const teams = await Team.findAll({
      where: { organisation_id: orgId },
      include: [{ model: Employee, through: { attributes: [] } }]
    });
    res.json(teams);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getTeam = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const team = await Team.findOne({
      where: { id, organisation_id: orgId },
      include: [{ model: Employee, through: { attributes: [] } }]
    });
    if (!team) return res.status(404).json({ message: 'Not found' });
    res.json(team);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createTeam = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const { name, description } = req.body;
    const team = await Team.create({ organisation_id: orgId, name, description });
    await writeLog({ orgId, userId: req.user.userId, action: 'team_created', meta: { teamId: team.id }});
    res.status(201).json(team);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateTeam = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const team = await Team.findOne({ where: { id, organisation_id: orgId }});
    if (!team) return res.status(404).json({ message: 'Not found' });
    await team.update(req.body);
    await writeLog({ orgId, userId: req.user.userId, action: 'team_updated', meta: { teamId: id }});
    res.json(team);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteTeam = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const team = await Team.findOne({ where: { id, organisation_id: orgId }});
    if (!team) return res.status(404).json({ message: 'Not found' });
    await team.destroy();
    await writeLog({ orgId, userId: req.user.userId, action: 'team_deleted', meta: { teamId: id }});
    res.json({ message: 'deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
