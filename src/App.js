import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentList from './StudentList';
import FavouriteList from './FavouriteList';
import { StudentProvider } from './StudentContext';

function App() {
  return (
    <StudentProvider>
      <Router>
        <nav style={{ padding: '10px', borderBottom: '1px solid #ccc' }}>
          <Link to="/" style={{ marginRight: '10px' }}>All Students</Link>
          <Link to="/favourites">Favourite Students</Link>
        </nav>

        <Routes>
          <Route path="/" element={<StudentList />} />
          <Route path="/favourites" element={<FavouriteList />} />
        </Routes>
      </Router>
    </StudentProvider>
  );
}

export default App;