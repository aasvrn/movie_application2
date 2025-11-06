//import service layer
const service = require("./movieservice");

const getMovies = (done) => {
  //call service method getMovies method
  service.getMovies(done);
};

const getMovieById = (movieId, done) => {
  //call service method getMovieById method
  service.getMovieById(movieId, done);
};

const saveMovieDetails = (movieDetails, done) => {
  //call service method saveMovieDetails method
  service.saveMovieDetails(movieDetails, done);
};

const updateMovieDetails = (movieId, movieDetails, done) => {
  //call service method updateMovieDetails method
  service.updateMovieDetails(movieId, movieDetails, done);
};

const deleteMovieById = (movieId, done) => {
  //call service method deleteMovieById method
  service.deleteMovieById(movieId, done);
};

module.exports = {
  getMovies,
  getMovieById,
  saveMovieDetails,
  updateMovieDetails,
  deleteMovieById,
};
