import {Router} from 'express'
import Person from '../models/Person.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.get('/',async(req,res,next)=>{try{const q={active:true};if(['trainer','player'].includes(req.query.type))q.type=req.query.type;res.json(await Person.find(q).sort({order:1,name:1}))}catch(e){next(e)}})
router.post('/',requireAdmin,async(req,res,next)=>{try{const {type,name}=req.body;if(!['trainer','player'].includes(type)||!String(name||'').trim())return res.status(400).json({message:'Person type and name are required'});res.status(201).json(await Person.create(req.body))}catch(e){next(e)}})
router.patch('/:id',requireAdmin,async(req,res,next)=>{try{const item=await Person.findByIdAndUpdate(req.params.id,{$set:req.body},{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Profile not found'});res.json(item)}catch(e){next(e)}})
router.delete('/:id',requireAdmin,async(req,res,next)=>{try{await Person.findByIdAndDelete(req.params.id);res.json({message:'Profile deleted'})}catch(e){next(e)}})
export default router
