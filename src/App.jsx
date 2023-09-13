import "./App.css";
import Home from "../src/pages/Home";
import About from "./pages/About";
import Technology from "./pages/Technology";
import Contact from "./pages/Contact";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route exact path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/technology" element={<Technology />} />
      <Route path="/Contact" element={<Contact />} />
    </Routes>
  );
}

export default App;
