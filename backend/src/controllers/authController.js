const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Organisation = require('../models/organisation');
const User = require('../models/user');
const Log = require('../models/log');

exports.register = async (req, res) => {
  const { orgName, adminName, email, password } = req.body;
  try {
    const org = await Organisation.create({ name: orgName });
    const password_hash = await bcrypt.hash(password, 10);

    const user = await User.create({
      organisation_id: org.id,
      email,
      password_hash,
      name: adminName
    });

    await Log.create({
      organisation_id: org.id,
      user_id: user.id,
      action: 'organisation_created',
      meta: { email }
    });

    const token = jwt.sign(
      { userId: user.id, orgId: org.id },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({ token });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email } });
  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) return res.status(401).json({ message: 'Invalid credentials' });

  const token = jwt.sign(
    { userId: user.id, orgId: user.organisation_id },
    process.env.JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({ token });
};
