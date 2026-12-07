import { NextFunction, RequestHandler } from "express";
import Task from "../../modules/task/Task.model";
import {
    add as addTask,
    getTaskList as taskList, 
    findSingleTask as singleTask, 
    updateTask,
    deleteTask as DeleteTask,
    getDashboardList,
} from "../../modules/task/task.service"


export const add: RequestHandler = (request , response, next) => {
  addTask(request, response);
}

export const getTaskList: RequestHandler = (request, response, next) => {
  taskList(request, response)
}

export const findSingleTask: RequestHandler = (request, response, next) => {
  singleTask(request, response)
}

export const update: RequestHandler = (request, response, next) => {
  updateTask(request, response)
}

export const deleteTask: RequestHandler = (request, response, next) => {
  DeleteTask(request, response);
}

export const getDashboard: RequestHandler = (request, response, next) => {
getDashboardList(request, response);
}
