import React, { useEffect, useState } from "react";
import { FaQuoteRight } from "react-icons/fa";

const testimonials = [
  {
    id: 1,
    content:
      "I was introduced to this place through a friend. Very safe and unarming. The staff is courteous and takes care of even little details. It breaks the mould of a rehab center and caters to the overall mental health…",
  },
  {
    id: 2,
    content:
      "Ganaa’s entire team is blessed with knowledge and experience that can handle worst of the cases like a cake walk. It wouldn’t be wrong to say that it’s a place where divinity dwells and people with no hope can get a new life. Keep up the fantabulous work and keep instilling faith.",
  },
  {
    id: 3,
    content:
      "I know a mere thank you will not be enough for what this team did for us. You are the best at what you do. Keep healing people.",
  },
  {
    id: 4,
    content:
      "Excellent place to regain your mental strength. They have exceptional and very perseverant doctors and therapists. Food, hospitality, atmosphere are the best. I sincerely recommend this center to everyone.",
  },
  {
    id: 5,
    content:
      "One of the best rehab centers I’ve seen. Excellent facility for anyone with post-discharge care concerns. Very warm and affectionate staff. Most enthralling part is the location, with lots of greens, birds and peacocks chirping. A must visit!",
  },
];

function getVisibleIndices(currentIdx, visibleCount, total) {
  let indices = [];
  for (let i = 0; i < visibleCount; i++) {
    indices.push((currentIdx + i) % total);
  }
  return indices;
}

export default function TestimonialsCarousel() {
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const visibleCount = windowWidth >= 768 ? 2 : 1;
  const totalSlides = testimonials.length;
  const pageCount = Math.min(3, totalSlides); 
  let dotIndices = [];
  if (totalSlides <= 3) {
    dotIndices = Array.from({ length: totalSlides }, (_, i) => i);
  } else {
    dotIndices = [0, 1, 2]; 
  }
  let currentDot = 0;
  if (totalSlides > 3) {
    currentDot = index % totalSlides;
    if (currentDot >= 3) currentDot = 2;
  } else {
    currentDot = index % totalSlides;
  }
  const visibleIndices = getVisibleIndices(index, visibleCount, totalSlides);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % totalSlides);
    }, 3500);
    return () => clearInterval(timer);
  }, [totalSlides]);

  const handleDotClick = (dotIdx) => {
    if (totalSlides > 3) {
      setIndex(dotIdx);
    } else {
      setIndex(dotIdx);
    }
  };

  return (
    <section className="bg-primary-white1 py-20 px-4 w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <span className="text-[#7D8664] text-lg font-ElMessiri tracking-wide uppercase mb-3">
          Personal Growth Stories
        </span>
        <h2 className="text-4xl md:text-6xl font-ElMessiri text-[#44312E] font-normal mb-14 text-center">
          Hear From Those Who Have Recovered
        </h2>
        {/* Carousel Row */}
        <div className="flex w-full justify-center items-stretch mb-10 gap-8 transition-all duration-700 ease-in-out">
          {visibleIndices.map((idx) => (
            <div
              key={testimonials[idx].id}
              className="relative bg-[#6C735B] p-10 md:p-12 flex flex-col justify-between min-h-[260px] w-full rounded-[36px]"
              style={{ borderBottomRightRadius: '96px', flex: "1 0 0%" }}
            >
              <p className="text-white text-lg md:text-xl font-normal mb-12">
                {testimonials[idx].content}
              </p>
              <FaQuoteRight className="absolute right-10 bottom-8 text-[#ABB58B] opacity-90" size={48} />
            </div>
          ))}
        </div>
        {/* Dots */}
        <div className="flex space-x-4 mt-2">
          {dotIndices.map((dotIdx) => (
            <span
              key={dotIdx}
              onClick={() => handleDotClick(dotIdx)}
              className={`cursor-pointer h-2 w-3 rounded-full transition-colors duration-200 ${
                (index % pageCount) === dotIdx ? "bg-[#6C735B]" : "bg-[#D1D3CC]"
              }`}
              aria-label={`Show testimonial ${dotIdx + 1}`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  handleDotClick(dotIdx);
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}