import React from "react";
import { useNavigate } from "react-router-dom";
import { FiShoppingCart } from "react-icons/fi";
import Home from "./Home";
import Ai from "../components/Ai";

function Home2() {
  const navigate = useNavigate();

  // Kisi bhi button, link ya product card par click ho to login page kholo
  const handleClick = (e) => {
    if (e.target.closest("button, a, .cursor-pointer")) {
      e.preventDefault();
      e.stopPropagation();
      navigate("/login");
    }
  };

  return (
    <div onClickCapture={handleClick}>
      <nav className="flex flex-wrap items-center justify-between gap-3 px-6 py-3 bg-gradient-to-r from-teal-50 to-slate-200">
        <div className="flex items-center gap-2">
          <div className="bg-orange-500 text-white p-2 rounded-xl">
            <FiShoppingCart />
          </div>
          <span className="text-xl font-bold text-slate-800">
            Apna<span className="text-orange-500">Cart</span>
          </span>
        </div>

        <button
          type="button"
          className="bg-orange-500 text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-orange-600"
        >
          Login / Register
        </button>
      </nav>

      <Home />
      <Ai />
    </div>
  );
}

export default Home2;