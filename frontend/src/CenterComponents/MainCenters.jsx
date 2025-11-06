import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { MapPin, Star } from "lucide-react";
import axios from "axios";
import nature1 from '../assets/Images/nature1.jpg';
import nature2 from '../assets/Images/nature2.jpg';
import nature3 from '../assets/Images/nature3.jpg';
import nature4 from '../assets/Images/nature4.jpg';
import doh1 from '../assets/Images/doh1.jpg';
import doh2 from '../assets/Images/doh2.jpg';
import doh3 from '../assets/Images/doh3.jpg';
import doh4 from '../assets/Images/doh4.jpg';
import goa1 from '../assets/Images/goa1.jpg';
import goa2 from '../assets/Images/goa2.jpg';
import goa3 from '../assets/Images/goa3.jpg';
import goa4 from '../assets/Images/goa4.jpg';
import xanadu1 from '../assets/Images/xanadu1.jpg';
import xanadu2 from '../assets/Images/xanadu2.jpg';
import xanadu3 from '../assets/Images/xanadu3.jpg';
import xanadu4 from '../assets/Images/xanadu4.jpg';

export default function VisitOurCentersSection() {
  const location = useLocation();
  const centerRefs = useRef({});

  const centers = [
    {
      id: "nature",
      name: "Nature",
      location: "Chhatarpur, Delhi",
      label: "(Voluntary Only)",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Ganaa+-+Nature,+Sheesham+Lane,+Dera+Village,+Dera+Mandi,+New+Delhi,+Delhi/",
      videoUrl: "https://www.youtube.com/embed/M7aM0vH8ZK4?si=lIqTe02ENdSscMbX",
      photos: [nature1, nature2, nature3, nature4],
      googlePlaceId: "ChIJZ-jrS4UhDTkRfpfwLYTPbsQ",
    },
    {
      id: "xanadu",
      name: "Xanadu",
      location: "Gurugram, Haryana",
      label: "(Exclusive Women Section)",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Ganaa+-+Xanadu+-+De-Addiction+%26+Mental+Health+Rehab+Center,+1299P,+Huda+Colony,+Sector+46,+Gurugram,+Haryana+122003/",
      videoUrl: "https://www.youtube.com/embed/F1sC4OmZTz8?si=IygXSjlcqVcAzDyj",
      photos: [xanadu1, xanadu2, xanadu3, xanadu4],
      googlePlaceId: "ChIJ0cmecLAZDTkRNU2DbN2sSHQ",
    },
    {
      id: "doorofhope",
      name: "Door of Hope",
      location: "Chhatarpur, Delhi",
      label: "",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Ganaa+-+Door+of+Hope+-+De-Addiction+%26+Mental+Health+Rehab+Center,+Main+Chhatarpur+Road,+near+Radha+Soami+Satsang+Beas,+Regency+Farms,+Chhatarpur,+New+Delhi,+Delhi/",
      videoUrl: "https://www.youtube.com/embed/ncYug2qgrKE?si=GlsZV6EKHE9PrP3v",
      photos: [doh1, doh2, doh3, doh4],
      googlePlaceId: "ChIJu7Nde48hDTkRzdm7H7i9Gf8",
    },
    {
      id: "ganaagoa",
      name: "Ganaa Goa",
      location: "Velim, Goa",
      label: "(Exclusive Women Section)",
      mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Ganaa+Goa/",
      videoUrl: "https://www.youtube.com/embed/AbGGvjGBduc?si=D609xs8R3qX60HGS",
      photos: [goa1, goa2, goa3, goa4],
      googlePlaceId: "ChIJJzl6SZdNvjsRP8_FL5j1Pnk",
    },
  ];

  // Scroll to section when hash changes
  useEffect(() => {
    if (location.hash) {
      // Small delay to ensure DOM is ready
      const timer = setTimeout(() => {
        const hash = location.hash.replace('#', '');
        const element = centerRefs.current[hash];
        
        if (element) {
          const yOffset = -120; // Adjust this based on your header height
          const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
          
          window.scrollTo({
            top: y,
            behavior: 'smooth'
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    } else {
      // If no hash, scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location]);

  const AutoScrollCarousel = ({ photos }) => {
    const [isHovered, setIsHovered] = useState(false);
    const scrollContainerRef = useRef(null);
    const animationRef = useRef(null);
    const scrollPositionRef = useRef(0);

    const duplicatedPhotos = [...photos, ...photos, ...photos];

    useEffect(() => {
      const container = scrollContainerRef.current;
      if (!container) return;

      const scrollSpeed = 1;
      const singleSetWidth = container.scrollWidth / 3;

      const animate = () => {
        if (!isHovered && container) {
          scrollPositionRef.current += scrollSpeed;

          if (scrollPositionRef.current >= singleSetWidth) {
            scrollPositionRef.current = 0;
            container.scrollLeft = 0;
          }

          container.scrollLeft = scrollPositionRef.current;
        }
        animationRef.current = requestAnimationFrame(animate);
      };

      container.scrollLeft = 0;
      scrollPositionRef.current = 0;
      
      animationRef.current = requestAnimationFrame(animate);

      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
      };
    }, [isHovered, photos.length]);

    return (
      <div
        className="relative"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div
          ref={scrollContainerRef}
          className="flex overflow-x-hidden gap-4"
          style={{ scrollBehavior: 'auto' }}
        >
          {duplicatedPhotos.map((photo, index) => (
            <div
              key={`photo-${index}`}
              className="flex-shrink-0 w-full md:w-1/4 rounded-[24px] overflow-hidden shadow-md aspect-square"
            >
              <img
                src={photo}
                alt={`Facility ${(index % photos.length) + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    );
  };


  const GoogleReviews = ({ placeId, locationName }) => {
    const [reviewsData, setReviewsData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    useEffect(() => {
      const fetchReviews = async () => {
        try {
          setLoading(true);
          const response = await axios.get(
            `${API_BASE}/api/reviews/${placeId}`
          );
          setReviewsData(response.data);
        } catch (err) {
          console.error('Error fetching reviews:', err);
          setError('Failed to load reviews');
        } finally {
          setLoading(false);
        }
      };

      fetchReviews();
    }, [placeId, API_BASE]);

    const getTimeAgo = (timestamp) => {
      const seconds = Math.floor((new Date() - new Date(timestamp * 1000)) / 1000);
      const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60,
      };

      for (const [unit, secondsInUnit] of Object.entries(intervals)) {
        const interval = Math.floor(seconds / secondsInUnit);
        if (interval >= 1) {
          return `${interval} ${unit}${interval > 1 ? 's' : ''} ago`;
        }
      }
      return 'just now';
    };

    if (loading) {
      return (
        <div className="bg-white rounded-[24px] p-6 shadow-md text-center">
          <p className="text-gray-600">Loading reviews...</p>
        </div>
      );
    }

    if (error || !reviewsData) {
      return (
        <div className="bg-white rounded-[24px] p-6 shadow-md text-center">
          <p className="text-red-600">{error || 'No reviews available'}</p>
        </div>
      );
    }

    return (
      <div className="bg-[#F5F1E8] rounded-[24px] p-6 shadow-md">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h4 className="text-2xl font-ElMessiri text-[#44312E] mb-1">
              {locationName}
            </h4>
            <div className="flex items-center gap-2">
              <span className="text-3xl font-bold text-[#44312E]">
                {reviewsData.rating.toFixed(1)}
              </span>
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className={
                      i < Math.floor(reviewsData.rating)
                        ? "fill-yellow-400 text-yellow-400"
                        : "fill-gray-300 text-gray-300"
                    }
                  />
                ))}
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Based on {reviewsData.totalReviews} reviews
            </p>
          </div>

          <div className="text-right">
            <p className="text-xs text-gray-500 mb-1">powered by</p>
            <svg
              className="h-6"
              viewBox="0 0 272 92"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill="#EA4335"
                d="M115.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18C71.25 34.32 81.24 25 93.5 25s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44S80.99 39.2 80.99 47.18c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
              />
              <path
                fill="#FBBC05"
                d="M163.75 47.18c0 12.77-9.99 22.18-22.25 22.18s-22.25-9.41-22.25-22.18c0-12.85 9.99-22.18 22.25-22.18s22.25 9.32 22.25 22.18zm-9.74 0c0-7.98-5.79-13.44-12.51-13.44s-12.51 5.46-12.51 13.44c0 7.9 5.79 13.44 12.51 13.44s12.51-5.55 12.51-13.44z"
              />
              <path
                fill="#4285F4"
                d="M209.75 26.34v39.82c0 16.38-9.66 23.07-21.08 23.07-10.75 0-17.22-7.19-19.66-13.07l8.48-3.53c1.51 3.61 5.21 7.87 11.17 7.87 7.31 0 11.84-4.51 11.84-13v-3.19h-.34c-2.18 2.69-6.38 5.04-11.68 5.04-11.09 0-21.25-9.66-21.25-22.09 0-12.52 10.16-22.26 21.25-22.26 5.29 0 9.49 2.35 11.68 4.96h.34v-3.61h9.25zm-8.56 20.92c0-7.81-5.21-13.52-11.84-13.52-6.72 0-12.35 5.71-12.35 13.52 0 7.73 5.63 13.36 12.35 13.36 6.63 0 11.84-5.63 11.84-13.36z"
              />
              <path fill="#34A853" d="M225 3v65h-9.5V3h9.5z" />
              <path
                fill="#EA4335"
                d="M262.02 54.48l7.56 5.04c-2.44 3.61-8.32 9.83-18.48 9.83-12.6 0-22.01-9.74-22.01-22.18 0-13.19 9.49-22.18 20.92-22.18 11.51 0 17.14 9.16 18.98 14.11l1.01 2.52-29.65 12.28c2.27 4.45 5.8 6.72 10.75 6.72 4.96 0 8.4-2.44 10.92-6.14zm-23.27-7.98l19.82-8.23c-1.09-2.77-4.37-4.7-8.23-4.7-4.95 0-11.84 4.37-11.59 12.93z"
              />
              <path
                fill="#4285F4"
                d="M35.29 41.41V32H67c.31 1.64.47 3.58.47 5.68 0 7.06-1.93 15.79-8.15 22.01-6.05 6.3-13.78 9.66-24.02 9.66C16.32 69.35.36 53.89.36 34.91.36 15.93 16.32.47 35.3.47c10.5 0 17.98 4.12 23.6 9.49l-6.64 6.64c-4.03-3.78-9.49-6.72-16.97-6.72-13.86 0-24.7 11.17-24.7 25.03 0 13.86 10.84 25.03 24.7 25.03 8.99 0 14.11-3.61 17.39-6.89 2.66-2.66 4.41-6.46 5.1-11.65l-22.49.01z"
              />
            </svg>
          </div>
        </div>

        <div className="overflow-x-auto">
          <div className="flex gap-4 pb-4">
            {reviewsData.reviews.map((review, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-80 bg-white rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-center gap-3 mb-3">
                  <img
                    src={review.profile_photo_url || '/default-avatar.png'}
                    alt={review.author_name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <p className="font-semibold text-[#44312E]">
                      {review.author_name}
                    </p>
                    <p className="text-xs text-gray-500">
                      {getTimeAgo(review.time)}
                    </p>
                  </div>
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                </div>

                <div className="flex mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className={
                        i < review.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-300 text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p className="text-sm text-gray-700 line-clamp-4">
                  {review.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-4">
          <a
            href={`https://search.google.com/local/reviews?placeid=${placeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#4285F4] hover:underline font-semibold"
          >
            review us on
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z" />
            </svg>
          </a>
        </div>
      </div>
    );
  };

  const CenterCard = ({ center }) => (
    <div 
      id={center.id}
      ref={(el) => (centerRefs.current[center.id] = el)}
      className="mb-20 scroll-mt-32"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <h3 className="text-4xl md:text-5xl font-ElMessiri text-[#44312E] mb-4 md:mb-0">
          {center.name}
        </h3>

        <a
          href={center.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-[#44312E] hover:opacity-80 transition-opacity group"
        >
          <MapPin size={30} className="text-[#626C71]" fill="transparent" strokeWidth={2} />
          <div className="text-left">
            <p className="text-lg font-semibold group-hover:text-[#69704C] transition-colors">
              {center.location}
            </p>
            {center.label && <p className="text-sm text-gray-600">{center.label}</p>}
          </div>
        </a>
      </div>

      <div className="mb-6">
        <div className="relative w-full rounded-[24px] overflow-hidden shadow-lg" style={{ paddingBottom: "56.25%" }}>
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src={center.videoUrl}
            title={`${center.name} Center Video`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      <div className="mb-6">
        <AutoScrollCarousel photos={center.photos} />
      </div>

      <GoogleReviews placeId={center.googlePlaceId} locationName={center.name} />
    </div>
  );

  return (
    <section className="bg-[#F9F5ED] py-16 px-2">
      <div className="max-w-7xl container mx-auto px-3">
        <div className="text-center mb-12">
          <h2 className="text-5xl md:text-7xl font-ElMessiri text-[#44312E] mb-6">
            Visit Our Centers
          </h2>
          <p className="text-base text-lg md:text-xl text-[#44312E] max-w-4xl mx-auto leading-relaxed">
            Feel Right at Home with Ganaa. Experience a warm and welcoming stay,
            complete with homestyle gourmet dining, gym, daily housekeeping,
            laundry services, and 24/7 security for your peace of mind.
          </p>
        </div>

        {centers.map((center) => (
          <CenterCard key={center.id} center={center} />
        ))}
      </div>
    </section>
  );
}