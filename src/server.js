import app from './app.js';
import { initDb, sequelize } from './utils/db.js';
import { ensureSeedAdmin } from './utils/seed.js';

const PORT = process.env.PORT || 3000;

(async () => {
  try {
    await initDb();
    await ensureSeedAdmin();
    app.listen(PORT, () => {
      console.log(`🚀 Server listening on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err);
    process.exit(1);
  }
})();
