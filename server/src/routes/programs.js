import {Router} from 'express'
import Program from '../models/Program.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.get('/',async(req,res,next)=>{try{
 let items=await Program.find({active:true}).sort({order:1,createdAt:1})
 if(!items.length)items=await Program.insertMany([
  {title:'Karate',description:'Traditional values. Modern training. Develop technique, discipline, speed and competitive confidence.',symbol:'空',order:1},
  {title:'Judo',description:'Build balance, control and resilience through throws, grappling and practical movement.',symbol:'柔',order:2},
  {title:'Silambam',description:'Discover the power, coordination and heritage of this traditional Tamil martial art.',symbol:'ச',order:3},
  {title:'Self Defence',description:'Learn practical awareness, movement and confidence for everyday situations.',symbol:'盾',order:4}
 ])
 res.json(items)
 }catch(e){next(e)}})
router.post('/',requireAdmin,async(req,res,next)=>{try{if(!String(req.body.title||'').trim())return res.status(400).json({message:'Program title is required'});res.status(201).json(await Program.create(req.body))}catch(e){next(e)}})
router.patch('/:id',requireAdmin,async(req,res,next)=>{try{const item=await Program.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Program not found'});res.json(item)}catch(e){next(e)}})
router.delete('/:id',requireAdmin,async(req,res,next)=>{try{await Program.findByIdAndDelete(req.params.id);res.json({message:'Program deleted'})}catch(e){next(e)}})
export default router
