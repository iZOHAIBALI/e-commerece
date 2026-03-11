import React from "react";
import { FaCartArrowDown } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Header = () => {
  // Accessing cart length from Redux state
  const cartItems = useSelector((state) => state.cart);

  return (
    /* Adjusted outer padding: Small on mobile, larger on desktop */
    <header className="p-4 md:p-12">
      <nav className="bg-blue-600/90 backdrop-blur-md text-white px-6 py-4 md:px-10 md:py-6 flex justify-between items-center shadow-xl border border-white/10">
        {/* Logo and Navigation */}
        <div className="flex items-center gap-6 md:gap-10">
          <Link to="/" className="flex items-center gap-4 group">
            <span className="text-xl md:text-3xl font-black tracking-tighter group-hover:text-blue-200 transition-colors">
              NEX
            </span>
            <div className="h-6 w-0.5 bg-white/30 hidden sm:block"></div>
            <span className="hidden sm:inline-block text-sm md:text-base font-bold tracking-widest hover:text-blue-200 transition-colors">
              HOME
            </span>
          </Link>
        </div>

        {/* Cart Section */}
        <Link to="/selected" className="relative group">
          <div className="p-2 md:p-3 bg-white/10 rounded-xl group-hover:bg-white/20 transition-all duration-300 group-active:scale-90">
            <FaCartArrowDown size={24} className="md:text-2xl" />

            {/* Cart Count Badge */}
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] md:text-xs font-bold w-5 h-5 md:w-6 md:h-6 flex items-center justify-center rounded-full border-2 border-blue-600 shadow-lg">
              {cartItems.items.length}
            </span>
          </div>
        </Link>
      </nav>
    </header>
  );
};

export default Header;
