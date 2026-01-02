import express from'express'
const app = express();
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from'dotenv'
dotenv.config(); 



app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

mongoose.connect(process.env.MONGO_URI as string).then(()=>{
    console.log('database connected')
}).catch((err)=>console.log(err))

app.use(express.json())


app.listen(7000,()=>{
    console.log('port is connected')
})