const {initializeDatabase} = require("./db/db.connect")
const express = require("express")

const Movie = require("./models/movies.model")
initializeDatabase();

const app = express()
app.use(express.json())

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

// const newMovie ={

//     title: "Mahaavatar Narsimha",
//     releaseYear: 2025,
//     genre: ["Si-fi", "Drama"],
//     director: "Aditya Chopra",
//     actors: ["Prahalad", "Narsimha"],
//     language: "Hindi",
//     country: "India",
//     rating: 9.9,
//     plot: "prahalad prays lord vishnu.",
//     awards: "Multiple Filmfare Awards",
//     posterUrl: "https://example.com/poster2.jpg",
//     trailerUrl: "https://example.com/trailer2.mp4"
// }

async function createMovie(newMovie){

    try{
        const movie = new Movie(newMovie)

        const saveMovie = await movie.save()
        return saveMovie



    }catch(error){

        throw error


    }
}

app.post("/movies",async(req,res)=>{

    try{
        const saveMovie = await createMovie(req.body)
        res.status(201).json({message : "Movie added successfully", movie: saveMovie})


    }catch(error){

        res.status(500).json({error : " error failed to add movie"})


    }
})


// Find a movie with a particular title

async function readMovieByTitle(movieTitle){

    try{

        const movie = await Movie.findOne({title: movieTitle})
        return movie


    } catch(error){
        throw error
    }
}

// readMovieByTitle("Lagaan")

app.get("/movies/:title",async(req, res)=>{

    try{

        const movie = await readMovieByTitle(req.params.title)
        if(movie){

            res.json(movie)
        }else{

            res.status(404).json({error : "Movie not found "})
        }


    }catch(error){

        res.status(500).json({error : "Failed to fetch movie"})


    }


})



// To get all the movies in the database

async function readAllTheMovies(){

    try{

        const allMovies= await Movie.find()
        return allMovies

    }catch(error){

        console.log("error")
    }
}

app.get("/movies",async(req,res)=>{

    try{

        const movies = await readAllTheMovies()
        if(movies.length!=0){

            res.json(movies)

        }else{

            res.status(404).json({error : 'No movies found'})
        }
    }catch(error){

         res.status(500).json({error : "Failed to fetch movie"})
    }
})




// find movie by director


async function findByDirector(directorName){
    try{

        const movieDirector=await Movie.find({director : directorName})

        return movieDirector


    }catch(error){

        throw error


    }

}

app.get("/movies/director/:directorName",async(req,res)=>{

    try{

        const movies = await findByDirector(req.params.directorName)

        if(movies.length!=0){
            res.json(movies)


        }else{

            res.status(404).json({error : " No movies found"})
        }



    }catch(error){

         res.status(500).json({error : "Failed to fetch movie"})


    }
})


async function readMovieByGenre(genreName) {

    try{

        const movieByGenre = await Movie.find({genre: genreName})
        return movieByGenre
    }catch(error){

        console.log(error)
    }
    
}

app.get("/movies/genres/:genreName",async(req,res)=>{

    try{
        const movies = await readMovieByGenre(req.params.genreName)

        if(movies.length!=0){

            res.json(movies)
        }else{

            res.status(404).json({error : "No Movies Found"})
        }

    }catch(error){
          res.status(500).json({error : "Failed to fetch movie"})

    }
})


async function deleteMovie(movieToDelete){

    try{

        const deletedMovie=await Movie.findByIdAndDelete(movieToDelete)
        return deletedMovie


    }catch(error){

        throw error
    }
}

app.delete("/movies/:movieID",async(req,res)=>{
    try{

        const deletedMov= await deleteMovie(req.params.movieID)
        if(deletedMov){

            res.status(200).json({ message : "Movie deleted successfully"})
        }else{

            res.status(404).json({message : "Movie Not Found"})
        }


    }catch(error){

        res.status(500).json({error : "unable to delete movie"})


    }
})

async function findMovieAndUpdate(movieID,dataToUpdate){

    try{

        const updatedMovie = await Movie.findByIdAndUpdate(movieID,dataToUpdate,{new : true})
        return updatedMovie

    }catch(error){

        throw error
    }
}

app.post("/movies/:movieID",async(req,res)=>{

    try{

        const movieUpdated = await findMovieAndUpdate(req.params.movieID,req.body)

        if(movieUpdated){

            res.status(200).json({message : "movie Updated successfully",updatedMovie : movieUpdated})


        }else{

            res.status(404).json({error : "Movie not found"})
        }
        

    }catch(error){

        res.status(500).json({error : "error in updating movie"})


    }
})

PORT = process.env.PORT

app.listen(PORT,()=>{

    console.log(`Server is running on port ${PORT}`)
})