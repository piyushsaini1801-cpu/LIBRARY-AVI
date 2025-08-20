import React, { useState } from 'react';

function App() {
  const [students, setStudents] = useState([]);
  const totalSeats = 50;

  return (
    <div style={{ fontFamily: 'Arial', textAlign: 'center', padding: '20px' }}>
      <h1 style={{ color: '#800000' }}>📚 Avi e-Library</h1>
      <p>Total Seats: {totalSeats}</p>
      <p>Occupied: {students.length}</p>
      <p>Available: {totalSeats - students.length}</p>
    </div>
  );
}

export default App;
