
//import axios module
const axios = require("axios");

//After starting the JSON server check the port on which it is running and
//accordingly change the port in the baseUrl given below
const baseUrl = "http://localhost:3000/movies";

//This method will get all movies from json server
const getMovies = (done) => {
  axios
    .get(baseUrl)
    .then((response) => done(null, response.data))
    .catch((err) => done(err));
};

//This method will get specific movie id from json server
const getMovieById = (movieId, done) => {
  axios
    .get(`${baseUrl}/${movieId}`)
    .then((response) => done(null, response.data))
    .catch((err) => done(err));
};

//This method will save Movie details in Json server
const saveMovieDetails = (movieDetails, done) => {
  axios
    .post(baseUrl, movieDetails)
    .then((response) => done(null, response.data))
    .catch((err) => done(err));
};

//This method will update MovieDetails in Json Server
const updateMovieDetails = (movieId, movieDetails, done) => {
  axios
    .patch(`${baseUrl}/${movieId}`, movieDetails)
    .then((response) => done(null, response.data))
    .catch((err) => done(err));
};

//This method will delete specific movie from Json Server
const deleteMovieById = (movieId, done) => {
  axios
    .delete(`${baseUrl}/${movieId}`)
    .then((response) => done(null, response.data))
    .catch((err) => done(err));
};

module.exports = {
  getMovies,
  getMovieById,
  saveMovieDetails,
  deleteMovieById,
  updateMovieDetails,
};
