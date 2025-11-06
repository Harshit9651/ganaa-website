import { useState, useEffect, useRef } from "react";
import { MdArrowBack, MdArrowForward } from "react-icons/md";

const items = [
  {
    type: "youtube",
    orientation: "portrait", // YouTube short
    embed: (
      <iframe
        src="https://www.youtube.com/embed/lxxU6-SU1Ow?si=3KllJDNhvDWM0ZK4"
        title="YouTube Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-xl"
      ></iframe>
    )
  },
  {
    type: "youtube",
    orientation: "portrait",
    embed: (
      <iframe
        src="https://youtube.com/embed/qKxslD4uAiw"
        title="YouTube Short"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-xl"
      ></iframe>
    )
  },
  {
    type: "youtube",
    orientation: "landscape",
    embed: (
      <iframe
        src="https://www.youtube.com/embed/p0YFgy3MkHg?si=3UMucZ9jAjtecKP7"
        title="YouTube Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-xl"
      ></iframe>
    )
  },
  {
    type: "youtube",
    orientation: "landscape",
    embed: (
      <iframe
        src="https://youtube.com/embed/iG1gx2i4wZ8"
        title="YouTube Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-xl"
      ></iframe>
    )
  },
  {
    type: "youtube",
    orientation: "landscape",
    embed: (
      <iframe
        src="https://www.youtube.com/embed/AFJMVv-m6TU?si=bq_5de90419w1RJw"
        title="YouTube Video"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="w-full h-full rounded-xl"
      ></iframe>
    )
  }
];

function getVisibleCount() {
  if (typeof window !== "undefined") {
    if (window.innerWidth < 768) return 1;
    if (window.innerWidth < 1100) return 2;
    return 3;                                  
  }
  return 3;
}

export default function VideosReelsSection() {
  const [active, setActive] = useState(0);
  const [columns, setColumns] = useState(getVisibleCount());
  const timeoutRef = useRef();

  useEffect(() => {
    function onResize() {
      setColumns(getVisibleCount());
    }
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Autoplay
  // useEffect(() => {
  //   timeoutRef.current = setTimeout(() => {
  //     setActive((prev) => (prev + 1) % items.length);
  //   }, 2800);
  //   return () => clearTimeout(timeoutRef.current);
  // }, [active, items.length]);

  // Get visible items and indexes to display
  const visible = [];
  for (let i = 0; i < columns; i++) {
    visible.push(items[(active + i) % items.length]);
  }

  return (
    <div className="relative w-full bg-primary-white1 pt-10  pb-10 flex flex-col items-center overflow-hidden">
      <div className="w-full flex items-center justify-center pb-4" style={{ minHeight: '320px' }}>
        <div className="relative flex items-center justify-center gap-3 w-full max-w-xl sm:max-w-xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl mx-auto">
          <div className="flex items-center gap-8 w-full justify-center">
            {visible.map((item, idx) => (
              <div
                // key={active + '-' + idx}
                // onMouseEnter={() => clearTimeout(timeoutRef.current)}
                // onMouseLeave={() => {
                //   timeoutRef.current = setTimeout(() => {
                //     setActive((prev) => (prev + 1) % items.length);
                //   }, 2800);
                // }}
                className={`rounded-xl bg-black flex items-center justify-center
                transition-all duration-400 ease-in-out cursor-pointer
                ${item.orientation === 'portrait'
                    ? "w-[250px] h-[360px] md:w-[240px] md:h-[420px] lg:w-[280px] lg:h-[480px]"
                    : "w-[280px] h-[360px] md:w-[420px] md:h-[420px] lg:w-[720px] lg:h-[480px]"
                  }
               `}
                style={{
                  boxShadow: "0 8px 40px rgba(80,38,2,0.18)",
                  opacity: 1
                }}
                onClick={() => clearTimeout(timeoutRef.current)}
              >
                {item.embed}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 flex gap-3 justify-center">
        {items.map((_, idx) => (
          <button
            key={idx}
            className={`w-2 h-2 rounded-full ${active === idx ? "bg-primary-green1" : "bg-gray-300"} transition`}
            onClick={() => setActive(idx)}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}