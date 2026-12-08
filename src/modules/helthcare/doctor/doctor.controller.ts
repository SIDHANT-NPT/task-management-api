import { NextFunction, RequestHandler , Request, Response} from "express";
import {addNewDoctor as add} from "./doctor.service";

export const addNewDoctor: RequestHandler = add;




