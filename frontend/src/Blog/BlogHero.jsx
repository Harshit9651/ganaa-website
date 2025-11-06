import React from "react";
import blogHero from "../assets/Images/blogHero.jpg";
import { categories } from './BlogData';

const BlogHero = ({ activeCategory, onCategoryChange }) => {
  const handleCategoryClick = (category) => {
    if (onCategoryChange) {
      onCategoryChange(category);
    }
  };

  return (
    <section className="bg-primary-skin1 py-16 px-2 pt-5">
      <div className="container mx-auto px-3">
        <div
          className="relative w-full rounded-[24px] rounded-tr-[100px] md:rounded-tr-[200px] overflow-hidden shadow-xl"
          style={{
            backgroundImage: `url(${blogHero})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            backgroundAttachment: "fixed",
            minHeight: "400px",
            height: "50vh",
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-20" />

          <div className="relative z-10 flex flex-col justify-between h-full px-8 md:px-16 py-12 md:py-16">
            <h1 className="text-5xl md:text-7xl font-ElMessiri text-white">
              Blogs
            </h1>

            <div className="flex flex-wrap gap-3 mt-auto">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                    activeCategory === category
                      ? "bg-white text-[#44312E] shadow-lg scale-105"
                      : "bg-white/30 text-white backdrop-blur-sm hover:bg-white/50 hover:scale-105"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogHero;