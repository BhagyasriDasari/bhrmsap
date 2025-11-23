// backend/src/controllers/employeeController.js
const { Employee, EmployeeTeam } = require('../models');
const writeLog = require('../utils/logger');

exports.listEmployees = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const employees = await Employee.findAll({ where: { organisation_id: orgId }});
    res.json(employees);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getEmployee = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const emp = await Employee.findOne({ where: { id, organisation_id: orgId }});
    if (!emp) return res.status(404).json({ message: 'Not found' });
    res.json(emp);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.createEmployee = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const { first_name, last_name, email, phone } = req.body;
    const employee = await Employee.create({ organisation_id: orgId, first_name, last_name, email, phone });
    await writeLog({ orgId, userId: req.user.userId, action: 'employee_created', meta: { employeeId: employee.id }});
    res.status(201).json(employee);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateEmployee = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const emp = await Employee.findOne({ where: { id, organisation_id: orgId }});
    if (!emp) return res.status(404).json({ message: 'Not found' });
    await emp.update(req.body);
    await writeLog({ orgId, userId: req.user.userId, action: 'employee_updated', meta: { employeeId: id }});
    res.json(emp);
  } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteEmployee = async (req, res) => {
  try {
    const orgId = req.user.orgId;
    const id = req.params.id;
    const emp = await Employee.findOne({ where: { id, organisation_id: orgId }});
    if (!emp) return res.status(404).json({ message: 'Not found' });
    await emp.destroy();
    await writeLog({ orgId, userId: req.user.userId, action: 'employee_deleted', meta: { employeeId: id }});
    res.json({ message: 'deleted' });
  } catch (err) { res.status(500).json({ error: err.message }); }
};
