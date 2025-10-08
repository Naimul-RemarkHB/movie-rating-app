import { AllMovies, Footer, Navbar, UpcomingMoviesList } from "../components";

function Home() {
  return (
    <>
      <Navbar />
      <UpcomingMoviesList />
      <AllMovies />
      <Footer />
    </>
  );
}

export default Home;
