import mongoose from 'mongoose';

import dns from 'node:dns';

dns.setServers(["1.1.1.1", "8.8.8.8"])

export const connectDB=async():Promise<void> =>{
    try {
        const uri =process.env.MONGO_URI;
        if(!uri){
            throw new Error("mongo_uri is missing in .env");
        }
        await mongoose.connect(uri);
        console.log("clinic db connected");

    }
    catch(error){
        console.log("db connection failed:",error)
        process.exit(1);
    }
};