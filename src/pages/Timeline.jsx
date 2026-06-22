import { useState } from "react";
import "./Timeline.css";

function Timeline() {
  const [search, setSearch] = useState("");
  const [selectedMood, setSelectedMood] = useState("All");

  const journals = [
    {
      id: 1,
      date: "20 June 2026",
      mood: "😊 Happy",
      title: "A Beautiful Day",
      preview: "Today I felt peaceful and productive..."
    },
    {
      id: 2,
      date: "19 June 2026",
      mood: "😌 Calm",
      title: "Learning React",
      preview: "Today I completed my routing..."
    },
    {
      id: 3,
      date: "18 June 2026",
      mood: "😍 Excited",
      title: "Family Time",
      preview: "Spent quality time with my family..."
    }
  ];

  const filteredJournals = journals.filter((journal) => {
    const matchesSearch =
      journal.title.toLowerCase().includes(search.toLowerCase()) ||
      journal.preview.toLowerCase().includes(search.toLowerCase());

    const matchesMood =
      selectedMood === "All" || journal.mood === selectedMood;

    return matchesSearch && matchesMood;
  });

  return (
    <div className="timeline">

      <h1>📚 My Journal Memories</h1>

      <div className="top-controls">

        <input
          type="text"
          placeholder="🔍 Search your memories..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedMood}
          onChange={(e) => setSelectedMood(e.target.value)}
        >
          <option>All</option>
          <option>😊 Happy</option>
          <option>😌 Calm</option>
          <option>😍 Excited</option>
        </select>

      </div>

      {filteredJournals.length > 0 ? (
        filteredJournals.map((journal) => (
          <div className="journal-box" key={journal.id}>

            <div className="emoji">
              {journal.mood.split(" ")[0]}
            </div>

            <div className="details">

              <div className="top-row">

                <h2>{journal.title}</h2>

                <span className="mood-badge">
                  {journal.mood}
                </span>

              </div>

              <div className="date-badge">
                📅 {journal.date}
              </div>

              <p>{journal.preview}</p>

              <div className="actions">
                <button className="edit-btn">
                  ✏️ Edit
                </button>

                <button className="delete-btn">
                  🗑 Delete
                </button>
              </div>

            </div>

          </div>
        ))
      ) : (
        <div className="empty-state">
          <h2>📖</h2>
          <p>No journals found.</p>
          <span>Start writing your next memory 🌸</span>
        </div>
      )}

    </div>
  );
}

export default Timeline;