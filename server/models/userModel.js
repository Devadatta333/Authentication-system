import mongoose from "mongoose";

const userschema=new mongoose.Schema({

    name:{type:String,required:true},
    email:{type:String,required:true,unique:true},
    password:{type:String,required:true},
    verifyOtp:{type:String,default:''},
    verifyOtpExpire:{type:number,default:0},
    isAccountverified:{type:Boolean,default:false},
    resendverifyOtp:{type:String,default:''},
    resendverifyOtpExpire:{type:number,default:0},
})

const usermodel=mongoose.models.user || mongoose.model('user',userschema)

export default usermodel;