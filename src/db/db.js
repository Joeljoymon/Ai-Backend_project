const mongoose = require("mongoose")

function connectDb(){
    mongoose.connect(process.env.MONGO_URL)
    .then(()=>{
        console.log("connected to db")
    })
    .catch(err=>{
        console.log(err)
    })
}

module.exports = connectDb