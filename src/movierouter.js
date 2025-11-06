
//import all the modules required 
const express = require("express");
const router = express.Router();
const movieController = require("./moviecontroller");

/**
 * API to get the details of all movies
 * EFFECTIVE URL: GET /api/v1/movies
 */
router.get("/", (req, res) => {
  try {
    //calling controller method and passing the parameters 
    //return the response as per error or result coming from controller
    movieController.getMovies((err, results) => {
      if (err) return res.status(500).json({ message: "Failed to fetch movies", error: err.message || err });
      return res.status(200).json(results);
    })
  } catch (err) {
    return res.status(500).json({ message: "Unexpected error" });
  }
});
/**
 * API to get the details of specific movie
 * EFFECTIVE URL: GET /api/v1/movie/:movieId
 */
//
router.get("/:movieId", (req, res) => {
  try {
    //retreive moviedId from req.params
    const { movieId } = req.params;

    //calling controller method and passing the parameters 
    //return the response as per error or result coming from controller
    movieController.getMovieById(movieId, (err, results) => {
      if (err) return res.status(500).json({ message: "Failed to fetch movie", error: err.message || err });
      if (!results || Object.keys(results).length === 0) return res.status(404).json({ message: "Movie not found" });
      return res.status(200).json(results);
    });

  } catch (err) {
    return res.status(500).json({ message: "Unexpected error" });
  }
});

/**
 * API to save new movie
 * EFFECTIVE URL: POST /api/v1/movies
 */
router.post("/", (req, res) => {
  try {
    //retreive movieDetails from req.body
    const movieDetails = req.body;
     //calling controller method and passing the parameters 
    //return the response as per error or result coming from controller
    movieController.saveMovieDetails(movieDetails, (err, results) => {
      if (err) return res.status(500).json({ message: "Failed to create movie", error: err.message || err });
      return res.status(201).json(results);
    });

  } catch (err) {
    return res.status(500).json({ message: "Unexpected error" });
  }
});

/**
 * API to edit movie detail
 * EFFECTIVE URL: PATCH /api/v1/movies/:movieId
 */
router.patch("/:movieId", (req, res) => {
  try {
     //retreive moviedId from req.params
    const { movieId } = req.params;
    //retreive movieDetails from req.body
    const movieDetails = req.body;
    //calling controller method and passing the parameters 
    //return the response as per error or result coming from controller
    movieController.updateMovieDetails(movieId, movieDetails, (err, results) => {
      if (err) return res.status(500).json({ message: "Failed to update movie", error: err.message || err });
      return res.status(200).json(results);
    });

  } catch (err) {
    return res.status(500).json({ message: "Unexpected error" });
  }
});

/**
 * API to delete movie
 * EFFECTIVE URL: DELETE /api/v1/movies/:movieId
 */
router.delete("/:movieId", (req, res) => {
  try {
     //retreive moviedId from req.params
    const { movieId } = req.params;
       //calling controller method and passing the parameters 
      //return the response as per error or result coming from controller
    movieController.deleteMovieById(movieId, (err, results) => {
      if (err) return res.status(500).json({ message: "Failed to delete movie", error: err.message || err });
      return res.status(200).json(results || { message: "Deleted" });
    })
     

  } catch (err) {
    return res.status(500).json({ message: "Unexpected error" });
  }
});

module.exports = router;
