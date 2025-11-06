import React from "react";
import visionMissionImage from "../assets/Images/OurMission.png";

export default function VisionMissionSection() {
  return (
    <section className="bg-primary-skin1 py-16 px-2 md:px-6">
      <div className="max-w-7xl mx-auto px-3">
        <div className="grid grid-cols-1 md:grid-cols-2 gap items-center">
          <div className="flex">
            <img
              src={visionMissionImage}
              alt="Vision and Mission"
              className="rounded-[24px]"
              style={{ 
                width: "550px",
                height: "600px",
                objectFit: "cover"
              }}
            />
          </div>
          <div className="flex flex-col pt-5 gap-6 justify-center">
            <div className="bg-[#E8DCC8] rounded-[24px] p-8 md:p-10">
              <h3 className="text-3xl md:text-4xl font-ElMessiri text-[#44312E] mb-4">
                Our Vision
              </h3>
              <p className="text-lg md:text-xl text-[#44312E] text-base leading-relaxed">
                To positively impact all human lives by empowering their journey toward mental well-being.
              </p>
            </div>

            <div className="bg-[#CDD5BA] rounded-[24px] p-8 md:p-10">
              <h3 className="text-3xl md:text-4xl font-ElMessiri text-[#44312E] mb-4">
                Our Mission
              </h3>
              <p className="text-[#44312E] text-base text-lg md:text-xl leading-relaxed mb-4">
                To deliver mental health rehabilitation care across India, rooted in our DNA of compassionate care, commitment to excellence, and creating calming environments, where
              </p>
              <ul className="space-y-2 text-[#44312E] text-base md:text-lg">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Our Clients wholeheartedly recommend us to their loved ones</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Our Employees take immense pride in their affiliation with us</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

