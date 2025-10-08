import axios from "axios";
const usersUrl = "http://localhost:4000/";

export const getMovies = async () => {
  try {
    return await axios.get(`${usersUrl}api/movies`);
  } catch (err) {
    console.log(err.message);

    return err.message;
  }
};

export const getMovieDetail = async (id) => {
  try {
    return await axios.get(`${usersUrl}api/movies/${id}`);
  } catch (err) {
    console.log(err.message);

    return err.message;
  }
};
