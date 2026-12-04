import {Router} from 'express'
import multer from 'multer'
import {v2 as cloudinary} from 'cloudinary'
import '../config/cloudinary.js'
import Gallery from '../models/Gallery.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:50*1024*1024},fileFilter:(req,file,cb)=>{
 const ok=['image/jpeg','image/png','image/webp','image/avif','video/mp4','video/webm','video/quicktime'].includes(file.mimetype)
 cb(ok?null:new Error('Allowed files: JPG, PNG, WEBP, AVIF, MP4, WEBM or MOV'),ok)
}})
const uploadToCloudinary=(buffer,resourceType)=>new Promise((resolve,reject)=>{
 const stream=cloudinary.uploader.upload_stream({folder:'warriors-academy/gallery',resource_type:resourceType},(err,result)=>err?reject(err):resolve(result))
 stream.end(buffer)
})
router.get('/',async(req,res,next)=>{try{res.json(await Gallery.find().sort({createdAt:-1}).limit(100))}catch(e){next(e)}})
router.post('/',requireAdmin,upload.single('media'),async(req,res,next)=>{
 let uploaded
 try{
  if(!req.file)return res.status(400).json({message:'Please select an image or video'})
  if(!String(req.body.title||'').trim())return res.status(400).json({message:'Media title is required'})
  const resourceType=req.file.mimetype.startsWith('video/')?'video':'image'
  uploaded=await uploadToCloudinary(req.file.buffer,resourceType)
  const item=await Gallery.create({title:req.body.title,category:req.body.category||'Training',imageUrl:uploaded.secure_url,cloudinaryPublicId:uploaded.public_id,resourceType})
  res.status(201).json(item)
 }catch(e){if(uploaded?.public_id)await cloudinary.uploader.destroy(uploaded.public_id,{resource_type:uploaded.resource_type||'image'}).catch(()=>{});next(e)}
})
router.patch('/:id',requireAdmin,async(req,res,next)=>{try{const item=await Gallery.findByIdAndUpdate(req.params.id,{$set:{title:req.body.title,category:req.body.category}},{new:true,runValidators:true});if(!item)return res.status(404).json({message:'Media not found'});res.json(item)}catch(e){next(e)}})
router.delete('/:id',requireAdmin,async(req,res,next)=>{
 try{
  const item=await Gallery.findById(req.params.id)
  if(!item)return res.status(404).json({message:'Media not found'})
  await cloudinary.uploader.destroy(item.cloudinaryPublicId,{resource_type:item.resourceType||'image'})
  await item.deleteOne()
  res.json({message:'Media deleted'})
 }catch(e){next(e)}
})
export default router
