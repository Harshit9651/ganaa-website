import React from 'react';

const culturePoints = [
  {
    title: "Empathy And Dignity",
    description: "We are healing minds with heart. Every patient is treated with empathy and dignity. Kindness is not a soft skill here; it is our strongest one.",
  },
  {
    title: "Courage To Own, Grit To Grow",
    description: "We show up fully, own the outcome, and follow through—no passing the buck. We learn fast, turn setbacks into progress, and have the courage to own our mistakes and do what's right. We choose growth over comfort, always.",
  },
  {
    title: "We Move As One",
    description: "We are stronger together. Teamwork isn't a checkbox—it's how we move. Trust is our currency. We share credit and solve together.",
  },
  {
    title: "Innovation to Heal Better",
    description: "We stay curious: We're not bound by 'how it's always been done.' We listen, improve, and reimagine constantly—with one filter: Does this make healing better, longer-lasting, or more human?",
  },
  {
    title: "Legacy Through Smart Systems",
    description: "We operate through systems—rooted in structure, data, and technology—to make care consistent, operations seamless, and outcomes stronger. We believe in building legacy through these systems that work reliably, ethically, and effectively, even when we’re not in the room.",
  },
];

const CARD_WIDTH_CLASSES = "w-full md:w-[calc(50%-0.75rem)] lg:w-[calc(50%-0.75rem)]";

const CultureCard = ({ title, description }) => (

  <div className={`
    p-6 md:p-8 
    bg-primary-green2
    rounded-lg 
    shadow-lg 
    flex flex-col 
    items-center 
    justify-center 
    text-center /* Centers text blocks */
    min-h-[160px]
    transition-all duration-300 hover:shadow-xl
    ${CARD_WIDTH_CLASSES} /* Apply calculated width for consistency */
  `}>
    <h3 className="text-2xl md:text-3xl font-ElMessiri text-[#3b2314] mb-2">{title}</h3>
    <p className="text-white text-base text-lg md:text-xl leading-relaxed text-center">
      {description}
    </p>
  </div>
);

const CultureGrid = () => {
  const headerColor = '#3b2314';
  const row1 = culturePoints.slice(0, 2);
  const row2 = culturePoints.slice(2, 4);
  const singleRow = culturePoints[4];

  return (
    <section className="bg-primary-skin2 font-serif py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-5xl md:text-7xl font-ElMessiri" style={{ color: headerColor }}>
            Our Culture
          </h2>
          <p className="mt-4 text-lg md:text-xl max-w-6xl mx-auto" style={{ color: headerColor }}>
            Culture reflects how DNA comes to life in consistent, observable behaviors. At Ganaa, culture isn't written on a wall — it's lived in every interaction, every decision & every healing journey. We are building not just a company, but a legacy.
          </p>
        </div>

        <div className="flex flex-col space-y-4 md:space-y-6">

          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center">
            {row1.map((point) => (
              <CultureCard
                key={point.title}
                title={point.title}
                description={point.description}
              />
            ))}
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center">
            {row2.map((point) => (
              <CultureCard
                key={point.title}
                title={point.title}
                description={point.description}
              />
            ))}
          </div>

          <div className="flex justify-center">
            {singleRow && (
              <CultureCard
                key={singleRow.title}
                title={singleRow.title}
                description={singleRow.description}
              />
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default CultureGrid;
