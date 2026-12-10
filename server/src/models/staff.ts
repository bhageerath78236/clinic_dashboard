import mongoose, {Schema,Document} from "mongoose";

export interface IEmployee extends Document{
    name:string;
    phone:string;
    role:'admin' | 'receptionist';
    password:string;
}

const EmployeeSchema=new Schema<IEmployee>({
    name:{type:String,required:true,trim:true},
    phone:{type:String,required:true,unique:true,trim:true},
    role:{type:String,required:true,enum:['admin','receptionist'],trim:true},
    password:{type:String,required:true,trim:true}
},
    {timestamps:true}
);

export const Employee=mongoose.model<IEmployee>('Employee',EmployeeSchema);