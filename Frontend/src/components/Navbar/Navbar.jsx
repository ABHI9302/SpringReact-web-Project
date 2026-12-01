import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { IoMdSearch } from "react-icons/io";
import { FaCartShopping, FaBars, FaXmark } from "react-icons/fa6";
import Logo from "../../assets/logo.png";
import DarkMode from "./DarkMode";

const MenuLinks = [
  { id: 1, name: "Home", link: "/#home" },
  { id: 2, name: "Shop", link: "/#products" },
  { id: 3, name: "Services", link: "/#services" },
  { id: 4, name: "Blog", link: "/#blogs" },
];

const Navbar = ({ handleOrderPopup }) => {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="bg-white dark:bg-gray-900 dark:text-white duration-200 sticky top-0 z-40 shadow-sm">
      <div className="container py-3 lg:py-0">
        <div className="flex justify-between items-center">
          {/* Logo + desktop links */}
          <div className="flex items-center gap-4">
            <Link
              to="/#home"
              className="flex items-center gap-2 font-bold text-2xl sm:text-3xl select-none"
            >
              <img src={Logo} alt="Shopsy" className="w-10" />
              Abhi
            </Link>
            <ul className="hidden lg:flex items-center gap-4">
              {MenuLinks.map((item) => (
                <li key={item.id}>
                  <Link
                    to={item.link}
                    className="inline-block px-4 py-4 font-semibold text-gray-600 hover:text-black dark:text-white/70 dark:hover:text-white duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Search, cart, dark mode, hamburger */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="relative group hidden sm:block">
              <input type="text" placeholder="Search" className="search-bar" />
              <IoMdSearch className="text-xl text-gray-600 group-hover:text-primary dark:text-gray-400 absolute top-1/2 -translate-y-1/2 right-3 duration-200" />
            </div>

            <button
              onClick={handleOrderPopup}
              className="relative p-3 cursor-pointer"
              aria-label="Order now"
            >
              <FaCartShopping className="text-xl text-gray-600 dark:text-gray-400" />
              <div className="w-4 h-4 bg-red-500 text-white rounded-full absolute top-0 right-0 flex items-center justify-center text-xs">
                1
              </div>
            </button>

            {/* Auth (sm and up) */}
            <div className="hidden sm:flex items-center gap-2">
              {user ? (
                <>
                  <span className="text-sm font-semibold max-w-[120px] truncate">
                    Hi, {user.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="text-sm border border-primary text-primary px-3 py-1 rounded-full hover:bg-primary hover:text-white duration-200 cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-sm font-semibold px-3 py-1 rounded-full hover:text-primary duration-200"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="text-sm bg-primary text-white px-4 py-1.5 rounded-full hover:opacity-90 duration-200"
                  >
                    Sign up
                  </Link>
                </>
              )}
            </div>

            <DarkMode />

            <button
              className="lg:hidden p-2 text-2xl cursor-pointer"
              aria-label="Toggle menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / tablet menu */}
      {menuOpen && (
        <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
          <ul className="container py-3 flex flex-col">
            {MenuLinks.map((item) => (
              <li key={item.id}>
                <Link
                  to={item.link}
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 font-semibold text-gray-700 dark:text-white/80 hover:text-primary duration-200"
                >
                  {item.name}
                </Link>
              </li>
            ))}
            <li className="sm:hidden border-t border-gray-200 dark:border-gray-700 mt-2 pt-3 flex items-center gap-3">
              {user ? (
                <>
                  <span className="font-semibold truncate">Hi, {user.name}</span>
                  <button onClick={handleLogout} className="ml-auto text-sm border border-primary text-primary px-4 py-1 rounded-full cursor-pointer">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMenuOpen(false)} className="font-semibold">Login</Link>
                  <Link to="/register" onClick={() => setMenuOpen(false)} className="ml-auto bg-primary text-white text-sm px-4 py-1.5 rounded-full">
                    Sign up
                  </Link>
                </>
              )}
            </li>
            <li className="pt-3 sm:hidden">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full rounded-full border border-gray-300 dark:border-gray-600 dark:bg-gray-800 px-4 py-2 focus:outline-none focus:border-primary"
                />
                <IoMdSearch className="text-xl text-gray-500 absolute top-1/2 -translate-y-1/2 right-3" />
              </div>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
