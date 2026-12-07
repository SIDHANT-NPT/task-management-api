import { Request, RequestHandler, Response } from "express";
import Task from "./Task.model";
import {executeWithTransaction} from "../../util/error.handling";

export const add = async (request: Request, response: Response) => {
    const task = new Task(request.body);
    executeWithTransaction(async (session) => {
        const dbSave = await task.save({session});
        response.status(202).json({
            msg: "Record is saved successfully",
            data: dbSave
        });
        return dbSave;
    })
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


export const updateTask =  (request: Request, response: Response) => {

    executeWithTransaction(async (session) => {
      
     try {
         const updatedUserRes = await Task.findByIdAndUpdate(request.body._id, {
            $set: request.body
        }, {session});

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
         return updatedUserRes;
     }catch(e) {
        console.log(e);
        
     }
    })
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
}

export const deleteTask = async (request: Request, response: Response) => {
    executeWithTransaction(async (session) => {
        const deletedTask = await Task.findByIdAndDelete(request.body._id, {session});
        if (deletedTask) {
            response.status(200).json({
            msg: "Record is deleted susscessfully"
        })
        } else {
            response.status(500).json({
            msg: "Something went wrong!!"
         })
        };

        return deletedTask;
    })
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
                    count: findAllRecords.filter(value => value.priority.toLowerCase() == "     ").length,
                    name: "Medium"
                }
            ]
            response.status(200).json(request)
        }
    }catch(e) {

    }
}
