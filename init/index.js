const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
    console.log("connected to DB");
}).catch(()=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(MONGO_URL);
}
const initDB=async()=>{
    await Listing.deleteMany({});//this is to delete previous existing data because we are going  to store new one .
    initData.data=initData.data.map((obj)=>({...obj,owner:"6a5c987f3d42f96346a06ec8"}));
    await Listing.insertMany(initData.data);
    console.log("data was initialized");
}
initDB();