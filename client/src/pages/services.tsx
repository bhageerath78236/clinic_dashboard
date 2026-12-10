import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Services(){
    const navigate=useNavigate()
    const [services,setServices]=useState<any>([])
    const [name,setName]=useState('')
    const [cost,setCost]=useState('')
    const [duration,setDuration]=useState('')
    const [error,setError]=useState('')
    const [mode,setMode]=useState<''|'create'|'update'>('')
    const [id,setId]=useState('')
    const [isActive,setActive]=useState<true|false>(true)

    const fetchServices=async()=>{
        try{
            const res=await api.get('/services/getAll')
            setServices(res.data.all_services || [])

        }
        catch(error){
            console.error('Failed to load services: ',error)
        }
    }

    useEffect(()=>{
        fetchServices();
    },[])

    return (
        <div style={{padding: '24px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto'}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px'}}>
                <h2>Clinic Services</h2>
                <button onClick={()=>navigate('/dashboard')}>Back to Dashboard</button>
            </div>
            <div>
                <button onClick={()=>{
                    setMode('create')
                    setId('')
                    setName('')
                    setCost('')
                    setDuration('')
                    setError('')
                    setActive(true)
                }}>+ Create Service</button>
            </div>
            {mode!='' && (<form onSubmit={handleSubmit}></form>)}




            <p>Loaded {services.length} services</p>
        </div>



        
    )
}