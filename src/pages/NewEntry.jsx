import { useState } from "react";
import "./NewEntry.css";

function NewEntry() {
  const [selectedMood, setSelectedMood] = useState("");
  const [weather, setWeather] = useState("");
  const [journal, setJournal] = useState("");
  const [title, setTitle] = useState("");
  const [energy, setEnergy] = useState(5);

  const [gratitude1, setGratitude1] = useState("");
  const [gratitude2, setGratitude2] = useState("");
  const [gratitude3, setGratitude3] = useState("");

  const [saved, setSaved] = useState(false);

  const today = new Date().toDateString();

  const handleSave = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    if (!title || !journal) {
      alert("Please enter title and journal.");
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/myapp/api/journals/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Token ${token}`,
          },
          body: JSON.stringify({
            title: title,
            journal: journal,
            mood: selectedMood,
            weather: weather,
            energy: energy,
            gratitudes: [
              gratitude1,
              gratitude2,
              gratitude3,
            ],
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setSaved(true);

        setTimeout(() => {
          setSaved(false);
        }, 3000);

        // Clear Form
        setTitle("");
        setJournal("");
        setSelectedMood("");
        setWeather("");
        setEnergy(5);

        setGratitude1("");
        setGratitude2("");
        setGratitude3("");
      } else {
        alert(data.error || "Unable to save journal.");
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to backend.");
    }
  };

  return (
    <div className="journal-page">
      <div className="journal-card">

        <h1>🌿 Today's Reflection</h1>

        <h3>{today}</h3>

        <div className="quote-card">
          🌸 "Small reflections today create a better tomorrow."
        </div>

        {/* Mood */}
        <div className="section">
          <h3>😊 How are you feeling today?</h3>

          <div className="mood-grid">
            {[
              "😊 Happy",
              "😌 Calm",
              "😍 Excited",
              "😔 Sad",
              "😡 Angry",
              "😴 Tired",
            ].map((mood) => (
              <div
                key={mood}
                className={`mood-card ${
                  selectedMood === mood ? "active" : ""
                }`}
                onClick={() => setSelectedMood(mood)}
              >
                <h2>{mood.split(" ")[0]}</h2>
                <span>{mood.split(" ")[1]}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Weather */}
        <div className="section">
          <h3>🌤️ Weather Today</h3>

          <div className="weather-grid">
            {["☀️", "🌧️", "⛈️", "🌙"].map((item) => (
              <div
                key={item}
                className={weather === item ? "active" : ""}
                onClick={() => setWeather(item)}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Energy */}
        <div className="section">
          <h3>⚡ Energy Level</h3>

          <input
            type="range"
            min="1"
            max="10"
            value={energy}
            onChange={(e) => setEnergy(Number(e.target.value))}
            className="energy-slider"
          />

          <div className="energy-labels">
            <span>Low</span>
            <span>High</span>
          </div>
        </div>

        {/* Gratitude */}
        <div className="section">
          <h3>💛 Three Things I'm Grateful For</h3>

          <input
            type="text"
            placeholder="🌸 Gratitude #1"
            value={gratitude1}
            onChange={(e) => setGratitude1(e.target.value)}
          />

          <input
            type="text"
            placeholder="🌿 Gratitude #2"
            value={gratitude2}
            onChange={(e) => setGratitude2(e.target.value)}
          />

          <input
            type="text"
            placeholder="✨ Gratitude #3"
            value={gratitude3}
            onChange={(e) => setGratitude3(e.target.value)}
          />
        </div>

        {/* Title */}
        <input
          type="text"
          placeholder="Give today's journal a title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Journal */}
        <textarea
          rows="8"
          value={journal}
          onChange={(e) => setJournal(e.target.value)}
          placeholder="Start writing your thoughts..."
        ></textarea>

        <p className="counter">
          {journal.length}/500 Characters
        </p>

        <button onClick={handleSave}>
          🌸 Save Journal
        </button>

        {saved && (
          <div className="success-message">
            ✅ Journal Saved Successfully!
          </div>
        )}

      </div>
    </div>
  );
}

export default NewEntry;