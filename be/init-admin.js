// init-admin.js
const path = require('path');
const bcrypt = require('bcryptjs');
const Database = require('better-sqlite3');

const db = new Database(path.join(__dirname, 'products.db'));
console.log('Подключение к базе данных успешно.');

const initAdminTable = async () => {
  try {
    db.exec(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        role TEXT DEFAULT 'admin',
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TRIGGER IF NOT EXISTS update_admin_users_updated_at
        AFTER UPDATE ON admin_users
        FOR EACH ROW
      BEGIN
        UPDATE admin_users SET updated_at = CURRENT_TIMESTAMP WHERE id = NEW.id;
      END;
    `);

    const hashedPassword = await bcrypt.hash('admin123', 10);

    const info = db
      .prepare('INSERT OR IGNORE INTO admin_users (username, password, role) VALUES (?, ?, ?)')
      .run('admin', hashedPassword, 'admin');

    console.log(
      `Администратор ${info.changes > 0 ? 'создан' : 'уже существует'}: admin / admin123`
    );
    console.log('Таблица администраторов успешно инициализирована');
  } catch (error) {
    console.error('Ошибка при инициализации таблицы администраторов:', error);
  } finally {
    db.close();
  }
};

initAdminTable();