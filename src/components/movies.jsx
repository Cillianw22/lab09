import MovieItem from './movieItem';

const Movies = (props) => {
    return props.myMovies.map((movie) => {
        return (
            <MovieItem
                myMovie={movie}          
                key={movie._id}          
                Reload={props.ReloadData} // Needed for refresh, passes Reload function as a prop to MovieItem
            />
        );
    });
};

export default Movies;
