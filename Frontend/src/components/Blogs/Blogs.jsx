import React from "react";
import Heading from "../Shared/Heading";
import Img1 from "../../assets/blogs/blog-1.jpg";
import Img2 from "../../assets/blogs/blog-2.jpg";
import Img3 from "../../assets/blogs/blog-3.jpg";

const BlogData = [
  { id: 1, title: "How to choose perfect smartwatch", subtitle: "Things to look at before buying your next smartwatch.", published: "Jan 20, 2024 by Dilshad", image: Img1 },
  { id: 2, title: "How to choose perfect gadget", subtitle: "A quick guide to picking gadgets that last.", published: "Jan 20, 2024 by Satya", image: Img2 },
  { id: 3, title: "How to choose perfect VR headset", subtitle: "What matters most when buying a VR headset.", published: "Jan 20, 2024 by Sabir", image: Img3 },
];

const Blogs = () => {
  return (
    <section id="blogs" className="my-12">
      <div className="container">
        <Heading title="Recent News" subtitle="Explore Our Blogs" />
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 gap-y-10">
          {BlogData.map((blog) => (
            <div
              key={blog.id}
              data-aos="fade-up"
              data-aos-delay={blog.id * 100}
              className="bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md"
            >
              <img src={blog.image} alt={blog.title} className="w-full h-[220px] object-cover" />
              <div className="p-4 space-y-2">
                <p className="text-xs text-slate-500">{blog.published}</p>
                <h2 className="line-clamp-1 font-bold">{blog.title}</h2>
                <p className="line-clamp-2 text-sm text-gray-600 dark:text-gray-400">{blog.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogs;
