import express from "express"
import { signUp , login , updateUser , logout } from "../controller/userController.js"
import isAuth from "../middleware/isAuthenicated.js";

const router = express.Router();

router.route("/").post(signUp)
router.route("/login").post(login)
router.route("/:id").put(isAuth ,updateUser)
router.route("/logout").get(isAuth ,logout)
export default router