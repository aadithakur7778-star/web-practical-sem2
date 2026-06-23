import { useState } from "react";
import "./App.css";

function App() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);
  const [error, setError] = useState("");

  const calculateAge = () => {
    if (!dob) {
      setError("Please select your birth date");
      return;
    }

    const birthDate = new Date(dob);
    const today = new Date();

    if (birthDate > today) {
      setError("Birth date cannot be in future");
      return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
      months--;
      const lastMonth = new Date(
        today.getFullYear(),
        today.getMonth(),
        0
      ).getDate();

      days += lastMonth;
    }

    if (months < 0) {
      years--;
      months += 12;
    }

    setAge({ years, months, days });
    setError("");
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Age Calculator</h1>

        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />

        <button onClick={calculateAge}>
          Calculate Age
        </button>

        {error && <p className="error">{error}</p>}

        {age && (
          <div className="result">
            <h2>Your Age</h2>
            <p>{age.years} Years</p>
            <p>{age.months} Months</p>
            <p>{age.days} Days</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;