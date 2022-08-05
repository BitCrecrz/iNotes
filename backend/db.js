const mongoose = require('mongoose');

const mongoURI = "mongodb+srv://pawan:9HeasRvmr0s1I5Vy@cluster0.nr9ez.mongodb.net/test?authSource=admin&replicaSet=atlas-n3tysz-shard-0&readPreference=primary&appname=MongoDB%20Compass&ssl=true"

const connectToMongo=()=>{
    mongoose.connect(mongoURI, ()=>{
        console.log("connected to mongo successfully");
    })
}

module.exports = connectToMongo;