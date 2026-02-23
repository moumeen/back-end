import promisePool from '../utils/database.js';

// Hakee kaikki käyttäjät ilman salasanaa.
const listAllUsers = async () => {
  try {
    const sql = 'SELECT user_id, username, email, created_at, user_level FROM Users';
    const [rows] = await promisePool.query(sql);
    return rows;
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Hakee yhden käyttäjän id:n perusteella ilman salasanaa.
const findUserById = async (id) => {
  try {
    const sql = 'SELECT user_id, username, email, created_at, user_level FROM Users WHERE user_id = ?';
    const [rows] = await promisePool.execute(sql, [id]);
    return rows[0];
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Lisää uuden käyttäjän tietokantaan.
const addUser = async (user) => {
  const {username, password, email, user_level} = user;
  const sql = 'INSERT INTO Users (username, password, email, user_level) VALUES (?, ?, ?, ?)';
  const params = [username, password, email, user_level || 'regular'];
  try {
    const [result] = await promisePool.execute(sql, params);
    return {user_id: result.insertId};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Päivittää käyttäjän tiedot id:n perusteella.
const updateUserById = async (id, user) => {
  const {username, password, email, user_level} = user;
  const sql = `UPDATE Users
               SET username = ?, password = ?, email = ?, user_level = ?
               WHERE user_id = ?`;
  const params = [username, password, email, user_level || 'regular', id];
  try {
    const [result] = await promisePool.execute(sql, params);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Poistaa käyttäjän id:n perusteella.
const deleteUserById = async (id) => {
  try {
    const sql = 'DELETE FROM Users WHERE user_id = ?';
    const [result] = await promisePool.execute(sql, [id]);
    return {affectedRows: result.affectedRows};
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

// Hakee käyttäjän kirjautumista varten käyttäjänimen perusteella.
const findUserByUsername = async (username) => {
  try {
    const sql = 'SELECT * FROM Users WHERE username = ?';
    const [rows] = await promisePool.execute(sql, [username]);
    return rows[0];
  } catch (e) {
    console.error('error', e.message);
    return {error: e.message};
  }
};

export {
  listAllUsers,
  findUserById,
  addUser,
  updateUserById,
  deleteUserById,
  findUserByUsername,
};
