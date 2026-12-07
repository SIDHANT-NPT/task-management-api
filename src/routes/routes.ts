import express from "express";
import {add, getTaskList, findSingleTask, update, deleteTask, getDashboard} from "../modules/task/task.controller";


const router = express.Router();

router.post("/add", add);
router.post("/list", getTaskList)
router.post("/findSingleTask", findSingleTask);
router.post("/update", update);
router.post("/delete", deleteTask);
router.post("/getDashbordList", getDashboard);

export default router;

