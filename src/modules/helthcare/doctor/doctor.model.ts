import mongoose, {Schema} from "mongoose";

interface IDoctor {
    doctor_name: string,
    specialty: string,
    experience: string,
    fee: string,
    mobile_number: string,
    email_id: string
}

const schemaDefine = new Schema<IDoctor>({
 doctor_name: {
    type: String,
    required: true
 },
  specialty: {
     type: String,
    required: true
  },
  experience: {
     type: String,
     required: true
  }, 
  fee: {
     type: String,
     required: true
  },
  mobile_number: {
     type: String,
     required: true
  },
  email_id: {
    type: String,
    required: true
  }
});

export default mongoose.model<IDoctor>("doctor", schemaDefine);



