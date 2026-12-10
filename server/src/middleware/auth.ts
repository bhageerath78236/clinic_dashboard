import { NextFunction, Request, Response } from "express";
import  Jwt  from "jsonwebtoken";

export interface Irequest extends Request{
    user?:{userId:string,access:string}
}

export const requireAdmin=(req:Irequest,res:Response,next:NextFunction)=>{
    if(req.user?.access!='admin'){
        return res.status(403).json({message:"admin access required"})
    }
    next()
} 


export const verifyToken=(req:Irequest,res:Response,next:NextFunction)=>{
    const token=req.headers.authorization?.split(' ')[1]
    if(!token){
        return res.status(401).json({message:'no token found'})
    }
    try{
        const decoded=Jwt.verify(token,process.env.JWT_secret as string) as {userId:string,access:string}
        req.user=decoded
        next()
    }
    catch(error){
        res.status(401).json({message:'invalid token'})
    }
}