import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom"
import Login from "./pages/login"
import Dashboard from "./pages/dashboard"
import type { ReactNode } from "react";
import Services from "./pages/services";

interface PrivateRouteProps{
  children:ReactNode
}

function PrivateRoute({children}:PrivateRouteProps){
  const token=localStorage.getItem('token');
  return token?<>{children}</> : <Navigate to="/login"/>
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
      </Routes>
    </BrowserRouter>

  )
}
