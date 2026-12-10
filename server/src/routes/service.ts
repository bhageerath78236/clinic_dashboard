import { Router,Request,Response } from "express";
import { verifyToken } from "../middleware/auth";
import { Service } from "../models/service";

const router=Router();

router.use(verifyToken);

router.get('/getAll',async(req:Request,res:Response)=>{
    try{
    const allget=await Service.find()
    res.status(200).json({all_services:allget})
    }
    catch(error){
        return res.status(501).json({"error":error})
    }
})

router.post('/newService',async(req:Request,res:Response)=>{
    try{
    const {name,cost,duration,isActive}=req.body;

    const existing = await Service.findOne({name})

    if(existing){
        return res.status(400).json({message:'service already registered'});
    }

    const newService=await Service.create({
        name,
        cost,
        duration,
        isActive:isActive===''|| isActive==null ? undefined:isActive
    })

    return res.status(201).json({message:"service created",id:newService._id})
    }
    catch(error){
        return res.status(501).json({"error":error})
    }
})

router.patch('/updatingService/:id',async(req:Request,res:Response)=>{
    try{
        const id=req.params.id

        const updated_service=await Service.findByIdAndUpdate(id,req.body,{returnDocument:"after",runValidators:true})
        
        if(!updated_service){
            return res.status(404).json({message:"service not found",service:updated_service})
        }



        return res.status(200).json({message:"service updated",service:updated_service})

    }
    catch(error){
        return res.status(500).json({"error":error})
    }
})



export default router;