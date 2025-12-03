const mongoose = require("mongoose")

const TwitterSchema = new mongoose.Schema({

    profilePic : String,
    fullName : String,
    UserName :String,
    bio :String ,
    companyName : String,
    city: String,
    portFolioLink : String,
    handle : String ,
    followersCount : Number,
    followingCount : Number,
    isOnline : Boolean,



})


const Twitter = mongoose.model("Twitter", TwitterSchema);

module.export = Twitter

