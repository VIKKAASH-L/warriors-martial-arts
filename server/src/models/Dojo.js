import mongoose from 'mongoose'
const schema = new mongoose.Schema({
  name:{type:String,required:true,trim:true,maxlength:120},
  address:{type:String,required:true,trim:true,maxlength:300},
  city:{type:String,required:true,trim:true,maxlength:100},
  state:{type:String,default:'Tamil Nadu'},
  phone:{type:String,required:true,trim:true,maxlength:30},
  whatsapp:{type:String,default:'',trim:true,maxlength:30},
  programs:{type:[String],default:['Karate']},
  location:{type:{type:String,enum:['Point'],default:'Point'},coordinates:{type:[Number],required:true}},
  active:{type:Boolean,default:true}
},{timestamps:true})
schema.index({location:'2dsphere'})
export default mongoose.model('Dojo',schema)
