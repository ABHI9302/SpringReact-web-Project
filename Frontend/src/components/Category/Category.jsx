import React from "react";
import Image1 from "../../assets/category/earphone.png";
import Image2 from "../../assets/category/watch.png";
import Image3 from "../../assets/category/macbook.png";
import Button from "../Shared/Button";

const Items = [
  { id: 1, img: Image1, title: "Earphone", description: "Wireless sound, all day battery", bg: "from-gray-400/50 to-gray-100" },
  { id: 2, img: Image2, title: "Watch", description: "Stay connected, stay on time", bg: "from-brandGreen/50 to-brandGreen/10" },
  { id: 3, img: Image3, title: "Laptop", description: "Power for work and play", bg: "from-brandBlue/50 to-brandBlue/10" },
];

const Category = () => {
  return (
    <section className="py-8">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {Items.map((item) => (
            <div
              key={item.id}
              className={`py-10 pl-5 bg-linear-to-br ${item.bg} text-black dark:text-white rounded-3xl relative h-[320px] flex items-end`}
            >
              <div>
                <div className="mb-4">
                  <p className="mb-[2px] text-gray-500 dark:text-gray-300">Enjoy</p>
                  <p className="text-2xl font-semibold mb-[2px]">With</p>
                  <p className="text-4xl xl:text-5xl font-extrabold opacity-20 mb-2">
                    {item.title}
                  </p>
                  <p className="text-sm max-w-[150px] mb-3">{item.description}</p>
                </div>
                <Button text="Browse" bgColor="bg-primary" textColor="text-white" />
              </div>
              <img
                src={item.img}
                alt={item.title}
                className="w-[200px] absolute bottom-0 right-0 object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Category;
