import mongoose from 'mongoose'
const schema = new mongoose.Schema({
 title:{type:String,required:true,trim:true,maxlength:120},
 category:{type:String,default:'Training'},
 imageUrl:{type:String,required:true},
 cloudinaryPublicId:{type:String,required:true},
 resourceType:{type:String,enum:['image','video'],default:'image'}
},{timestamps:true})
export default mongoose.model('Gallery',schema)
