import { NextFunction, Request ,Response} from "express";
import { login } from "./user.service";


export const loginUser = login;


