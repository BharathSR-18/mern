import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./navbar";
import Home from "./Pages/Home.jsx";
import Login from "./Pages/login.jsx";
import Signup from "./Pages/signup.jsx";
import About from "./Pages/About";
import Contact from "./Pages/Contact.jsx";


function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;