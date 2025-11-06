import React, { useState } from 'react';
import BlogHero from './BlogHero';
import BlogPosts from './BlogPosts';

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div>
      <BlogHero 
        activeCategory={selectedCategory}
        onCategoryChange={handleCategoryChange} 
      />
      <BlogPosts selectedCategory={selectedCategory} />
    </div>
  );
};

export default BlogPage;
