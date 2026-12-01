import React from "react";
import Button from "../Shared/Button";

const Banner = ({ data }) => {
  return (
    <section className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
      <div className="container">
        <div
          style={{ backgroundColor: data.bgColor }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center text-white rounded-3xl px-6 sm:px-12"
        >
          {/* Image */}
          <div data-aos="zoom-in">
            <img
              src={data.image}
              alt={data.title}
              className="max-w-[350px] h-[350px] w-full mx-auto drop-shadow-[-10px_10px_12px_rgba(0,0,0,.3)] object-cover"
            />
          </div>
          {/* Text */}
          <div className="flex flex-col justify-center gap-4 pb-8 sm:pb-0">
            <p data-aos="slide-up" className="text-sm">{data.discount}</p>
            <h1 data-aos="zoom-out" className="uppercase text-4xl lg:text-7xl font-bold">
              {data.title}
            </h1>
            <p data-aos="fade-up" className="text-sm">{data.date}</p>
            <h2 data-aos="fade-up" className="text-3xl font-semibold">{data.title2}</h2>
            <h3 data-aos="fade-up" className="text-xl">{data.title3}</h3>
            <p data-aos="fade-up" className="text-sm tracking-wide leading-5">{data.title4}</p>
            <div data-aos="fade-up" data-aos-offset="0">
              <Button text="Shop Now" bgColor="bg-white" textColor="text-primary" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
