import {Router} from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import rateLimit from 'express-rate-limit'
import Admin from '../models/Admin.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
const loginLimiter=rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false,message:{message:'Too many login attempts. Try again later.'}})
router.post('/login',loginLimiter,async(req,res,next)=>{
 try{
  const email=String(req.body.email||'').toLowerCase().trim()
  const password=String(req.body.password||'')
  const admin=await Admin.findOne({email})
  if(!admin||!(await bcrypt.compare(password,admin.passwordHash)))return res.status(401).json({message:'Invalid email or password'})
  const token=jwt.sign({sub:admin._id.toString(),role:'admin'},process.env.JWT_SECRET,{expiresIn:process.env.JWT_EXPIRES_IN||'7d'})
  res.json({token,admin:{id:admin._id,name:admin.name,email:admin.email,role:admin.role}})
 }catch(e){next(e)}
})
router.get('/me',requireAdmin,(req,res)=>res.json({id:req.admin._id,name:req.admin.name,email:req.admin.email,role:req.admin.role}))
export default router
