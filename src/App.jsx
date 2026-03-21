import React from "react";
import Navbar from "../components/Navgar";
import Home from "../components/Home";
import Footer from "../components/Footer";

function App() {
  return (
    <div className="bg-slate-900 text-gray-100 min-h-screen flex flex-col">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}

export default App;