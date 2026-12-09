import mongoose from 'mongoose';
let pending:Promise<typeof mongoose>|undefined;
export async function connect(){if(!process.env.MONGODB_URI)throw Error('Database not configured');if(mongoose.connection.readyState===1)return mongoose;return pending??=mongoose.connect(process.env.MONGODB_URI).catch(e=>{pending=undefined;throw e})}
const accountSchema=new mongoose.Schema({email:{type:String,required:true,unique:true},passwordHash:{type:String,required:true},stripeCustomer:String,subscriptionStatus:{type:String,default:'inactive'}},{timestamps:true});
const invoiceSchema=new mongoose.Schema({owner:{type:String,required:true,index:true},id:{type:String,required:true},vendor:String,number:String,amountCents:Number,dueDate:String,status:String},{timestamps:true});
invoiceSchema.index({owner:1,id:1},{unique:true});
export const Account=mongoose.models.Account||mongoose.model('Account',accountSchema);
export const InvoiceRecord=mongoose.models.InvoiceRecord||mongoose.model('InvoiceRecord',invoiceSchema);
