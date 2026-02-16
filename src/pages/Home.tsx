import React from 'react';
import { Link } from 'react-router-dom';
import { movies } from '../data/movies';

const Home: React.FC = () => {
  return (
    <div style={{ padding: 20 }}>
      <h2>Movies</h2>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        {movies.map((m) => (
          <Link key={m.id} to={`/movie/${m.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
            <div style={{ width: 180, border: '1px solid #ddd', padding: 8, borderRadius: 8 }}>
              <img src={m.poster} alt={m.title} width={160} height={90} style={{ objectFit: 'cover' }} />
              <h4 style={{ margin: '8px 0 4px' }}>{m.title} ({m.year})</h4>
              <p style={{ margin: 0, color: '#555' }}>{m.description.slice(0, 60)}...</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
