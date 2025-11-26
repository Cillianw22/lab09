import Card from 'react-bootstrap/Card';
import { Link } from 'react-router-dom';
import axios from "axios";
import Button from 'react-bootstrap/Button';
// Modifed movieItem.js to include a delete button for each movie you add to the list
const MovieItem = (props) => {

    const handleDelete = (e) => {
        e.preventDefault();
        axios.delete('http://localhost:3000/api/movie/' + props.myMovie._id)
            .then(() => {
                props.Reload(); // Refresh the movie list after deletion
            })
            .catch((error) => {
                console.error("Error deleting movie:", error);
            });
    };

    return (
        <div>
            <Card className="text-center">
                <Card.Body>
                    <Card.Title>{props.myMovie.title},{props.myMovie._id}</Card.Title>
                    <img src={props.myMovie.poster} />
                </Card.Body>

                <Card.Footer className="text-muted">
                    {props.myMovie.year}
                </Card.Footer>

                <Link className='btn btn-primary' to={"/edit/" + props.myMovie._id}>
                    Edit
                </Link>

                {/* Delete button */}
                <Button variant="danger" onClick={handleDelete}>
                    Delete
                </Button>
            </Card>
        </div>
    );
};

export default MovieItem;
