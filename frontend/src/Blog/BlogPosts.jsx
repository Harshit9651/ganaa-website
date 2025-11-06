import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { blogData } from './BlogData';

const BlogPosts = ({ selectedCategory }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const blogsPerPage = 6;

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  const filteredAndSortedBlogs = useMemo(() => {
    const filtered = selectedCategory === 'All' 
      ? blogData 
      : blogData.filter(blog => blog.category === selectedCategory);

    const sorted = [...filtered].sort((a, b) => {
      return new Date(b.date) - new Date(a.date);
    });
    
    return sorted;
  }, [selectedCategory]);

  const totalBlogs = filteredAndSortedBlogs.length;
  const totalPages = Math.ceil(totalBlogs / blogsPerPage);
  const indexOfLastBlog = currentPage * blogsPerPage;
  const indexOfFirstBlog = indexOfLastBlog - blogsPerPage;
  const currentBlogs = filteredAndSortedBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxPagesToShow = 5;
    
    if (totalPages <= maxPagesToShow) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      pages.push(1);
      
      let startPage = Math.max(2, currentPage - 1);
      let endPage = Math.min(totalPages - 1, currentPage + 1);
 
      if (startPage > 2) {
        pages.push('...');
      }

      for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
      }
      
      if (endPage < totalPages - 1) {
        pages.push('...');
      }

      pages.push(totalPages);
    }
    
    return pages;
  };

  const BlogCard = ({ blog }) => (
    <Link
      to={blog.link}
      className="bg-white rounded-[32px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
    >
      <div className="w-full h-64 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-semibold text-[#8B5A3C] bg-[#F9F5ED] px-3 py-1 rounded-full">
            {blog.category}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-ElMessiri text-[#44312E] mb-4 line-clamp-3 group-hover:text-[#69704C] transition-colors">
          {blog.title}
        </h3>

        <p className="text-gray-700 mb-4 line-clamp-2">
          {blog.snippet}
        </p>

        <button className="mt-auto text-[#8B5A3C] font-semibold hover:text-[#69704C] transition-colors flex items-center gap-2">
          Read More
          <ChevronRight size={18} />
        </button>
      </div>
    </Link>
  );

  return (
    <section className="bg-primary-skin1 py-8 px-2">
      <div className="max-w-7xl container mx-auto px-3">
        {/* Category & Count Info */}
        {/* <div className="text-center mb-8">
          <p className="text-lg text-[#44312E]">
            {selectedCategory === 'All' ? 'All Categories' : selectedCategory}
            <span className="ml-2 text-gray-500">
              ({totalBlogs} {totalBlogs === 1 ? 'article' : 'articles'})
            </span>
          </p>
        </div> */}

        {/* Blog Cards */}
        {currentBlogs.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {currentBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} />
              ))}
            </div>

            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => paginate(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="px-4 py-2 rounded-lg text-[#44312E] hover:bg-[#E8DCC8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <ChevronLeft size={20} />
                  <span className="hidden sm:inline">PREVIOUS</span>
                </button>

                {getPageNumbers().map((page, index) => (
                  page === '...' ? (
                    <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-500">
                      ...
                    </span>
                  ) : (
                    <button
                      key={page}
                      onClick={() => paginate(page)}
                      className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                        currentPage === page
                          ? "bg-[#69704C] text-white"
                          : "bg-[#E8DCC8] text-[#44312E] hover:bg-[#DCC8B0]"
                      }`}
                    >
                      {page}
                    </button>
                  )
                ))}

                <button
                  onClick={() => paginate(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 rounded-lg text-[#44312E] hover:bg-[#E8DCC8] transition-colors disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  <span className="hidden sm:inline">NEXT</span>
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-16">
            <p className="text-2xl text-[#44312E] font-serif">
              No blogs found in this category.
            </p>
            <p className="text-[#8B5A3C] mt-2">
              Try selecting a different category or check back later.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogPosts;