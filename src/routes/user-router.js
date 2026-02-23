import express from 'express';
import {
	getUsers,
	getUserById,
	postUser,
	putUserById,
	deleteUserByIdController,
	postLogin,
} from '../controllers/user-controller.js';

const userRouter = express.Router();

// Käyttäjäresurssin perusreitit.
userRouter.route('/')
// Hakee kaikki käyttäjät.
.get(getUsers)
// Lisää uuden käyttäjän.
.post(postUser);

// Kirjautumisreitti.
userRouter.post('/login', postLogin);

// Yhden käyttäjän haku, päivitys ja poisto id:n perusteella.
userRouter.route('/:id').get(getUserById).put(putUserById).delete(deleteUserByIdController);

export default userRouter;
