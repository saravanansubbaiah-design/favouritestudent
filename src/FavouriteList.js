import React, { useContext } from 'react';
import { StudentContext } from './StudentContext';

function FavouriteList() {
  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div style={{ padding: '20px' }}>
      <h1>Favourite Students</h1>
      {favourites.length === 0 ? (
        <p>No favourite students added yet.</p>
      ) : (
        <ul>
          {favourites.map(student => (
            <li key={student.id} style={{ margin: '10px 0' }}>
              {student.name} (Roll: {student.roll})
              <button onClick={() => removeFavourite(student.id)} style={{ marginLeft: '10px' }}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FavouriteList;