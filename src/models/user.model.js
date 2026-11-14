import { model, Schema } from "mongoose";

const Roles = ['user','admin']

const userSchema = new Schema({
    email:{type: String, required: true, unique:true, trim:true, lowercase: true },
    password:{type: String, required: true,select:false},
    matricNo:{type:String,trim:true,lowercase:true},
    role:{type:String,enum:Roles,default:'user'},
    points:{type:Number,default:5,min:0},
    assessedCourses:[{
        courseCode:{type:String,required:true},
        courseName:{type:String,required:true},
        assessedAt:{type:Date,default:Date.now},

}],
    isActive:{type:Boolean,default:true},
},{timestamps:true})

const User = model('User',userSchema)
export default User