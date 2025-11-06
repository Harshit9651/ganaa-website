import React, { useState, useEffect, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ChevronRight } from "lucide-react";
import { getBlogBySlug, getRecentBlogs } from './BlogData';
import { FcCalendar } from "react-icons/fc";

import blog38 from '../BlogContent/Blog38';
import blog37 from '../BlogContent/Blog37';
import blog36 from '../BlogContent/Blog36';
import blog35 from '../BlogContent/Blog35';
import blog34 from '../BlogContent/Blog34';
import blog33 from '../BlogContent/Blog33';
import blog32 from '../BlogContent/Blog32';
import blog31 from '../BlogContent/Blog31';
import blog30 from '../BlogContent/Blog30';
import blog29 from '../BlogContent/Blog29';
import blog28 from '../BlogContent/Blog28';
import blog27 from '../BlogContent/Blog27';

const blogContentMap = {
  'aftercare-addiction-recovery-india': blog38,
  'mental-health-stigma-india': blog37,
  'healing-power-of-routine-mental-health-recovery': blog36,
  'workplace-burnout-mental-health-crisis-india': blog35,
  'cannabis-use-youth-mental-health-india': blog34,
  'neurofeedback-therapy-mental-health-recovery-india': blog33,
  'ocd-vs-ocpd-symptoms-causes-treatment-india': blog32,
  'alcohol-dependence-syndrome-causes-symptoms-treatment-india': blog31,
  'childhood-trauma-substance-abuse-india': blog30,
  'importance-of-recreational-therapy-in-rehabilitation': blog29,
  'ganaa-explains-psychosis-treatment-india': blog28,
  'gambling-addiction-treatment-india': blog27,
};

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [loading, setLoading] = useState(true);
  const [tocOpen, setTocOpen] = useState(false);

  const currentBlog = useMemo(() => {
    return getBlogBySlug(slug);
  }, [slug]);

  const currentBlogContent = useMemo(() => {
    return blogContentMap[slug] || null;
  }, [slug]);

  const recentBlogs = useMemo(() => {
    if (!currentBlog) return [];
    return getRecentBlogs(slug, 5);
  }, [slug, currentBlog]);

  const tableOfContents = useMemo(() => {
    if (!currentBlogContent) return [];
    return currentBlogContent.content
      .filter(item => item.type === 'heading')
      .map(item => item.text);
  }, [currentBlogContent]);

  useEffect(() => {
    setLoading(false);
    window.scrollTo(0, 0);
  }, [slug]);

  const createAnchorId = (text) => {
    return text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  };

  const ContentRenderer = ({ content }) => {
    return content.map((item, index) => {
      switch (item.type) {
        case 'heading':
          return (
            <h2
              key={index}
              id={createAnchorId(item.text)}
              className="text-3xl md:text-4xl font-ElMessiri text-[#44312E] mt-12 mb-6 scroll-mt-24"
            >
              {item.text}
            </h2>
          );

        case 'paragraph':
          return (
            <p key={index} className="text-lg leading-relaxed font-Montserrat text-[#44312E] mb-6">
              {item.text}
            </p>
          );

        case 'list':
          return (
            <ul key={index} className="space-y-4 mb-8 ml-6 list-disc"> 
              {item.items.map((listItem, i) => (
                <li key={i} className="text-lg font-Montserrat text-[#44312E]">
                  {listItem.title && (
                    <strong className="text-[#69704C] font-Montserrat">
                      {listItem.title}:{' '}
                    </strong>
                  )}
                  {listItem.text}
                </li>
              ))}
            </ul>
          );

        case 'quote':
          return (
            <blockquote
              key={index}
              className="border-l-4 border-[#69704C] pl-6 py-4 my-8 italic text-gray-600 bg-[#F9F5ED]"
            >
              <p className="text-xl leading-relaxed">{item.text}</p>
            </blockquote>
          );

        default:
          return null;
      }
    });
  };

  if (loading) {
    return (
      <div className="bg-[#F9F5ED] min-h-screen flex items-center justify-center">
        <p className="text-2xl text-[#44312E]">Loading...</p>
      </div>
    );
  }

  if (!currentBlog || !currentBlogContent) {
    return (
      <div className="bg-[#F9F5ED] min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl text-[#44312E] mb-4">Blog not found</p>
          {/* <Link
            to="/blogs"
            className="text-[#8B5A3C] hover:text-[#69704C] font-semibold"
          >
            ← Back to Blogs
          </Link> */}
        </div>
      </div>
    );
  }

  const RecentBlogCard = ({ blog }) => (
    <Link
      to={`/blog/${blog.slug}`}
      className="bg-white rounded-[32px] overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group"
    >
      <div className="w-full h-48 overflow-hidden">
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-6 flex flex-col">
        <span className="text-xs font-semibold text-[#8B5A3C] bg-[#F9F5ED] px-3 py-1 rounded-full self-start mb-2">
          {blog.category}
        </span>

        <h4 className="text-lg font-semibold text-[#44312E] line-clamp-2 mb-3 group-hover:text-[#69704C] transition-colors">
          {blog.title}
        </h4>

        <p className="text-sm text-gray-600 mb-3">
          {new Date(blog.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "short",
            day: "numeric"
          })}
        </p>

        <button className="text-[#8B5A3C] font-semibold hover:text-[#69704C] transition-colors flex items-center gap-2 mt-auto">
          Read More
          <ChevronRight size={16} />
        </button>
      </div>
    </Link>
  );

  return (
    <>
      <Helmet>
        <title>{currentBlogContent.metaTitle}</title>
        <meta name="description" content={currentBlogContent.metaDescription} />
        <meta name="keywords" content={currentBlogContent.metaKeywords} />
        <meta property="og:title" content={currentBlogContent.metaTitle} />
        <meta property="og:description" content={currentBlogContent.metaDescription} />
        <meta property="og:image" content={currentBlog.image} />
        <meta property="og:url" content={`https://ganaa.in/blog/${currentBlog.slug}`} />
        <meta property="og:type" content="article" />
        <link rel="canonical" href={`https://ganaa.in/blog/${currentBlog.slug}`} />
      </Helmet>

      <section className="py- px- relative overflow-hidden">
        <div className="w-screen bg-primary-skin2 pt-10 pb-10">
        <div className="max-w-7xl container mx-auto px-6">
          {/* Back Link */}
          {/* <Link
            to="/blogs"
            className="inline-flex items-center gap-2 text-[#8B5A3C] hover:text-[#69704C] mb-8 font-semibold"
          >
            ← Back to All Blogs
          </Link> */}

          {/* Title and Image Section */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mb- items-center">
            <div className="lg:col-span-3 flex items-center">
              <div>
                <span className="inline-block text-sm font-semibold text-[#8B5A3C] bg-white px-4 py-2 rounded-full mb-4">
                  {currentBlog.category}
                </span>

                <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                  <FcCalendar /> {new Date(currentBlog.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                  {currentBlogContent.author && (
                    <>
                      <span className="mx-2">•</span>
                      <span>✍️ {currentBlogContent.author}</span>
                    </>
                  )}
                </p>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-ElMessiri text-[#44312E] leading-tight">
                  {currentBlog.title}
                </h1>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="rounded-[24px] overflow-hidden shadow-lg">
                <img
                  src={currentBlog.image}
                  alt={currentBlog.title}
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
          </div>
          </div>
          </div>

          <div className="max-w-7xl pt-10 container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              {tableOfContents.length > 0 && (
                <div className="bg-primary-skin4 rounded-2xl p-6 shadow-md mb-8">
                  <button
                    onClick={() => setTocOpen(!tocOpen)}
                    className="w-full flex items-center justify-between text-left mb-4 lg:cursor-default"
                  >
                    <h3 className="text-xl font-ElMessiri text-[#44312E]">What's Inside</h3>
                    <ChevronRight
                      size={20}
                      className={`lg:hidden transition-transform ${tocOpen ? "rotate-90" : ""}`}
                    />
                  </button>

                  <ul className={`space-y-3 ${tocOpen ? "block" : "hidden"} lg:block`}>
                    {tableOfContents.map((item, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <span className="text-primary-white1 font-semibold mt-">{index + 1}.</span>
                        <a
                          href={`#${createAnchorId(item)}`}
                          className="text-md text-[#44312E] hover:text-[#69704C] transition-colors cursor-pointer"
                          onClick={(e) => {
                            e.preventDefault();
                            const element = document.getElementById(createAnchorId(item));
                            if (element) {
                              element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                            }
                          }}
                        >
                          {item}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="prose prose-lg max-w-none">
                <ContentRenderer content={currentBlogContent.content} />
              </div>

              {/* CTA Section */}
              {/* <div className="bg-[#69704C] rounded-2xl p-8 mt-12 text-white">
                <h3 className="text-2xl font-serif mb-4">Need Support?</h3>
                <p className="mb-6">
                  If you or a loved one is struggling, reach out to Ganaa for professional,
                  compassionate care tailored to your needs.
                </p>
                <a
                  href="tel:+918750075006"
                  className="inline-block bg-white text-[#69704C] px-6 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
                >
                  Call +91 8750075006
                </a>
              </div> */}
            </div>

            <div className="lg:col-span-2">
              <div className="sticky top-8">
                <h3 className="text-2xl font-ElMessiri text-[#44312E] mb-6">
                  Recent Articles
                </h3>
                <div className="space-y-6">
                  {recentBlogs.map((recentBlog) => (
                    <RecentBlogCard key={recentBlog.id} blog={recentBlog} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
