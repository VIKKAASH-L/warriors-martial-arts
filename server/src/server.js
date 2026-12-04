import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit'
import {connectDB} from './config/db.js'
import authRoutes from './routes/auth.js'
import enquiryRoutes from './routes/enquiries.js'
import reviewRoutes from './routes/reviews.js'
import galleryRoutes from './routes/gallery.js'
import achievementRoutes from './routes/achievements.js'
import dojoRoutes from './routes/dojos.js'
import programRoutes from './routes/programs.js'
import peopleRoutes from './routes/people.js'
import contentRoutes from './routes/content.js'
import uploadRoutes from './routes/uploads.js'

const app=express()
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}))
const allowed=(process.env.CLIENT_ORIGIN||'http://localhost:5173').split(',').map(x=>x.trim())
app.use(cors({origin:(origin,cb)=>{if(!origin||allowed.includes(origin))return cb(null,true);cb(new Error('Origin not allowed by CORS'))}}))
app.use(express.json({limit:'1mb'}))
app.use('/api',rateLimit({windowMs:15*60*1000,limit:300,standardHeaders:true,legacyHeaders:false}))
app.get('/api/health',(req,res)=>res.json({status:'ok',service:'Warriors Academy API'}))
app.use('/api/auth',authRoutes)
app.use('/api/enquiries',enquiryRoutes)
app.use('/api/reviews',reviewRoutes)
app.use('/api/gallery',galleryRoutes)
app.use('/api/achievements',achievementRoutes)
app.use('/api/dojos',dojoRoutes)
app.use('/api/programs',programRoutes)
app.use('/api/people',peopleRoutes)
app.use('/api/content',contentRoutes)
app.use('/api/uploads',uploadRoutes)
app.use((err,req,res,next)=>{
 console.error(err)
 const status=err.name==='ValidationError'||err.name==='CastError'?400:err.message?.includes('CORS')?403:err.code===11000?409:err.message?.includes('File too large')?413:500
 res.status(status).json({message:status===500?'Something went wrong on the server':err.message})
})
const port=process.env.PORT||5000
connectDB().then(()=>app.listen(port,()=>console.log(`Warriors API listening on ${port}`))).catch(err=>{console.error('Startup failed:',err.message);process.exit(1)})
