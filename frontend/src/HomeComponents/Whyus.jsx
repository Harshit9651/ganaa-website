import React from "react";

export default function WhyUsSection() {
  const youtubeVideoId = "IgpFwvc0BNQ";
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${youtubeVideoId}`;

  return (
    <section className="bg-primary-skin2 py-16 px-4 flex flex-col items-center">
      <div className="max-w-7xl w-full">
        <h2 className="text-5xl md:text-6xl font-ElMessiri text-[#44312E] text-center mb-10">
          Why Us
        </h2>
        <div className="relative w-full rounded-[24px] overflow-hidden shadow-2xl bg-black">
          <div className="relative w-full" style={{ paddingBottom: "56.25%" }}>
            <iframe
              className="absolute top-0 left-0 w-full h-full"
              src={youtubeEmbedUrl}
              title="Why Us - Healing in Nature"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
