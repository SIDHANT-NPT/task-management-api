"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTaskList = exports.add = void 0;
const task_service_1 = require("../service/task.service");
const add = (request, response, next) => {
    (0, task_service_1.add)(request, response);
};
exports.add = add;
const getTaskList = (request, response, next) => {
    (0, task_service_1.getTaskList)(request, response);
};
exports.getTaskList = getTaskList;
