
type Movie = {
    id: number,
    title: string,
    director: string,
    duration: string,
    link?: string,
    description?: string,
    budget?: string


}
interface MovieListProps {
  movies: Movie[];
}
const MovieList = ({ movies }: MovieListProps) => {
  return (
    <table className="movie-menu">
      <thead>
        <tr>
          <th>Movie</th>
          <th>Director</th>
          <th>Duration</th>
          <th>Link</th>
          <th>Budget</th>
          <th>Description</th>
        </tr>
      </thead>
      <tbody>
        {movies.map((movie) => (
          <tr key={movie.id}>
            <td>{movie.title}</td>
            <td>{movie.director}</td>
            <td>{movie.duration}</td>
            <td>{movie.link}</td>
            <td>{movie.budget}</td>
            <td>{movie.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default MovieList;