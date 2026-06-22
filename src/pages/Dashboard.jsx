import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard">

        {/* Welcome Section */}
        <div className="welcome-card">
          <h1>🌸 Welcome Back, Subha!</h1>
          <p>Every thought you write is a step towards self-growth.</p>
        </div>

        {/* Stats */}
        <div className="dashboard-cards">

          <div className="card">
            <h2>📖</h2>
            <h3>18</h3>
            <p>Total Journals</p>
          </div>

          <div className="card">
            <h2>😊</h2>
            <h3>Happy</h3>
            <p>Top Mood</p>
          </div>

          <div className="card">
            <h2>🔥</h2>
            <h3>7 Days</h3>
            <p>Current Streak</p>
          </div>

          <div className="card">
            <h2>📅</h2>
            <h3>12</h3>
            <p>This Month</p>
          </div>

        </div>

        {/* Mood Overview */}
        <div className="mood-summary">

          <h2>📊 Mood Overview</h2>

          <div className="mood-row">
            <span>😊 Happy</span>
            <div className="bar happy"></div>
          </div>

          <div className="mood-row">
            <span>😌 Calm</span>
            <div className="bar calm"></div>
          </div>

          <div className="mood-row">
            <span>😔 Sad</span>
            <div className="bar sad"></div>
          </div>

        </div>

        {/* Recent Journals */}
        <div className="recent">

          <h2>📝 Recent Journals</h2>

          <div className="journal-card">
            <h3>😊 Productive Day</h3>
            <small>22 June 2026</small>

            <p>
              Completed my React project and learned many new concepts...
            </p>

            <button>Edit</button>
            <button>Delete</button>

          </div>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Dashboard;