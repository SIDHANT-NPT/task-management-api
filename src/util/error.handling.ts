import mongoose from "mongoose";


export const handleRollbackCommit = async (callback: (session: any) => void) => {
    let session: any= await mongoose.startSession();
     session.startTransaction();

    try {
       const value = await callback(session);
        console.log("called 1");
        
        // await session.commitTransaction();
    } catch (e) {
        if(session.abortTransaction()) {
           await session.abortTransaction(); 
        }
        throw "db error";
    } finally {
       await session.endSession();
    }
}