import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Workouts from "./Workouts";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <header>
        <h2 className="logo">Fitness Info App</h2>
        <nav>
          <Link to="/home">Home</Link>
          <Link to="/workouts">Workouts</Link>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/home" element={<Home />} />
          <Route path="/workouts" element={<Workouts />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
export default App;
