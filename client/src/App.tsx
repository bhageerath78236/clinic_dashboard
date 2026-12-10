import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom"
import Login from "./pages/login"
import Dashboard from "./pages/dashboard"
import type { ReactNode } from "react";
import Services from "./pages/services";
import Appointments from "./pages/appointments";
import Users from "./pages/users";

interface PrivateRouteProps{
  children:ReactNode
}

function PrivateRoute({children}:PrivateRouteProps){
  const token=localStorage.getItem('token');
  return token?<>{children}</> : <Navigate to="/login"/>
}

function RequireAdmin({children}:PrivateRouteProps){
  const isAdmin=localStorage.getItem('role')
  return isAdmin=='admin'?<>{children}</>:<Navigate to="/dashboard"/>
}

function PublicRoute({children}:PrivateRouteProps){
  const token=localStorage.getItem('token');
  return token?<Navigate to="/dashboard"/> : <>{children}</>
}

export default function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard"/>} />
        <Route path="/login" element={<PublicRoute><Login/></PublicRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><Dashboard/></PrivateRoute>} /> 
        <Route path="/services" element={<PrivateRoute><Services/></PrivateRoute>} /> 
        <Route path="/appointments" element={<PrivateRoute><Appointments/></PrivateRoute>} />
        <Route path="/users" element={<PrivateRoute><RequireAdmin><Users/></RequireAdmin></PrivateRoute>}  />      
      </Routes>
    </BrowserRouter>

  )
}
