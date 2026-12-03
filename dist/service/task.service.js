"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTaskList = exports.add = void 0;
const Task_1 = __importDefault(require("../module/Task"));
const add = async (request, response) => {
    console.log(request.body);
    const task = new Task_1.default(request.body);
    try {
        const dbSave = await task.save();
        response.status(202).json({
            msg: "Record is saved successfully",
            data: dbSave
        });
    }
    catch (e) {
        response.status(500).json({
            msg: "Internal server error"
        });
    }
};
exports.add = add;
const getTaskList = async (request, response) => {
    try {
        const findAllRecords = await Task_1.default.find();
        console.log(findAllRecords);
        response.status(200).json({
            list: findAllRecords
        });
    }
    catch (e) {
        response.status(500).json({
            msg: "Internal server error!!"
        });
    }
};
exports.getTaskList = getTaskList;
