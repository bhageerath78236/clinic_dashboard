import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";


export default function Appointments(){
    const navigate=useNavigate()
    const [patientName,setName]=useState('')
    const [phone,setPhone]=useState('')
    const [service,setService]=useState<any>()
    const [date,setDate]=useState('')
    const [time,setTime]=useState('')
    const [status,setStatus]=useState<''|'Scheduled'|'Completed'|'No-Show'|'Cancelled'>('')
    const [paid,setPaid]=useState('')
    const [reminderSent,setReminder]=useState('')
    const [discount,setDiscount]=useState('')
    const [error,setError]=useState('')
    const [appointments,setAppoint]=useState<any[]>([])

    const fetchApppointments=async ()=>{
        try{
            const res=await api.get('/appointment/showAppointments')
            setAppoint(res.data.all_appointments || [])
        }
        catch(err){
            console.error("failed to fetch appointments" , err)

        }
    }

    useEffect(()=>{
        fetchApppointments()
    },[])
    
    return(
        <div>
            <h1>Appointments</h1>
        </div>
    )

}