import mongoose from 'mongoose'
const schema=new mongoose.Schema({type:{type:String,enum:['trainer','player'],required:true,index:true},name:{type:String,required:true,trim:true,maxlength:120},role:{type:String,default:'',maxlength:120},discipline:{type:String,default:'',maxlength:100},rank:{type:String,default:'',maxlength:100},bio:{type:String,default:'',maxlength:1500},achievements:{type:String,default:'',maxlength:1000},imageUrl:{type:String,default:''},active:{type:Boolean,default:true},order:{type:Number,default:0}},{timestamps:true})
export default mongoose.model('Person',schema)
