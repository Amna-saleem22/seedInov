import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import Navbar from "./Component/Navbar";
import Hero from "./Component/Hero";
import Brands from "./Component/Brands";
import Ai from "./Component/Ai";
import Services from "./Component/Services";
import About from "./Component/About";
import Footer from "./Component/Footer";
import Testimonials from "./Component/Testimonials";
import CoreServices from "./Component/CoreServices";
import AISolutions from "./Component/AISolutions";
import Project from "./Component/Project";
import Coaching from "./Component/Coaching";
import Home from "./Component/Home";
import Blogs from "./Component/Blogs";
import AOS from "aos";
import "aos/dist/aos.css";
import "./App.css";

function App() {
  const theme = useSelector((state) => state.theme.theme);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
    
    // Body par bhi theme class apply karein
    document.body.className = theme === "dark" ? "dark-theme" : "light-theme";
  }, [theme]); // ✅ Theme change par yeh run hoga

  return (
    <Router>
      <div
        className={`app min-vh-100 d-flex flex-column ${
          theme === "dark" ? "dark-theme" : "light-theme"
        }`}
      >
        <Navbar />

        <Routes>
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Brands />
                <Ai />
                <Project />
                <Coaching />
                <Testimonials />
                <Services />
                <CoreServices />
                <Home />
                <AISolutions />
                <About />
              </>
            }
          />
          <Route path="/blogs" element={<Blogs />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;