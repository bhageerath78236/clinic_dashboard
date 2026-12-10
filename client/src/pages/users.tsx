import { useState,useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

export default function Users(){
    const navigate=useNavigate()
    const [name,setName]=useState('')
    const [role,setRole]=useState('')
    const [phone,setPhone]=useState('')
    const [password,setPassword]=useState('')
    const [error,setError]=useState('')
    const [users,setUsers]=useState<any[]>([])

    const fetchUsers=async()=>{
        try {
            const res=await api.get("/auth/users")
            setUsers(res.data.all_users || [])
        } catch (err) {
            console.error("error while fecthing",err)
        }
    }

    useEffect(()=>{
        fetchUsers()
    },[])

    return(
        <div>
            <h1>Staff</h1>
        </div>

    )
}