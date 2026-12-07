import {Router} from "express";
import {loginUser} from "../modules/user/user.controller";

const atuhRoute = Router();

atuhRoute.post("/signIn", loginUser);
atuhRoute.post("/signUp", loginUser);

atuhRoute.post("/logout", () => {});

export default atuhRoute;

