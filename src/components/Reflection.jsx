import "./Reflection.css";

function Reflection() {
  const prompts = [
    "🌸 What made you smile today?",
    "💙 What challenged you today?",
    "🌱 What are you grateful for?",
    "✨ What's one thing you'll improve tomorrow?"
  ];

  return (
    <section className="reflection">
      <h2>Today's Reflection</h2>

      <div className="reflection-container">
        {prompts.map((item, index) => (
          <div className="reflection-card" key={index}>
            <p>{item}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Reflection;