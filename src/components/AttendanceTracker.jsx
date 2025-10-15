import React, { useState } from "react";

const AttendanceTracker = () => {
  const students = ["Aishwarya", "Rashmi", "Tejaswiraj", "Tanmayi", "Vyshnavi"];
  const [attendance, setAttendance] = useState(
    new Array(students.length).fill(false)
  );

  const handleCheckboxChange = (index) => {
    const updated = [...attendance];
    updated[index] = !updated[index];
    setAttendance(updated);
  };

  const presentCount = attendance.filter(Boolean).length;

  return (
    <div>
      <h2>Attendance Tracker</h2>
      <ul>
        {students.map((student, index) => (
          <li key={index}>
            <label>
              <input
                type="checkbox"
                checked={attendance[index]}
                onChange={() => handleCheckboxChange(index)}
              />
              {student}
            </label>
          </li>
        ))}
      </ul>
      <p>Total Present: {presentCount}</p>
    </div>
  );
};

export default AttendanceTracker;

