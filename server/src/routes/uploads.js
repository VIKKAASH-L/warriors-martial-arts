import {Router} from 'express'
import multer from 'multer'
import {v2 as cloudinary} from 'cloudinary'
import '../config/cloudinary.js'
import {requireAdmin} from '../middleware/auth.js'

const router=Router()
const upload=multer({storage:multer.memoryStorage(),limits:{fileSize:50*1024*1024},fileFilter:(req,file,cb)=>{
 const ok=['image/jpeg','image/png','image/webp','image/avif','image/gif','video/mp4','video/webm','video/quicktime'].includes(file.mimetype)
 cb(ok?null:new Error('Allowed files: JPG, PNG, WEBP, AVIF, GIF, MP4, WEBM or MOV'),ok)
}})
router.post('/',requireAdmin,upload.single('media'),async(req,res,next)=>{
 try{
  if(!req.file)return res.status(400).json({message:'Please choose a file'})
  const resourceType=req.file.mimetype.startsWith('video/')?'video':'image'
  const result=await new Promise((resolve,reject)=>{
   const stream=cloudinary.uploader.upload_stream({folder:'warriors-academy/site-media',resource_type:resourceType},(err,data)=>err?reject(err):resolve(data))
   stream.end(req.file.buffer)
  })
  res.status(201).json({url:result.secure_url,publicId:result.public_id,resourceType:result.resource_type,format:result.format,bytes:result.bytes})
 }catch(error){next(error)}
})
export default router
