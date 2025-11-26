import { useEffect, useState } from "react";
import axios from 'axios';
import Movies from "./movies";

const Read = () => {
    const [myMovies, setMovie] = useState([]);
    //adds the ability for read.jsx to handle reloading
    const Reload = () => {
        console.log("Reloading movie data...");
        axios.get('http://localhost:3000/api/movies', {
            headers: {
                'X-Martin-Header': 'some value',
                'Content-Type': 'application/json'
            }
        })
        .then((response) => {
            console.log(response.data.myArray);
            setMovie(response.data.myArray);
        })
        .catch((error) => {
            //error popup if data fails to reload
            console.error("Error reloading data:", error);
        });
    };

    useEffect(() => {
        Reload();
    }, []);

    return (
        <div>
            <h1>Hello from Read component</h1>
            <Movies myMovies={myMovies} ReloadData={Reload} />
        </div>
    );
};

export default Read;
