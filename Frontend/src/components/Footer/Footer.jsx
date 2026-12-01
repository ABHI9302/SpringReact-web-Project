
import React from "react";
import Logo from "../../assets/logo.png";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaPinterestP,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-white border-t-2 border-black px-10 md:px-8 lg:px-20 pt-0.5 pb-0.5 text-[#465b52]">

      <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 items-start">

        {/* Contact Section */}
        <div>
          <img
            src={Logo}
            alt="Logo"
            className="w-10 mb-4"
          />

          <h3 className="text-xl font-bold text-gray-900 mb-5">
            Contact
          </h3>

          <div className="space-y-1 text-sm leading-6">
            <p>
              <strong className="text-gray-900">Address:</strong>{" "}
              Hyderabad GPO: 500001
              Ameerpet
            </p>

            <p>
              <strong className="text-gray-900">Phone:</strong>{" "}
              +01 2222 365 / (+91) 01 2345 678

            </p>

            <p>
              <strong className="text-gray-900">E-mail Id:</strong>{" "}
             abhishek.yadav.ghaziabad@gmail.com
            </p>
          </div>

          <h4 className="font-bold text-gray-700 mt-4 mb-2">
            Follow Us
          </h4>

          <div className="flex items-center gap-4">
            {[FaFacebookF, FaInstagram, FaTwitter, FaPinterestP].map(
              (Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-[#465b52] hover:bg-[#088178] hover:text-white transition-all duration-300"
                >
                  <Icon size={15} />
                </a>
              )
            )}
          </div>
        </div>

        {/* About Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-700 mb-3">
            About
          </h3>

          <ul className="space-y-2 text-sm">
            {[
              "About Us",
              "Delivery Information",
              "Privacy Policy",
              "Contact Us",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-[#088178] hover:pl-1 transition-all duration-100"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* My Account Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-700 mb-3">
            My Account
          </h3>

          <ul className="space-y-2 text-sm">
            {[
              "Sign In",
              "View Cart",
              "My Wishlist",
              "Track My Order",
              "Help",
            ].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-[#088178] hover:pl-1 transition-all duration-100"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Install App Section */}
        <div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Install App
          </h3>

          <p className="text-sm mb-2">
            From App Store or Google Play
          </p>

          <div className="flex flex-wrap gap-1">
            <a
              href="#"
              className="border border-[#088178] rounded-lg px-3 py-2 text-sm font-semibold hover:bg-[#088178] hover:text-white transition"
            >
              App Store
            </a>

            <a
              href="#"
              className="border border-[#088178] rounded-lg px-3 py-2 text-sm font-semibold hover:bg-[#088178] hover:text-white transition"
            >
              Google Play
            </a>
          </div>

          <p className="text-sm mt-3 mb-2">
            Secured Payment Gateways
          </p>

          <div className="flex gap-1 flex-wrap">
            <span className="border rounded px-3 py-2 text-xs font-bold">
              VISA
            </span>

            <span className="border rounded px-3 py-2 text-xs font-bold">
              MASTER CARD
            </span>

            <span className="border rounded px-2 py-1 text-xs font-bold">
              UPI
            </span>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="border-t border-gray-200 mt-10 pt-6 text-center">
        <p className="text-sm text-gray-500">
          © 2026 Abhiyadav. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;
