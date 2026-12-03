import { Request, RequestHandler, Response } from "express";
import Task from "../module/Task";

export const add = async (request: Request, response: Response) => {
    const task = new Task(request.body);
    try {
        const dbSave = await task.save();
        response.status(202).json({
            msg: "Record is saved successfully",
            data: dbSave
        })
    } catch (e) {
        response.status(500).json({
            msg: "Internal server error"
        })
    }
}

export const getTaskList = async (request: Request, response: Response) => {
    try {
        const findAllRecords = await Task.find();
        response.status(200).json({
            list: findAllRecords
        });
    } catch (e) {
        response.status(500).json({
            msg: "Internal server error!!"
        });
    }
}

export const findSingleTask = async (request: Request, response: Response) => {
    try {
        const findSingleTask = await Task.findById(request.body._id);
        response.status(200).json({
            ...findSingleTask
        });

    } catch (e) {
        response.status(500).send("Internal server error");
    }
}


export const updateTask = async (request: Request, response: Response) => {
    try {
        const updatedUserRes = await Task.findByIdAndUpdate(request.body._id, {
            $set: request.body
        });

        if(updatedUserRes) {
            response.status(200).json({
                data: updatedUserRes,
                msg: "Record is updated"
            })
        } else {
            response.status(500).json({
                msg: "Something went wrong!!"
            })
        }
        console.log(updatedUserRes);
        
    } catch (e) {
        response.status(500).json({
            msg: "Internal server error"
        });
    }
}

export const deleteTask = async (request: Request, response: Response) => {
   try {
       const deletedTask = await Task.findByIdAndDelete(request.body._id);
       if (deletedTask) {
        response.status(200).json({
            msg: "Record is deleted susscessfully"
        })
       } else {
        response.status(500).json({
            msg: "Something went wrong!!"
        })
       }
   }catch(e) {
    response.status(500).json({
        msg: "Internal server error"
    })
   }
} 


export const getDashboardList = async (request: Request, response: Response) => {
    try {
        const findAllRecords = await Task.find();
        console.log(findAllRecords);
        
        if(findAllRecords) {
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
                    count: findAllRecords.filter(value => value.priority.toLowerCase() == "medimum").length,
                    name: "Medium"
                }
            ]
            response.status(200).json(request)
        }
    }catch(e) {

    }
}