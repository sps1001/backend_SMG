import mongoose from "mongoose";
import { stringify } from "querystring";

const todoschema= new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    Description:{
        type:String,
        required:true
    }
},{timestamps:true})

export const todo=mongoose.model("todo",todoschema)