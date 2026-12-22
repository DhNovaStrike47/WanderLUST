const mongoose=require("mongoose");
const initData=require("./data.js");
const Listing=require("../models/listing.js");
const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";


async function main(){
    await mongoose.connect(MONGO_URL);
}
main().then(()=>{
    console.log("connected to database");
    initDB();
}).catch((err)=>{
    console.log(err);
});

const initDB=async()=>{
    await Listing.deleteMany({});
    initData.data = initData.data.map(obj => ({ ...obj, owner: mongoose.Types.ObjectId("64a0e7f1c3b8f5d2e4a1b2c3") }));
    await Listing.insertMany(initData.data);
    console.log("database initialized");
}
