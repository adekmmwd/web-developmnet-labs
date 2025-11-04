import React, { useState } from 'react';


function App() {
    const [movies, setMovies] = useState([]);
    const [title, setTitle] = useState('');
    const [comment, setComment] = useState('');
    const [rating, setRating] = useState(3); // Default to 3


    const getStarEmojis = (count) => {
        return Array(count).fill('⭐').join('');
    };


    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        const newMovie = {
            id: Date.now(),
            title,
            rating,
            comment,
        };

        setMovies((prevMovies) => [...prevMovies, newMovie]);


        setTitle('');
        setComment('');
        setRating(3);
    };


    const handleRemove = (id) => {
        setMovies((prevMovies) => prevMovies.filter(movie => movie.id !== id));
    };

    return (
        <div className="simple-app">
            <h1>Simple Movie Watch List</h1>

            {/* --- ADD MOVIE FORM --- */}
            <form onSubmit={handleSubmit} className="simple-form">
                <input
                    type="text"
                    placeholder="Movie Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                {}
                <select
                    value={rating}
                    onChange={(e) => setRating(parseInt(e.target.value))}
                >
                    <option value={1}>1 Star</option>
                    <option value={2}>2 Stars</option>
                    <option value={3}>3 Stars</option>
                    <option value={4}>4 Stars</option>
                    <option value={5}>5 Stars</option>
                </select>

                {}
                <textarea
                    placeholder="Comment Review (Optional)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    rows="1"
                />

                <button type="submit">Add Movie</button>
            </form>

            <hr/>

            {}
            <div className="movie-list">
                <h2>Watch List</h2>
                {movies.length === 0 ? (
                    <p>No movies added yet.</p>
                ) : (
                    movies.map((movie) => (
                        <div key={movie.id} className="movie-item">
                            <div className="movie-details">
                                <strong>{movie.title}</strong>
                                <p className="rating">{getStarEmojis(movie.rating)}</p>
                                {movie.comment && <p className="comment">"{movie.comment}"</p>}
                            </div>

                            {}
                            <button onClick={() => handleRemove(movie.id)}>Remove</button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default App;