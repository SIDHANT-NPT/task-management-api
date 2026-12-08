import { NextFunction, Request ,RequestHandler,Response} from "express";
import { login } from "./user.service";


export const loginUser: RequestHandler = (req: Request, res: Response, next: NextFunction) => {
    login(req, res);
};


