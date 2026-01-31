   import bcrypt from 'bcryptjs';
   import jwt from 'jsonwebtoken';
   import usermodel from '../models/userModel.js';

   export const register= async (req,res)=>{

        const {name, email, password}=req.body

        if(!name || !email || !password){
            return res.json({success:false,message:'you are missing the details'})
        }
        try{

            const existinguser=await usermodel.findOne(email);
            if(existinguser){
                return res.json({success:false,message:'this user already exists'})
            }



            const hashedpassword =await bcrypt.hash(password,10);  //here the hashed is created
            const user=new usermodel({name,email,password:hashedpassword})
            await user.save();


            const token=jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'5d'});

            res.cookie('token',token{
                httpOnly:true,
                secure:process.env.NODE_ENV ==='akhil',
                sameSite:process.env.NODE_ENV ==='akhil' ? 'none':'strict',
                maxage:5*24*60*60*1000
            });

        }catch(error){
            res.json({success:false,message:error.message})
        }

    }