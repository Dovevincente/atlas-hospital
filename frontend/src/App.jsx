import { Routes, Route } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Departments from "./components/Departments";
import Doctors from "./components/Doctors";

// Pages
import Appointment from "./pages/Appointment";
import Contact from "./pages/Contact";

// Home Page Layout
function Home() {
  return (
    <>
      <Hero />
      <Departments />
      <Doctors />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        
        {/* Full Pages */}
        <Route path="/departments" element={<Departments />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/appointment" element={<Appointment />} />
        <Route path="/contact" element={<Contact />} />

        {/* Optional: 404 Page */}
        <Route path="*" element={<h1 className="text-center text-4xl py-20">404 - Page Not Found</h1>} />
      </Routes>
    </>
  );
}

export default App;