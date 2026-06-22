import "./Features.css";

function Features() {
  return (
    <section className="features">

      <h2>Why MindCanvas?</h2>

      <div className="feature-container">

        <div className="card">
          <h3>😊 Mood Tracking</h3>
          <p>Record how you feel every day and understand your emotions.</p>
        </div>

        <div className="card">
          <h3>📖 Daily Journal</h3>
          <p>Write your thoughts, memories, and experiences in one place.</p>
        </div>

        <div className="card">
          <h3>🌱 Gratitude</h3>
          <p>Practice gratitude and focus on positive moments every day.</p>
        </div>

        <div className="card">
          <h3>📈 Progress</h3>
          <p>Track your journey and build a consistent journaling habit.</p>
        </div>

      </div>

    </section>
  );
}

export default Features;