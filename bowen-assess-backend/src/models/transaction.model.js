import mongoose, { model, Schema } from "mongoose";

//const States = []
const transactionType = ['purchase','deduction','refund']
const transactionSchema = new Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:'User',required:true},
    amount:{type:Number,required:true,min:1},
    transactionType:{type:String,enum:transactionType}
},{timestamps:true})

const Transaction = model('Transaction',transactionSchema)
export default Transaction