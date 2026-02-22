import React, { useContext } from 'react';
import { StudentContext } from './StudentContext';

const students = [
  { id: 1, name: 'Bharathi', roll: '101' },
  { id: 2, name: 'Sachin', roll: '102' },
  { id: 3, name: 'Raja', roll: '103' },
  { id: 4, name: 'Prakash', roll: '104' },
];

function StudentList() {
  const { favourites, addFavourite, removeFavourite } = useContext(StudentContext);

  return (
    <div style={{ padding: '20px' }}>
      <h1>All Students</h1>
      <ul>
        {students.map(student => (
          <li key={student.id} style={{ margin: '10px 0' }}>
            {student.name} (Roll: {student.roll})
            {favourites.find(f => f.id === student.id) ? (
              <button onClick={() => removeFavourite(student.id)} style={{ marginLeft: '10px' }}>Remove</button>
            ) : (
              <button onClick={() => addFavourite(student)} style={{ marginLeft: '10px' }}>Add to Favourite</button>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;