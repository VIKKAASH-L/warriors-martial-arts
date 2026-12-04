import mongoose from 'mongoose'
const schema=new mongoose.Schema({title:{type:String,required:true,trim:true,maxlength:100},description:{type:String,default:'',maxlength:1200},symbol:{type:String,default:'武'},imageUrl:{type:String,default:''},active:{type:Boolean,default:true},order:{type:Number,default:0}},{timestamps:true})
export default mongoose.model('Program',schema)
