const router = require('express').Router();
const auth = require('../middlewares/authMiddleware');
const Log = require('../models/log');

router.use(auth);

router.get('/', async (req, res) => {
  const logs = await Log.findAll({
    where: { organisation_id: req.user.orgId }
  });
  res.json(logs);
});

module.exports = router;
