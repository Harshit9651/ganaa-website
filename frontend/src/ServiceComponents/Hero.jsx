import React from "react";

export default function ServicesVideoSection() {

  return (
    <section className="bg-primary-skin1 py-8 px-2">
      <div className=" container mx-auto px-3">
        <div className="relative w-full rounded-[24px] rounded-tr-[100px] md:rounded-tr-[200px] overflow-hidden shadow-2xl">
          <div className="relative w-full" style={{ minHeight: "400px", height: "50vh" }}>
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute top-0 left-0 w-full h-full object-cover z-0"
            >
              <source src="https://ganaa.in/wp-content/uploads/2024/10/services_banner.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 pointer-events-none z-10">
              <div className="absolute top-0 left-0 right-0 h-16 pointer-events-auto" />
              <div className="absolute bottom-0 right-0 w-24 h-16 pointer-events-auto" />
            </div>
          </div>

          <div className="absolute top-6 left-6 md:top-10 md:left-10 z-20">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-ElMessiri text-white drop-shadow-2xl">
              Services
            </h2>
          </div>
        </div>
      </div>
    </section>
  );
}
