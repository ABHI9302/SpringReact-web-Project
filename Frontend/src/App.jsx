import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer.jsx";
import Popup from "./components/Popup/Popup.jsx";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Scrolls to #section after navigating (e.g. from /login to /#products)
const ScrollToHash = () => {
  const { pathname, hash } = useLocation();
  React.useEffect(() => {
    if (hash) {
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
      }, 50);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  return null;
};

const App = () => {
  const [orderPopup, setOrderPopup] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState(null);

  // Open the order popup. If a product object is passed, the order is for that product.
  const openOrderPopup = (product) => {
    setSelectedProduct(product && product.id ? product : null);
    setOrderPopup(true);
  };
  const closeOrderPopup = () => setOrderPopup(false);

  React.useEffect(() => {
    AOS.init({ duration: 800, easing: "ease-in-sine", delay: 100, offset: 100 });
  }, []);

  return (
    // overflow-x-clip (not hidden) so the sticky navbar keeps working
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 overflow-x-clip">
      <ScrollToHash />
      <Navbar handleOrderPopup={openOrderPopup} />
      <Routes>
        <Route path="/" element={<Home openOrderPopup={openOrderPopup} />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Home openOrderPopup={openOrderPopup} />} />
      </Routes>
      <Footer />
      <Popup
        orderPopup={orderPopup}
        handleOrderPopup={closeOrderPopup}
        selectedProduct={selectedProduct}
      />
    </div>
  );
};

export default App;
