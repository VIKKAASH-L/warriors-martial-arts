import 'dotenv/config'
import bcrypt from 'bcryptjs'
import {connectDB} from './config/db.js'
import Admin from './models/Admin.js'
await connectDB()
const name=process.env.ADMIN_NAME||'Warriors Admin'
const email=String(process.env.ADMIN_EMAIL||'').toLowerCase().trim()
const password=process.env.ADMIN_PASSWORD||''
if(!email||!password||password.length<12){
 console.error('Set ADMIN_EMAIL and ADMIN_PASSWORD (at least 12 characters) in server/.env')
 process.exit(1)
}
const existing=await Admin.findOne({email})
if(existing) console.log(`Admin already exists: ${email}`)
else{
 const passwordHash=await bcrypt.hash(password,12)
 await Admin.create({name,email,passwordHash,role:'admin'})
 console.log(`Admin created: ${email}`)
}
process.exit(0)
