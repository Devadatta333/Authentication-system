import mongoose from "mongoose";

mongoose.connect.on('connect',()=>{   //event listner
    console.log("Data Base Connected");
});

const connectDB= async ()=>{       //connection to the mongoDB
    await mongoose.connect(process.env.MONGODB_URL);
};

export default connectDB;