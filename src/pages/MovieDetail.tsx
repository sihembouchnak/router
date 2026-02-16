import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { movies } from '../data/movies';

const MovieDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const movie = movies.find((m) => m.id === id);

  if (!movie) return <div style={{ padding: 20 }}>Movie not found. <Link to="/">Back</Link></div>;

  return (
    <div style={{ padding: 20 }}>
      <Link to="/">← Back to movies</Link>
      <h2>{movie.title} ({movie.year})</h2>
      <p>{movie.description}</p>
      <div style={{ marginTop: 12 }}>
        <iframe
          width="560"
          height="315"
          src={movie.trailer}
          title={movie.title}
          style={{ border: 0 }}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
};

export default MovieDetail;
