import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from '../api'

export default function Login(){

    const [phone,setPhone]=useState('');
    const [password,setPassword]=useState('')
    const [error , setError]=useState('')

    const navigate=useNavigate()

    const handleLogin=async(e:React.SubmitEvent<HTMLFormElement>)=>{
        e.preventDefault()
        setError('');

        try{
            const res=await api.post('/auth/login',{phone,password})

            localStorage.setItem('token',res.data.token)
            localStorage.setItem('name',res.data.name)
            localStorage.setItem('role',res.data.role)

            navigate('/dashboard')
        }
        catch(err:any){
            setError(err.response?.data?.message || 'Login failed. Check your credentials.')
        }
    }

    return (
        <div style={{maxWidth:'350px',margin:'80px auto',fontFamily:'sans-serif'}}>
            <h2>Staff Login</h2>
            {error && <p style={{color:'red'}}>{error}</p>}

            <form onSubmit={handleLogin} style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                <input 
                type="text"
                placeholder="Phone Number"
                value={phone}
                onChange={(e)=>setPhone(e.target.value)}
                required
                />
                <input 
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
                />
                <button type="submit">Login</button>
            </form>
        </div>
    )
}