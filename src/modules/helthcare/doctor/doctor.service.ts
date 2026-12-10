
import { NextFunction, RequestHandler , Request, Response} from "express";
import Doctor from "./doctor.model";
import { executeWithTransaction } from "../../../util/error.handling";

export const addNewDoctor =  (request: Request, response: Response) => {
    
    executeWithTransaction(async (session) => {
      const add = await new Doctor(request.body).save();
      if(add) {
            response.status(202).json({
                msg: "New Doctor is added"
            })
      }
      return add;
    })
};
    

export const getDoctorsList = async (req: Request, res: Response) => {
    const doctorList = await Doctor.find();

    if(doctorList) {
      res.status(200).json(doctorList);
    }
}







