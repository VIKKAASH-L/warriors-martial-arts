import {Router} from 'express'
import Achievement from '../models/Achievement.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.get('/',async(req,res,next)=>{try{res.json(await Achievement.find().sort({createdAt:-1}).limit(100))}catch(e){next(e)}})
router.post('/',requireAdmin,async(req,res,next)=>{
 try{
  if(!String(req.body.title||'').trim())return res.status(400).json({message:'Achievement title is required'})
  res.status(201).json(await Achievement.create({title:req.body.title,studentName:req.body.studentName,eventName:req.body.eventName,result:req.body.result,imageUrl:req.body.imageUrl||''}))
 }catch(e){next(e)}
})
router.patch('/:id',requireAdmin,async(req,res,next)=>{try{const item=await Achievement.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Achievement not found'});res.json(item)}catch(e){next(e)}})
router.delete('/:id',requireAdmin,async(req,res,next)=>{
 try{const item=await Achievement.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Achievement not found'});res.json({message:'Achievement deleted'})}catch(e){next(e)}
})
export default router
