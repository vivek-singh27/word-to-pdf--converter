import React from "react";

function Navbar() {
  return (
    <>
      <div className="w-full bg-gradient-to-r from-slate-800 via-slate-900 to-slate-800 shadow-2xl h-16 fixed top-0 z-50 border-b border-green-500/30">
        <div className="max-w-screen-2xl mx-auto container px-6 py-3 md:px-40 h-full flex items-center">
          <div className="flex justify-between w-full items-center">
            <h1 className="text-2xl cursor-pointer font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent hover:from-green-400 hover:to-green-200 transition-all duration-300">
              Word<span className="text-3xl text-green-400 drop-shadow-lg">To</span>PDF
            </h1>
            <h1 className="mt-0 text-2xl cursor-pointer font-bold text-gray-300 hover:text-green-400 hover:scale-110 transition-all duration-300">
              Home
            </h1>
          </div>
        </div>
      </div>
    </>
  );
}

export default Navbar;