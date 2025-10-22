const mongoose = require ("mongoose");
const Chat = require("./models/chat.js");


main()
.then(()=>{
    console.log("connection successful");
})
.catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/chatapp');
}

let allChats = [
{
    from:"shaik",
    to:"shahid",
    msg:"developer",
    created_at:new Date()},
    {
     from:"shahid",
    to:"sonu",
    msg:"learning",
    created_at:new Date()},
    {

     from:"sonu",
    to:"shahid",
    msg:"software",
    created_at:new Date()},
    {

     from:"bob",
    to:"john",
    msg:"cosistency",
    created_at:new Date()},

];
Chat.insertMany(allChats).then(res=>{
    console.log(res);
})
