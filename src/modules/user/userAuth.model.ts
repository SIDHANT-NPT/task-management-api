import mongoose, { Schema} from "mongoose";

interface IAuth {
    user_name: string,
    user_email: string,
    password: string,
    token: String,
};



const authSchema =new Schema<IAuth>({
    user_name: {
        type: String
    },
    
    user_email: {
        type: String,
        required: true
    },
     
    password: {
        type: String,
        required: true
    },

    token: String,
})


export default mongoose.model<IAuth>("User", authSchema)





