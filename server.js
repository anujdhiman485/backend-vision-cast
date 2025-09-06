import express from 'express'
import cors from "cors"
import { clerkMiddleware,requireAuth} from '@clerk/express'
import 'dotenv/config'
import airouter from './routes/ai.routes';

const app= express();
app.use(cors());
app.use(express.json());
app.use(clerkMiddleware())
app.get('/',(req,res)=>{
    res.send("server for vision cast is live")
})
app.use(requireAuth());
app.use('/api/ai',airouter);
const PORT=3005;
app.listen(PORT,()=>{
    console.log(`server is listening on port: ${PORT}`)
})