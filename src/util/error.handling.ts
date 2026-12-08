import mongoose from "mongoose";


export const executeWithTransaction = async (callback: (session: any) => void) => {
    let session: any= await mongoose.startSession();
     session.startTransaction();

    try {
       const value = await callback(session);        
       await session.commitTransaction();
    } catch (e) {      
        if(session.abortTransaction()) {
           await session.abortTransaction(); 
        }
        throw "db error";
    } finally {
       await session.endSession();
    }
}