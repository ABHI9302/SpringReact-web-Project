import React from "react";
import Brand1 from "../../assets/brand/br-1.png";
import Brand2 from "../../assets/brand/br-2.png";
import Brand3 from "../../assets/brand/br-3.png";
import Brand4 from "../../assets/brand/br-4.png";
import Brand5 from "../../assets/brand/br-5.png";

const brands = [Brand1, Brand2, Brand3, Brand4, Brand5];

const Partners = () => {
  return (
    <section className="py-12">
      <div className="container">
        <div data-aos="fade-up" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 items-center justify-items-center">
          {brands.map((b, i) => (
            <img
              key={i}
              src={b}
              alt={`Partner ${i + 1}`}
              className="w-[100px] opacity-70 hover:opacity-100 duration-200 dark:invert"
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partners;
