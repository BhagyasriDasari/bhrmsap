const sequelize = require('../src/config/db');

(async () => {
  try {
    console.log('Connecting to DB (via Sequelize)...');
    await sequelize.authenticate();
    console.log('Connected. Running safe cleanup...');
    // Turn off FK checks so we can drop leftover temp tables safely
    await sequelize.query('PRAGMA foreign_keys = OFF;');
    // Drop the leftover backup table if it exists
    await sequelize.query('DROP TABLE IF EXISTS organisations_backup;');
    // Re-enable FK checks
    await sequelize.query('PRAGMA foreign_keys = ON;');
    console.log('Cleanup complete.');
    await sequelize.close();
    process.exit(0);
  } catch (err) {
    console.error('Error during cleanup:', err);
    try { await sequelize.close(); } catch(e){/* ignore */ }
    process.exit(1);
  }
})();
