 const mongoose = require("mongoose")

 const moviesSchema = new mongoose.Schema({
    

    title:{
        type : String,
        required: true
    },
    releaseYear:{

        type :Number,
        required:true
    },
    genre:[{

        type: String,
        enum: ['Action' , 'Drama' , 'Comedy' , 'Romance' ,'Thriller' ,'Fantasy', 'Si-fi', 'Horror','Sports','Musical' ,'Others']

    }],
    director:{
        type: String,
        required:true

    },
    actors:[{
        type:String,
    }],
    language : {
        type : String,
        required : true
    },
    country : {

        type : String,
        default :"India"

    },

    rating :{

        type : Number,
        default : 0,
        min : 0,
        max : 10 ,


    },
    plot : {


        type : String,

    },
    awards : {

        type : String,
    },

    posterUrl :{

        type : String,

    },
    trailerUrl :{
        type : String,
    },


 }, 
 {timeStamp : true}


)



const Movie = mongoose.model("Movie",moviesSchema)

module.exports = Movie;