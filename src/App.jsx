import { useState } from 'react';
import cities from './cities.json';
import './index.css';

function App() {
  const [inputValue, setInputValue] = useState("");
  const [suggestion, setSuggestion] = useState(null);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.trim() === "") {
      setSuggestion(null);
      return;
    }

    const filteredCities = cities
      .filter(city =>
        city.toLowerCase().includes(value.toLowerCase())
      )
      .slice(0, 1);

    setSuggestion(filteredCities[0] || null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && suggestion) {
      setInputValue(suggestion);
      setSuggestion(null);
    }
  };

  const handleClickSuggestion = () => {
    if (suggestion) {
      setInputValue(suggestion);
      setSuggestion(null);
    }
  };

  return (
    <div className="app-container">
      <input
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        className="city-input"
        placeholder={suggestion ? suggestion : "Type a city name..."}
      />

      {suggestion && (
        <span
          className="suggestion-text"
          onClick={handleClickSuggestion}
        >
          {suggestion}
        </span>
      )}
    </div>
  );
}

export default App;