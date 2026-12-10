import { NextFunction, RequestHandler , Request, Response} from "express";
import {addNewDoctor as add, getDoctorsList as list} from "./doctor.service";

export const addNewDoctor: RequestHandler = add;
export const doctorsList: RequestHandler = list;


