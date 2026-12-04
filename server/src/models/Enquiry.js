import mongoose from 'mongoose'
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:100},
  phone:{type:String,required:true,trim:true,maxlength:30},
  email:{type:String,trim:true,lowercase:true,maxlength:150},
  program:{type:String,default:'Karate'},
  age:{type:String,default:''},
  message:{type:String,default:'',maxlength:2000},
  status:{type:String,enum:['New','Contacted','Enrolled','Closed'],default:'New'}
},{timestamps:true})
export default mongoose.model('Enquiry',schema)
