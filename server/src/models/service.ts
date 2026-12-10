import mongoose ,{ Document,Schema } from "mongoose";

export interface Iservice extends Document{
    name:string,
    cost:number,
    duration:number,
    isActive:boolean
}

const serviceSchema=new Schema<Iservice>({
    name:{type:String,required:true,trim:true},
    cost:{type:Number,required:true},
    duration:{type:Number,required:true},
    isActive:{type:Boolean,required:true,default:true}
},
    {timestamps:true}
)

export const Service=mongoose.model<Iservice>('service',serviceSchema)