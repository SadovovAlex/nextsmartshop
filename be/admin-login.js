// admin-login.js
const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('./database');

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// Middleware: проверка существования таблицы admin_users
const ensureAdminTableExists = (req, res, next) => {
  try {
    const row = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='admin_users'")
      .get();
    if (!row) {
      return res.status(500).json({ message: 'Таблица администраторов не создана' });
    }
    next();
  } catch (err) {
    console.error('ensureAdminTableExists error:', err);
    return res.status(500).json({ message: 'Ошибка базы данных' });
  }
};

// Регистрация администратора
router.post('/register', ensureAdminTableExists, async (req, res) => {
  try {
    const { username, password, role = 'admin' } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Логин и пароль обязательны' });
    }

    const existingUser = db
      .prepare('SELECT id FROM admin_users WHERE username = ?')
      .get(username);

    if (existingUser) {
      return res.status(400).json({ message: 'Пользователь с таким логином уже существует' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const info = db
      .prepare('INSERT INTO admin_users (username, password, role) VALUES (?, ?, ?)')
      .run(username, hashedPassword, role);

    const userId = info.lastInsertRowid;

    const token = jwt.sign(
      { userId, username, role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Администратор успешно создан',
      user: { id: userId, username, role },
      token,
    });
  } catch (error) {
    console.error('Ошибка при регистрации администратора:', error);
    res.status(500).json({ message: 'Внутренняя ошибка сервера' });
  }
});

// Вход администратора
router.post('/login', ensureAdminTableExists, async (req, res) => {
  try {
    console.log('=== /login START ===');
    console.log('content-type:', req.headers['content-type']);
    console.log('body type:', typeof req.body);
    console.log('body:', req.body);
    console.log('has username:', !!req.body?.username, 'has password:', !!req.body?.password);

    const { username, password } = req.body || {};

    if (!username || !password) {
      return res.status(400).json({ message: 'Логин и пароль обязательны' });
    }

    const admin = db
      .prepare('SELECT id, username, password, role FROM admin_users WHERE username = ?')
      .get(username);

    console.log('admin found:', admin ? { id: admin.id, username: admin.username, role: admin.role, pwType: typeof admin.password, pwLen: admin.password?.length } : null);

    if (!admin) {
      return res.status(401).json({ message: 'Неверный логин или пароль' });
    }

    console.log('about to bcrypt.compare');
    const isPasswordValid = await bcrypt.compare(password, admin.password);
    console.log('bcrypt.compare result:', isPasswordValid);

    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Неверный логин или пароль' });
    }

    console.log('about to jwt.sign, JWT_SECRET type:', typeof JWT_SECRET, 'len:', JWT_SECRET?.length);
    const token = jwt.sign(
      { userId: admin.id, username: admin.username, role: admin.role },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log('=== /login SUCCESS ===');
    res.json({
      message: 'Успешный вход',
      user: { id: admin.id, username: admin.username, role: admin.role },
      token,
    });
  } catch (error) {
    console.error('=== /login CATCH ===');
    console.error('error name:', error.name);
    console.error('error message:', error.message);
    console.error('error stack:', error.stack);
    res.status(500).json({ message: 'Внутренняя ошибка сервера' });
  }
});

// Проверка токена
router.get('/verify', (req, res) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) {
    return res.status(401).json({ message: 'Токен не предоставлен' });
  }

  jwt.verify(token, JWT_SECRET, (err, decoded) => {
    if (err) {
      return res.status(401).json({ message: 'Недействительный токен' });
    }
    res.json({ user: decoded });
  });
});

module.exports = router;