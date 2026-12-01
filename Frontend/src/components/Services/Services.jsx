import React from "react";
import { FaCarSide, FaHeadset, FaWallet } from "react-icons/fa";
import { FaCheckDouble } from "react-icons/fa6";

const ServiceData = [
  { id: 1, icon: <FaCarSide className="text-4xl md:text-5xl text-primary" />, title: "Free Shipping", description: "Free shipping on all orders" },
  { id: 2, icon: <FaCheckDouble className="text-4xl md:text-5xl text-primary" />, title: "Safe Money", description: "30 days money back" },
  { id: 3, icon: <FaWallet className="text-4xl md:text-5xl text-primary" />, title: "Secure Payment", description: "All payments are secure" },
  { id: 4, icon: <FaHeadset className="text-4xl md:text-5xl text-primary" />, title: "24/7 Support", description: "We are always here to help" },
];

const Services = () => {
  return (
    <section id="services" className="py-10">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {ServiceData.map((s) => (
            <div key={s.id} className="flex flex-col items-center sm:items-start gap-4 text-center sm:text-left">
              {s.icon}
              <div>
                <h1 className="lg:text-xl font-bold">{s.title}</h1>
                <p className="text-gray-400 text-sm">{s.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
