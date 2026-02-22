import React, { createContext, useState } from 'react';

export const StudentContext = createContext();

export const StudentProvider = ({ children }) => {
  const [favourites, setFavourites] = useState([]);

  const addFavourite = (student) => {
    setFavourites(prev => {
      if (!prev.find(s => s.id === student.id)) return [...prev, student];
      return prev;
    });
  };

  const removeFavourite = (studentId) => {
    setFavourites(prev => prev.filter(s => s.id !== studentId));
  };

  return (
    <StudentContext.Provider value={{ favourites, addFavourite, removeFavourite }}>
      {children}
    </StudentContext.Provider>
  );
};