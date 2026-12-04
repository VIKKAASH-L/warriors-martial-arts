import {Router} from 'express'
import Review from '../models/Review.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.post('/',async(req,res,next)=>{
 try{
  const {name,rating,text}=req.body
  if(!String(name||'').trim()||!String(text||'').trim())return res.status(400).json({message:'Name and review are required'})
  const item=await Review.create({name,rating:Number(rating),text,approved:false})
  res.status(201).json({message:'Review submitted for approval',id:item._id})
 }catch(e){next(e)}
})
router.get('/',async(req,res,next)=>{try{res.json(await Review.find({approved:true}).sort({createdAt:-1}).limit(50))}catch(e){next(e)}})
router.get('/admin',requireAdmin,async(req,res,next)=>{try{res.json(await Review.find().sort({createdAt:-1}).limit(300))}catch(e){next(e)}})
router.patch('/:id',requireAdmin,async(req,res,next)=>{
 try{
  if(typeof req.body.approved!=='boolean')return res.status(400).json({message:'approved must be boolean'})
  const item=await Review.findByIdAndUpdate(req.params.id,{approved:req.body.approved},{new:true})
  if(!item)return res.status(404).json({message:'Review not found'})
  res.json(item)
 }catch(e){next(e)}
})
export default router
