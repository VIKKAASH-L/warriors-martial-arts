import jwt from 'jsonwebtoken'
import Admin from '../models/Admin.js'
export async function requireAdmin(req,res,next){
  try{
    const header=req.headers.authorization||''
    const token=header.startsWith('Bearer ')?header.slice(7):null
    if(!token)return res.status(401).json({message:'Admin authentication required'})
    const payload=jwt.verify(token,process.env.JWT_SECRET)
    const admin=await Admin.findById(payload.sub).select('_id name email role')
    if(!admin||admin.role!=='admin')return res.status(401).json({message:'Invalid admin session'})
    req.admin=admin
    next()
  }catch{return res.status(401).json({message:'Session expired. Please sign in again.'})}
}
