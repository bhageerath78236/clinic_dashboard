import { Request,Response,Router } from "express";
import { verifyToken } from "../middleware/auth";
import { Appointment } from "../models/appointment";

const router=Router()

router.use(verifyToken);

const getLocalToday=()=>{
    const d= new Date()
    const year=d.getFullYear()
    const month =String(d.getMonth()+1).padStart(2,'0')
    const day=String(d.getDate()).padStart(2,'0')
    return `${year}-${month}-${day}`
}

router.get('/stats',async(req:Request,res:Response)=>{
    try{
        const Tdate=req.query.date as string || getLocalToday();

        const getAll=await Appointment.find({date:Tdate,status:{$ne :'Cancelled'}}).sort({date:1,time:1})

        if(getAll.length==0){
            return res.status(200).json({totalAppointments:0,completedCount:0,no_show_count:0,totalRevenue:0})
        }

        const totalAppointments=getAll.length

        const completedCount =getAll.filter((appoint)=>{
            return appoint.status=='Completed'
        })

        const no_show_count=getAll.filter((appoint)=>{
            return appoint.status=='No-Show'
        })

        const totalRevenue=getAll.reduce((total,appoint)=>{
            if(!appoint.paid) return total
            return total +appoint.paid
        },0)

        res.status(200).json({totalAppointments:totalAppointments,completedCount:completedCount.length,no_show_count:no_show_count.length,totalRevenue:totalRevenue})
    }
    catch(error){
        res.status(500).json({error:error})
    }
    
})

router.get('/showAppointments',async(req:Request,res:Response)=>{
    try{
        const {date,status}=req.query

        const filter: Record<string,any>={};

        if(date){
            filter.date=date
        }

        if(status){
            filter.status=status
        }

        const getAll=await Appointment.find(filter).populate('service','name cost duration').sort({date:1,time:1})

        res.status(200).json({all_appointments:getAll})
    }
    catch(error){
        return res.status(501).json({"error":error})
    }
})

router.post('/createAppointment',async(req:Request,res:Response)=>{
    try{
        const {patientName,phone,service,date,time,status,paid,reminderSent,discount}=req.body

        const existing=await Appointment.findOne({date,time,status:{$nin:['Cancelled','No-Show']}})

        if(existing){
            return res.status(409).json({message:"already exists"})
        }

        const newAppointment=await Appointment.create({
            patientName,
            phone,
            service,
            date,
            time,
            status:status=="" || status==null ? undefined:status,
            paid,
            reminderSent:reminderSent=="" || reminderSent==null ? undefined:reminderSent,
            discount:discount=="" || discount==null ? undefined:discount
        })

        return res.status(201).json({created:newAppointment,id:newAppointment._id})
    }
    catch(error){
        return res.status(501).json({"error":error})
    }
})

router.patch('/updateAppointment/:id',async(req:Request,res:Response)=>{
    try{
        const id=req.params.id

        const updated_appointment=await Appointment.findByIdAndUpdate(id,req.body,{returnDocument:"after",runValidators:true})

        if(!updated_appointment){
            return res.status(404).json({message:"appointment not found"})
        }

        return res.status(200).json({updated:updated_appointment})

    }
    catch(error){
        return res.status(501).json({"error":error})
    }
})

export default router;