import React from "react";
import Slider from "react-slick";
import Image1 from "../../assets/hero/headphone.png";
import Image2 from "../../assets/hero/watch.png";
import Button from "../Shared/Button";

const HeroData = [
  {
    id: 1,
    img: Image1,
    subtitle: "Beats Solo",
    title: "Wireless",
    title2: "Headphone",
  },
  {
    id: 2,
    img: Image2,
    subtitle: "Smart Watch",
    title: "Stylish",
    title2: "Smart Watch",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <section id="home" className="hero-bg-color overflow-x-hidden">
      <div className="container pb-8 sm:pb-0">
        <Slider {...settings}>
          {HeroData.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {/* Text */}
                <div className="flex flex-col justify-center gap-4 pt-6 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-10">
                  <h1 className="text-2xl sm:text-6xl lg:text-2xl font-bold">
                    {data.subtitle}
                  </h1>
                  <h1 className="text-5xl uppercase text-white dark:text-white/5 sm:text-[56px] md:text-[80px] lg:text-[100px] xl:text-[130px] font-bold leading-tight">
                    {data.title}
                  </h1>
                  <h1 className="text-4xl uppercase text-white dark:text-white/5 sm:text-[44px] md:text-[60px] lg:text-[76px] xl:text-[100px] font-bold leading-tight">
                    {data.title2}
                  </h1>
                  <div>
                    <Button
                      text="Shop By Category"
                      bgColor="bg-primary"
                      textColor="text-white"
                      handler={handleOrderPopup}
                    />
                  </div>
                </div>
                {/* Image */}
                <div className="order-1 sm:order-2">
                  <div className="relative z-10">
                    <img
                      src={data.img}
                      alt={data.title}
                      className="w-[220px] h-[220px] sm:h-[350px] sm:w-[350px] md:h-[450px] md:w-[450px] sm:scale-105 lg:scale-110 object-contain mx-auto drop-shadow-[-8px_4px_6px_rgba(0,0,0,.4)] relative z-40"
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
