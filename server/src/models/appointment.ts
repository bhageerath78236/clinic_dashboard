import mongoose ,{Document,Schema} from "mongoose";

export interface IAppointment extends Document{
    patientName:string,
    phone:string,
    service:mongoose.Types.ObjectId,
    date:string,
    time:string,
    status:"Scheduled"|"Completed"|"No-Show"|"Cancelled",
    paid:number,
    reminderSent:number,
    discount:number
}

const appointmentSchema=new Schema<IAppointment>({
    patientName:{type:String,required:true,trim:true},
    phone:{type:String,required:true,trim:true},
    service:{type:Schema.Types.ObjectId,ref:'service',required:true},
    date:{type:String,required:true},
    time:{type:String,required:true},
    status:{type:String,enum:["Scheduled","Completed","No-Show","Cancelled"],default:"Scheduled"},
    paid:{type:Number,default:0},
    reminderSent:{type:Number,default:0},
    discount:{type:Number,default:0}
},
    {timestamps:true}
)

export const Appointment=mongoose.model<IAppointment>('appointment',appointmentSchema)