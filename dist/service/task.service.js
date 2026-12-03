"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboardList = exports.deleteTask = exports.updateTask = exports.findSingleTask = exports.getTaskList = exports.add = void 0;
const Task_1 = __importDefault(require("../module/Task"));
const error_handling_1 = require("../util/error.handling");
const add = async (request, response) => {
    const task = new Task_1.default(request.body);
    (0, error_handling_1.handleRollbackCommit)(async (session) => {
        const dbSave = await task.save({ session });
        response.status(202).json({
            msg: "Record is saved successfully",
            data: dbSave
        });
    });
    // try {
    //  const dbSave = await task.save();
    // response.status(202).json({
    //     msg: "Record is saved successfully",
    //     data: dbSave
    // })
    // } catch (e) {
    //     response.status(500).json({
    //         msg: "Internal server error"
    //     })
    // }
};
exports.add = add;
const getTaskList = async (request, response) => {
    try {
        const findAllRecords = await Task_1.default.find();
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
const findSingleTask = async (request, response) => {
    try {
        const findSingleTask = await Task_1.default.findById(request.body._id);
        response.status(200).json({
            ...findSingleTask
        });
    }
    catch (e) {
        response.status(500).send("Internal server error");
    }
};
exports.findSingleTask = findSingleTask;
const updateTask = async (request, response) => {
    (0, error_handling_1.handleRollbackCommit)(async (session) => {
        console.log("called 2");
        const updatedUserRes = await Task_1.default.findByIdAndUpdate(request.body._id, {
            $set: request.body
        }, { session });
        if (updatedUserRes) {
            response.status(200).json({
                data: updatedUserRes,
                msg: "Record is updated"
            });
        }
        else {
            response.status(500).json({
                msg: "Something went wrong!!"
            });
        }
        console.log(updatedUserRes);
    });
    // try {
    //     const updatedUserRes = await Task.findByIdAndUpdate(request.body._id, {
    //         $set: request.body
    //     });
    //     if(updatedUserRes) {
    //         response.status(200).json({
    //             data: updatedUserRes,
    //             msg: "Record is updated"
    //         })
    //     } else {
    //         response.status(500).json({
    //             msg: "Something went wrong!!"
    //         })
    //     }
    //     console.log(updatedUserRes);
    // } catch (e) {
    //     response.status(500).json({
    //         msg: "Internal server error"
    //     });
    // }
};
exports.updateTask = updateTask;
const deleteTask = async (request, response) => {
    (0, error_handling_1.handleRollbackCommit)(async (session) => {
        const deletedTask = await Task_1.default.findByIdAndDelete(request.body._id, { session });
        if (deletedTask) {
            response.status(200).json({
                msg: "Record is deleted susscessfully"
            });
        }
        else {
            response.status(500).json({
                msg: "Something went wrong!!"
            });
        }
    });
    //    try {
    //        const deletedTask = await Task.findByIdAndDelete(request.body._id);
    //        if (deletedTask) {
    //         response.status(200).json({
    //             msg: "Record is deleted susscessfully"
    //         })
    //        } else {
    //         response.status(500).json({
    //             msg: "Something went wrong!!"
    //         })
    //        }
    //    }catch(e) {
    //     response.status(500).json({
    //         msg: "Internal server error"
    //     })
    //    }
};
exports.deleteTask = deleteTask;
const getDashboardList = async (request, response) => {
    try {
        const findAllRecords = await Task_1.default.find();
        console.log(findAllRecords);
        if (findAllRecords) {
            const request = [
                {
                    count: findAllRecords.length,
                    name: "Total"
                },
                {
                    count: findAllRecords.filter(value => value.priority.toLowerCase() == "low").length,
                    name: 'Low'
                },
                {
                    count: findAllRecords.filter(value => value.priority.toLowerCase() == "high").length,
                    name: "High"
                },
                {
                    count: findAllRecords.filter(value => value.priority.toLowerCase() == "     ").length,
                    name: "Medium"
                }
            ];
            response.status(200).json(request);
        }
    }
    catch (e) {
    }
};
exports.getDashboardList = getDashboardList;
