import {Router} from "express";
import {addNewDoctor, doctorsList} from "../modules/helthcare/doctor/doctor.controller";

const router = Router();

router.post("/AddNewDoctor", addNewDoctor);
router.post("/doctor-list", doctorsList);

export default router;