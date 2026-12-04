import mongoose from 'mongoose'
const schema = new mongoose.Schema({
  title:{type:String,required:true,trim:true,maxlength:160},
  studentName:{type:String,default:''},
  eventName:{type:String,default:''},
  result:{type:String,default:''},
  imageUrl:{type:String,default:''}
},{timestamps:true})
export default mongoose.model('Achievement',schema)
