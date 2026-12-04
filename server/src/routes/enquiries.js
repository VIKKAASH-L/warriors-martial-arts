import {Router} from 'express'
import Enquiry from '../models/Enquiry.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.post('/',async(req,res,next)=>{
 try{
  const {name,phone,email,program,age,message}=req.body
  if(!String(name||'').trim()||!String(phone||'').trim())return res.status(400).json({message:'Name and phone number are required'})
  const item=await Enquiry.create({name,phone,email,program,age,message})
  res.status(201).json({message:'Enquiry submitted successfully',id:item._id})
 }catch(e){next(e)}
})
router.get('/',requireAdmin,async(req,res,next)=>{try{res.json(await Enquiry.find().sort({createdAt:-1}).limit(500))}catch(e){next(e)}})
router.patch('/:id',requireAdmin,async(req,res,next)=>{
 try{
  const allowed=['New','Contacted','Enrolled','Closed']
  if(!allowed.includes(req.body.status))return res.status(400).json({message:'Invalid enquiry status'})
  const item=await Enquiry.findByIdAndUpdate(req.params.id,{status:req.body.status},{new:true,runValidators:true})
  if(!item)return res.status(404).json({message:'Enquiry not found'})
  res.json(item)
 }catch(e){next(e)}
})
export default router
