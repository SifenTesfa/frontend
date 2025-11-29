import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Frontpage from "./components/Frontpage";
import Hero from "./components/Hero";
import ProfileCarousel from "./components/ProfileCarousel";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Frontpage />} />
        <Route path="/hero" element={<Hero />} />
        <Route path="/profil-carousel" element={<ProfileCarousel />} />
      </Routes>
    </Router>
  );
}

export default App;
