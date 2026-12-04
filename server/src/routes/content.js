import {Router} from 'express'
import SiteContent from '../models/SiteContent.js'
import {requireAdmin} from '../middleware/auth.js'
const router=Router()
router.get('/',async(req,res,next)=>{try{const doc=await SiteContent.findOne({key:'main'});res.json(doc?.data||{})}catch(e){next(e)}})
router.put('/',requireAdmin,async(req,res,next)=>{try{const doc=await SiteContent.findOneAndUpdate({key:'main'},{$set:{data:req.body}},{new:true,upsert:true,setDefaultsOnInsert:true});res.json(doc.data)}catch(e){next(e)}})
export default router
