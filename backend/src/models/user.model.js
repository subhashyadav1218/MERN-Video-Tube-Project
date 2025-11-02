import mongoose , {Schema}  from "mongoose";
import jwt from "jsonwebtoken";
import bcrypt  from "bcrypt";
import { type } from "os";


const userSchema = new mongoose.Schema({
    
        username:{
            type:String,
            required:true,
            trim:true,
            unique:true,
            lowercase:true,
            index:true
        },
        email:{
            type:String,
            required:true,
            trim:true,
            unique:true,
            lowercase:true,
        },
        fullname:{
            type:String,
            required:true,
            trim:true,
            lowercase:true,
            index:true
        },
        password:{
            type:String,
            required:true,
            select:false
        },
        avatar:{
            type:String,
            required:true,
        },
        coverimage:{
            type:String
        },
        watchHistory:[
            { 
            video:{
                type:Schema.Types.ObjectId,
                ref:"Video",
            },
            watchedAt:{
                type:Date,
                default:Date.now,
            }
        }
        ],
        refreshToken:{
            type:String,
        }
},{timestamps:true})


userSchema.pre('save', async function(next){
    if (!this.isModified("password")) return next()

        this.password =  await bcrypt.hash(this.password , 10);
    next();
})

userSchema.methods.isPasswordCorrect = async function(password){
    // console.log("plain password",password);
    // console.log("db password",this.password);
    
    
   return await bcrypt.compare(password , this.password)
}


userSchema.methods.generatAccessToken = function(){
   return jwt.sign(
        {
            _id: this.id,
            email: this.email,
            username: this.username,
            fullname: this.fullname,
        },
        process.env.ACCESS_TOKEN_SECRET,
        {
            expiresIn:process.env.ACCESS_TOKEN_EXPIERY
        }
    )
}
userSchema.methods.generatRefereshToken = function(){
   return jwt.sign(
        {
            _id:this.id,
        },
        process.env.REFERESH_TOKEN_SECRET,
        {
            expiresIn:process.env.REFRESH_TOKEN_EXPIERY
        }
    )
}


export const User = mongoose.model('User',userSchema)
