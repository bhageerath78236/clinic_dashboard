import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './db/connect';
import authRoutes from './routes/auth';
import { verifyToken } from './middleware/auth';
import Service from './routes/service'
import  Appointment  from './routes/appointments';

dotenv.config();

const app=express();
app.use(cors());
app.use(express.json());
app.use('/api/auth',authRoutes);
app.use('/api/services',Service)
app.use('/api/appointment',Appointment)

app.get('/health',verifyToken,(req,res)=>{
    res.json({status:'clinic api running'});
});

const PORT=process.env.PORT || 5000;

connectDB().then(()=>{
    app.listen(PORT,()=>console.log(`server running on port ${PORT}`));

});
