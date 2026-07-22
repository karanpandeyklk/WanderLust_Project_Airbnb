const mongoose=require("mongoose");
const { default: passportLocalMongoose } = require("passport-local-mongoose");
const Schema=mongoose.Schema;
const passsportLocalMongoose=require("passport-local-mongoose");

const userSchema=new Schema({
    email:{
        type:String,
        required:true,
    }
});
userSchema.plugin(passportLocalMongoose);//this line automatically add  username and password so we don't need  to define in schema.

module.exports=mongoose.model("User",userSchema);