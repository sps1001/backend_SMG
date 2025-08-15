import mongoose from "mongoose";
import { stringify } from "querystring";
 
const userSchema= new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:string,
        required:true
    },
},{timestamps:true})


export const User=mongoose.model("User", userSchema)