// backend/src/utils/logger.js
const { Log } = require('../models');

async function writeLog({ orgId, userId, action, meta = {} }) {
  try {
    await Log.create({
      organisation_id: orgId,
      user_id: userId,
      action,
      meta
    });
  } catch (err) {
    console.error('Failed to write log', err);
  }
}

module.exports = writeLog;
