"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDashboard = exports.deleteTask = exports.update = exports.findSingleTask = exports.getTaskList = exports.add = void 0;
const task_service_1 = require("../service/task.service");
const add = (request, response, next) => {
    (0, task_service_1.add)(request, response);
};
exports.add = add;
const getTaskList = (request, response, next) => {
    (0, task_service_1.getTaskList)(request, response);
};
exports.getTaskList = getTaskList;
const findSingleTask = (request, response, next) => {
    (0, task_service_1.findSingleTask)(request, response);
};
exports.findSingleTask = findSingleTask;
const update = (request, response, next) => {
    (0, task_service_1.updateTask)(request, response);
};
exports.update = update;
const deleteTask = (request, response, next) => {
    (0, task_service_1.deleteTask)(request, response);
};
exports.deleteTask = deleteTask;
const getDashboard = (request, response, next) => {
    (0, task_service_1.getDashboardList)(request, response);
};
exports.getDashboard = getDashboard;
