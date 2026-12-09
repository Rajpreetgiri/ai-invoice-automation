import mongoose from 'mongoose';
import {createHash} from 'node:crypto';
const schema=new mongoose.Schema({_id:String,count:{type:Number,default:0},expiresAt:{type:Date,required:true}});
schema.index({expiresAt:1},{expireAfterSeconds:0});
const Limit=mongoose.models.AuthLimit||mongoose.model('AuthLimit',schema);
export async function allowAttempt(scope:string,value:string,max:number,now=Date.now()){const bucket=Math.floor(now/900000);const id=createHash('sha256').update(scope+':'+value+':'+bucket).digest('hex');const doc=await Limit.findOneAndUpdate({_id:id},{$inc:{count:1},$setOnInsert:{expiresAt:new Date((bucket+2)*900000)}},{upsert:true,new:true});return doc.count<=max}
