import {Router} from 'express'
import Dojo from '../models/Dojo.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.get('/',async(req,res,next)=>{try{res.json(await Dojo.find({active:true}).sort({city:1,name:1}))}catch(e){next(e)}})
router.get('/nearby',async(req,res,next)=>{
 try{
  const lat=Number(req.query.lat),lng=Number(req.query.lng)
  if(!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)return res.status(400).json({message:'Valid latitude and longitude are required'})
  const items=await Dojo.aggregate([
   {$geoNear:{near:{type:'Point',coordinates:[lng,lat]},distanceField:'distanceMeters',spherical:true,query:{active:true},maxDistance:200000}},
   {$limit:10}
  ])
  res.json(items.map(d=>({...d,distanceKm:Math.round(d.distanceMeters/100)/10})))
 }catch(e){next(e)}
})
router.post('/',requireAdmin,async(req,res,next)=>{
 try{
  const {name,address,city,state,phone,whatsapp,programs,latitude,longitude}=req.body
  const lat=Number(latitude),lng=Number(longitude)
  if(!name||!address||!city||!phone||!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)return res.status(400).json({message:'Name, address, city, phone, latitude and longitude are required'})
  const item=await Dojo.create({name,address,city,state,phone,whatsapp,programs:Array.isArray(programs)?programs:[],location:{type:'Point',coordinates:[lng,lat]}})
  res.status(201).json(item)
 }catch(e){next(e)}
})
router.patch('/:id',requireAdmin,async(req,res,next)=>{
 try{
  const body={...req.body}
  if(body.latitude!==undefined||body.longitude!==undefined){
   const lat=Number(body.latitude),lng=Number(body.longitude)
   if(!Number.isFinite(lat)||!Number.isFinite(lng)||Math.abs(lat)>90||Math.abs(lng)>180)return res.status(400).json({message:'Valid latitude and longitude are required'})
   body.location={type:'Point',coordinates:[lng,lat]};delete body.latitude;delete body.longitude
  }
  if(typeof body.programs==='string')body.programs=body.programs.split(',').map(x=>x.trim()).filter(Boolean)
  const item=await Dojo.findByIdAndUpdate(req.params.id,{$set:body},{new:true,runValidators:true})
  if(!item)return res.status(404).json({message:'Dojo not found'});res.json(item)
 }catch(e){next(e)}
})
router.delete('/:id',requireAdmin,async(req,res,next)=>{try{const item=await Dojo.findByIdAndDelete(req.params.id);if(!item)return res.status(404).json({message:'Dojo not found'});res.json({message:'Dojo deleted'})}catch(e){next(e)}})
export default router
