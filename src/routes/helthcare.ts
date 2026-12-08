import {Router} from "express";
import {addNewDoctor} from "../modules/helthcare/doctor/doctor.controller";

const router = Router();

router.post("/AddNewDoctor", addNewDoctor);

export default router;