import mongoose from "mongoose";


export const dbConnection = () => {
    return mongoose.connect("mongodb+srv://nodejs:db@cluster0.xgrdo1p.mongodb.net/taskboard_db")
}