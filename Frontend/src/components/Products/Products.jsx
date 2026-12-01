import React from "react";
import Heading from "../Shared/Heading";
import ProductCard from "./ProductCard";
import { getProducts } from "../../api/api";

// Used only if the backend is not running, so the page never looks broken
const fallbackProducts = [
  { id: 1, img: "p-1.jpg", title: "Boat Headphone", price: 120, rating: 5.0, color: "white" },
  { id: 2, img: "p-2.jpg", title: "Rocky Mountain", price: 420, rating: 4.5, color: "Red" },
  { id: 3, img: "p-3.jpg", title: "Goggles", price: 320, rating: 4.7, color: "brown" },
  { id: 4, img: "p-4.jpg", title: "Printed", price: 220, rating: 4.4, color: "Yellow" },
  { id: 5, img: "p-5.jpg", title: "Smart Watch", price: 220, rating: 4.5, color: "Pink" },
];

const Products = ({ handleOrderPopup }) => {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [offline, setOffline] = React.useState(false);

  React.useEffect(() => {
    getProducts()
      .then((res) => setProducts(Array.isArray(res) ? res : res.products))
      .catch(() => {
        setProducts(fallbackProducts);
        setOffline(true);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="products" className="py-10">
      <div className="container">
        <Heading title="Our Products" subtitle="Explore Our Products" />

        {offline && (
          <p className="text-center text-sm text-amber-600 mb-6">
            Backend not reachable - showing sample products.
          </p>
        )}

        {loading ? (
          <p className="text-center text-gray-500">Loading products...</p>
        ) : (
          <div className="grid grid-cols-1 place-items-center sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-10">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} onOrder={handleOrderPopup} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
