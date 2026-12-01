import React from "react";
import { FaStar } from "react-icons/fa";

// Backend sends only the file name (e.g. "p-1.jpg"); resolve it to the bundled asset
const images = import.meta.glob("../../assets/product/*.{jpg,png}", {
  eager: true,
  import: "default",
});

const getImage = (name) => images[`../../assets/product/${name}`];

const ProductCard = ({ product, onOrder }) => {
  return (
    <div data-aos="fade-up" className="group space-y-3">
      <div className="relative overflow-hidden rounded-2xl">
        <img
          src={getImage(product.img)}
          alt={product.title}
          className="h-[180px] w-[260px] object-cover rounded-2xl"
        />
        <div className="hidden group-hover:flex absolute inset-0 bg-black/40 items-center justify-center duration-200">
          <button
            onClick={() => onOrder(product)}
            className="bg-primary text-white px-4 py-1.5 rounded-full cursor-pointer"
          >
            Order Now
          </button>
        </div>
      </div>
      <div>
        <h3 className="font-semibold">{product.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">{product.color}</p>
        <div className="flex items-center justify-between w-[260px]">
          <span className="font-bold">${product.price}</span>
          <span className="flex items-center gap-1 text-sm">
            <FaStar className="text-yellow-400" /> {product.rating}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
