import {Router ,Request ,Response} from 'express';
import bcrypt from 'bcryptjs';
import { Employee } from '../models/staff'; 
import  Jwt  from 'jsonwebtoken';
import { verifyToken,requireAdmin } from '../middleware/auth';

const router = Router();

router.post('/register',verifyToken,requireAdmin,async(req: Request,res:Response)=>{
    try{
        const{name,phone,role,password}=req.body;

        const existing = await Employee.findOne({phone});
        if(existing){
            return res.status(400).json({message:'phone number already registered'});
        }

        const hashedPassword=await bcrypt.hash(password,10);

        const newEmployee = await Employee.create({
            name,
            phone,
            role,
            password:hashedPassword
        });

        res.status(201).json({message:'Registered successfully',id:newEmployee._id})
    }
    catch(error){
        res.status(500).json({message:'server error',error})
    }
});

router.post('/login',async(req:Request,res:Response)=>{
    try{
        const{phone,password}=req.body;
        const existing=await Employee.findOne({phone})
        if(existing){
            const ismatch=await bcrypt.compare(password,existing.password)
            if(!ismatch){
                return res.status(401).json({message:'password incorrect'});
            }
            const token=Jwt.sign(
                {userId:existing._id,access:existing.role},
                process.env.JWT_secret as string,
                {expiresIn:'30d'}
            )
            return res.status(200).json({name:existing.name,token:token,role:existing.role})
        }
        else{
            return res.status(400).json({message:'phone number not registered'});
        }
    }
    catch(error){
        res.status(500).json({message:'server error',error})
    }
})

router.get('/users',verifyToken,requireAdmin,async(req:Request,res:Response)=>{
    try {
        const users=await Employee.find().select('-password').sort({createdAt:-1})
        return res.status(200).json({all_users:users})
    } catch (error) {
        res.status(500).json({message:'service error',error})
    }
})


router.patch('/users/:id',verifyToken,requireAdmin,async(req:Request,res:Response)=>{
    try {
        const {id}=req.params

        const {name,role,password,phone}=req.body

        if(phone){
            const existing=await Employee.findOne({phone,_id:{$ne:id}})
            if(existing){
                return res.status(400).json({message:"phone number already exists"})
            }
        }

        const updates:Record<string,any> ={name,phone,role}
        if(password && password.trim()!=''){
            updates.password=await bcrypt.hash(password,10)
        }

        const updatedUser=await Employee.findByIdAndUpdate(id,updates,{returnDocument:'after',runValidators:true}).select('-password')

        if(!updatedUser){
            return res.status(404).json({message:'user not found'})
        }

        return res.status(200).json({message:'user updated',user:updatedUser})
    } 
    catch (error) {
        return res.status(500).json({error:error})
    }
})

export default router;