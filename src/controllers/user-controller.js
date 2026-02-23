import {
  listAllUsers,
  findUserById,
  addUser,
  updateUserById,
  deleteUserById,
  findUserByUsername,
} from '../models/user-model.js';

// Palauttaa kaikki käyttäjät ilman salasanoja.
const getUsers = async (req, res) => {
  const result = await listAllUsers();
  if (!result.error) {
    return res.json(result);
  }
  res.status(500);
  res.json(result);
};

// Palauttaa yhden käyttäjän id:n perusteella.
const getUserById = async (req, res) => {
  const user = await findUserById(req.params.id);
  if (user?.error) {
    res.status(500);
    return res.json(user);
  }
  if (user) {
    return res.json(user);
  }
  res.sendStatus(404);
};

// Lisää uuden käyttäjän tietokantaan.
const postUser = async (req, res) => {
  const {username, password, email, user_level} = req.body;
  if (!(username && password && email)) {
    return res.status(400).json({error: 'required fields missing'});
  }

  const result = await addUser({username, password, email, user_level});
  if (result.user_id) {
    res.status(201);
    return res.json({message: 'new user added', user_id: result.user_id});
  }
  res.status(500);
  res.json(result);
};

// Päivittää käyttäjän id:n perusteella.
const putUserById = async (req, res) => {
  const {username, password, email, user_level} = req.body;
  if (!(username && password && email)) {
    return res.status(400).json({error: 'required fields missing'});
  }

  const result = await updateUserById(req.params.id, {username, password, email, user_level});
  if (result.error) {
    res.status(500);
    return res.json(result);
  }
  if (result.affectedRows > 0) {
    return res.json({message: 'user updated'});
  }
  res.sendStatus(404);
};

// Poistaa käyttäjän id:n perusteella.
const deleteUserByIdController = async (req, res) => {
  const result = await deleteUserById(req.params.id);
  if (result.error) {
    res.status(500);
    return res.json(result);
  }
  if (result.affectedRows > 0) {
    return res.sendStatus(204);
  }
  res.sendStatus(404);
};

// Tarkistaa käyttäjän kirjautumistiedot.
const postLogin = async (req, res) => {
  const {username, password} = req.body;
  const user = await findUserByUsername(username);
  if (user?.error) {
    res.status(500);
    return res.json(user);
  }
  if (user) {
    if (user.password === password) {
      delete user.password;
      return res.json({message: 'login ok', user});
    }
    return res.status(403).json({error: 'invalid password'});
  }
  res.status(404).json({error: 'user not found'});
};

export {
  getUsers,
  getUserById,
  postUser,
  putUserById,
  deleteUserByIdController,
  postLogin,
};
