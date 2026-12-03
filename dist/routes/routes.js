"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const task_controller_1 = require("../controller/task.controller");
const router = express_1.default.Router();
router.post("/add", task_controller_1.add);
router.post("/list", task_controller_1.getTaskList);
exports.default = router;
