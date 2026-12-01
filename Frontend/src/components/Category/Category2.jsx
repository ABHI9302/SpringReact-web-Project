import React from "react";
import Image1 from "../../assets/category/gaming.png";
import Image2 from "../../assets/category/vr.png";
import Image3 from "../../assets/category/speaker.png";
import Button from "../Shared/Button";

const Items = [
  { id: 1, img: Image1, title: "Gaming", bg: "from-primary/90 to-primary/60", span: "sm:col-span-2" },
  { id: 2, img: Image2, title: "VR Headset", bg: "from-brandYellow/90 to-brandYellow/60", span: "" },
  { id: 3, img: Image3, title: "Speakers", bg: "from-brandBlue/90 to-brandBlue/60", span: "" },
];

const Category2 = () => {
  return (
    <section className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Items.map((item, i) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={i * 150}
              className={`${item.span} ${i === 0 ? "lg:col-span-2" : ""} py-10 px-6 bg-linear-to-br ${item.bg} text-white rounded-3xl relative h-[260px] flex items-center overflow-hidden`}
            >
              <div className="relative z-10">
                <p className="text-gray-100 mb-1">Enjoy</p>
                <p className="text-3xl font-semibold mb-4">{item.title}</p>
                <Button text="Browse" bgColor="bg-white" textColor="text-primary" />
              </div>
              <img
                src={item.img}
                alt={item.title}
                className="w-[200px] absolute bottom-0 right-2 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category2;
