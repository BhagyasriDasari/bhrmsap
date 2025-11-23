// backend/src/routes/employees.js
const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const ctrl = require('../controllers/employeeController');

router.use(auth);

router.get('/', ctrl.listEmployees);
router.get('/:id', ctrl.getEmployee);
router.post('/', ctrl.createEmployee);
router.put('/:id', ctrl.updateEmployee);
router.delete('/:id', ctrl.deleteEmployee);

module.exports = router;
