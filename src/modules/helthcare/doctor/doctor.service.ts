
import { NextFunction, RequestHandler , Request, Response} from "express";
import Doctor from "./doctor.model";
import { executeWithTransaction } from "../../../util/error.handling";

export const addNewDoctor =  (request: Request, response: Response) => {
    
    executeWithTransaction(async (session) => {
      const add = await new Doctor(request.body).save();
      if(add) {

      }
      return add;
    })
}







