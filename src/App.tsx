import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetail from './pages/MovieDetail';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: 'Arial, sans-serif', padding: 20 }}>
        <header style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src="/logo.svg" alt="logo" width={48} height={48} />
          <div>
            <h1 style={{ margin: 0 }}>React Router Checkpoint</h1>
            <small>Sihem Bouchnak — Student</small>
          </div>
        </header>

        <nav style={{ marginTop: 12 }}>
          <Link to="/">Home</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
      
