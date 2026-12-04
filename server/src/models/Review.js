import mongoose from 'mongoose'
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  rating:{type:Number,required:true,min:1,max:5},
  text:{type:String,required:true,trim:true,maxlength:1500},
  approved:{type:Boolean,default:false}
},{timestamps:true})
export default mongoose.model('Review',schema)
