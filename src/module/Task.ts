import mongoose from "mongoose";


const Schema = mongoose.Schema;

export interface ITask {
    title: string,
    notes: string,
    priority: string,
    due_date: string,
}

const schemaDefine = new Schema<ITask>({
    title: {
        type: String,
        required: true
    },
    notes: {
        type: String,
        required: true
    }, 
    priority: {
        type: String,
        required: true
    },
     due_date: {
        type: String,
        required: true
     }
});

const Task = mongoose.model<ITask>("Task", schemaDefine)
export default Task;


