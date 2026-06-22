import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NewEntry from "./pages/NewEntry";
import Timeline from "./pages/Timeline";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/journal" element={<NewEntry />} />
      <Route path="/timeline" element={<Timeline />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;