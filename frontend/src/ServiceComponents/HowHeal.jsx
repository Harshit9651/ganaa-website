import React from "react";
import health1 from "../assets/Images/health1.jpg";
import health2 from "../assets/Images/health2.jpg";
import health3 from "../assets/Images/health3.jpg";
import health4 from "../assets/Images/health4.jpg";
import health5 from "../assets/Images/health5.jpg";
import health6 from "../assets/Images/health6.jpg";
import health7 from "../assets/Images/health7.jpg";
import health8 from "../assets/Images/health8.jpg";
import wellness1 from "../assets/Images/wellness1.jpg";
import wellness2 from "../assets/Images/wellness2.jpg";
import wellness3 from "../assets/Images/wellness3.jpg";
import wellness4 from "../assets/Images/wellness4.jpg";
import wellness5 from "../assets/Images/wellness5.jpg";
import wellness6 from "../assets/Images/wellness6.jpg";
import wellness7 from "../assets/Images/wellness7.jpg";
import wellness8 from "../assets/Images/wellness8.jpg";
import wellness9 from "../assets/Images/wellness9.jpg";
import wellness10 from "../assets/Images/wellness10.jpg";
import wellness11 from "../assets/Images/wellness11.jpg";
import wellness12 from "../assets/Images/wellness12.jpg";
import wellness13 from "../assets/Images/wellness13.jpg";


export default function HowWeHealSection() {
    const healthServices = [
        {
            id: 1,
            title: "Comprehensive diagnostics",
            description: "Ganaa offers thorough diagnostic assessments to identify underlying issues including detailed mental, physical, psychological, and behavioural evaluations.",
            image: health1,
        },
        {
            id: 2,
            title: "Psychiatric care with medication",
            description: "Ganaa's highly skilled psychiatrists deliver evidence-based care with appropriate medication. Through careful monitoring, they ensure the efficacy and safety of treatment, supporting a stable and lasting recovery.",
            image: health2,
        },
        {
            id: 3,
            title: "Psychologist/Counsellor sessions with patient and family",
            description: "Ganaa offers counseling sessions with psychologists who create a safe, supportive space. These improve communication, encourage emotional expression, and help in self-discovery. By involving loved ones in the therapy process, we build a strong, connected support system that continues well beyond discharge.",
            image: health3,
        },
        {
            id: 4,
            title: "Substance detoxification",
            description: "Ganaa provides medically supervised detoxification, reducing withdrawal symptoms from drugs or alcohol form the body and manage withdrawal symptoms with the help of medications, nutritional support to ensure a comfortable and safe treatment intervention before starting the full rehabilitation program.",
            image: health4,
        },
        {
            id: 5,
            title: "Neurofeedback",
            description: "Neurofeedback is a therapeutic technique that uses real-time feedback to train the brain for better functioning. By enhancing brainwave activity. Through sound or visual cues, one can learn to adjust brain function. Consistent practice has shown benefits for conditions such as: ADHD, anxiety, depression, PTSD, and insomnia.",
            image: health5,
        },
        {
            id: 6,
            title: "General Physician consultation",
            description: "Ganaa offers general physician consultations to address all physical conditions & ensuring that the patient is medically stable. This helps create a holistic treatment plan by addressing medical issues that may influence the rehabilitation process.",
            image: health6,
        },
        {
            id: 7,
            title: "24/7 Nursing care",
            description: "Ganaa provides around-the-clock nursing care to monitor and attend to patients' needs. Our dedicated nursing team ensures that patients receive constant support, medication administration, and emotional care throughout their stay.",
            image: health7,
        },
        {
            id: 8,
            title: "24/7 1:1 Attendant-buddies",
            description: "Ganaa offers around-the-clock one-on-one support for patients with severe conditions. 'Buddies'—who provide emotional and practical support—assist patients with daily activities, offering companionship, and ensuring safety and comfort during treatment.",
            image: health8,
        },
    ];

    const wellnessServices = [
        {
            id: 1,
            title: "Yoga and Meditation",
            description: "At Ganaa, yoga and meditation sessions are designed to promote mental clarity, emotional balance, and physical wellness. These practices help patients reduce stress, improve inner peace, reduce inflammation, boost focus and mindfulness, contributing to overall recovery.",
            image: wellness1,
        },
        {
            id: 2,
            title: "Sound healing",
            description: "Sound healing therapy uses resonant sounds, including singing bowls and tuning forks, to create deep relaxation and restore harmony in the body and mind. It helps alleviate stress, anxiety, and emotional imbalances, fostering a sense of calm and well-being.",
            image: wellness2,
        },
        {
            id: 3,
            title: "Activity clubs managed by resident patients",
            description: "These clubs give patients a sense of ownership and involvement in their recovery process. The activities in these clubs could include organizing peer-led events, supporting new patients, collecting feedback, or contributing to the daily operations of the center. This cultivates belonging and pride - both essential for recovery.",
            image: wellness3,
        },
        {
            id: 4,
            title: "AA/NA 12-Step recovery program",
            description: "The Alcoholics Anonymous (AA) and Narcotics Anonymous (NA) 12-Step Recovery Program is rooted in a spiritual foundation, focusing on a series of twelve steps that promote self-reflection, accountability, and personal growth. Members benefit from a supportive community that fosters shared experiences and mutual encouragement, alongside the confidentiality that allows for open discussions about struggles with addiction.",
            image: wellness4,
        },
        {
            id: 5,
            title: "Nature treks",
            description: "Nature treks provide an opportunity for patients to immerse themselves in the tranquility of natural surroundings. Walking through scenic landscapes not only enhances physical fitness but also supports mental health by reducing stress and promoting mindfulness.",
            image: wellness5,
        },
        {
            id: 6,
            title: "Pet therapy",
            description: "Pet therapy harnesses the healing power of animal companionship to reduce stress, anxiety, and depression. Trained therapy animals provide comfort and emotional support during counseling sessions.",
            image: wellness6,
        },
        {
            id: 7,
            title: "Gardening",
            description: "Gardening therapy encourages patients to engage with nature through planting and nurturing plants. This activity fosters patience, reduces stress, and instills a sense of accomplishment, all while promoting relaxation and connection to the earth.",
            image: wellness7,
        },
        {
            id: 8,
            title: "Ayurvedic massage",
            description: "Ancient Ayurvedic massage techniques restore mind-body balance through therapeutic touch and healing oils, promoting deep relaxation, stress relief, and emotional well-being.",
            image: wellness8,
        },
        {
            id: 9,
            title: "Fun outdoor/indoor games",
            description: "Ganaa offers a variety of engaging games, both indoors and outdoors, to promote physical activity, teamwork, and social interaction. These activities are designed to boost mood, relieve stress, and strengthen bonds among patients.",
            image: wellness9,
        },
        {
            id: 10,
            title: "Movie-nights and celebrations",
            description: "Movie nights at Ganaa provide a relaxing and enjoyable way for patients to unwind. By watching inspiring and entertaining films, patients experience emotional release, gain new perspectives, and enjoy shared moments of connection.",
            image: wellness10,
        },
        {
            id: 11,
            title: "Creative therapies like music, dance, drama, art and storytelling",
            description: "Creative therapies such as music, dance, drama, and art allow patients to express their emotions and thoughts in non-verbal ways. These therapeutic activities enhance self-expression, boost self-esteem, and encourage emotional healing.",
            image: wellness11,
        },
        {
            id: 12,
            title: "Social skills training",
            description: "It equips patients with the tools needed to improve communication, build healthy relationships, and navigate social interactions. This service is crucial for individuals looking to regain confidence in their social and professional lives.",
            image: wellness12,
        },
        {
            id: 13,
            title: "Conscious living coaching",
            description: "This unique coaching by life coaches from different aspects of life like business, sports, fitness, spirituality, cancer-survivors, etc. offers unique perspectives and tools that cater to different aspects of a mental health patient's life.",
            image: wellness13,
        },
    ];

    const SmartServiceGrid = ({ services }) => {
        const columns = 3;
        const remainder = services.length % columns;
        const fullRows = services.length - remainder;

        return (
            <>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.slice(0, fullRows).map((service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>

                {remainder > 0 && (
                    <div className="hidden md:flex justify-center gap-8 mt-8">
                        {services.slice(fullRows).map((service) => (
                            <div
                                key={service.id}
                                className="w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1rem)] max-w-md"
                            >
                                <ServiceCard service={service} />
                            </div>
                        ))}
                    </div>
                )}

                {remainder > 0 && (
                    <div className="md:hidden mt-8 space-y-8">
                        {services.slice(fullRows).map((service) => (
                            <ServiceCard key={service.id} service={service} />
                        ))}
                    </div>
                )}
            </>
        );
    };

    const ServiceCard = ({ service }) => (
        <div className="bg-white rounded-[32px] overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 flex flex-col h-full">
            <div className="w-full h-48 md:h-56 overflow-hidden flex-shrink-0">
                <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="p-6 md:p-8 flex flex-col flex-grow">
                <h4 className="text-2xl md:text-2xl font-ElMessiri text-[#44312E] mb-4">
                    {service.title}
                </h4>
                <p className="text-lg md:text-xl md:text-base text-gray-700 leading-relaxed">
                    {service.description}
                </p>
            </div>
        </div>
    );

    return (
        <section className="bg-[#D9CCB8] py-16 px-2">
            <div className="max-w-7xl container mx-auto px-3">
                <div className="text-center mb-12">
                    <h2 className="text-5xl md:text-7xl font-ElMessiri text-[#44312E] mb-6">
                        How We Heal
                    </h2>
                    <p className="text-base text-lg md:text-xl text-[#44312E] max-w-4xl mx-auto leading-relaxed">
                        At Ganaa, our expert team of psychiatrists, psychologists, and holistic therapists addresses every aspect of patients' healing journey by combining ancient wisdom with modern science. We tailor treatments to patients' unique needs, focusing on long-lasting, sustainable results.
                    </p>
                </div>

                <div className="mb-16">
                    <div className="flex items-center justify-center mb-10 gap-4">
                        <div className="flex-1 h-px bg-white hidden md:block"></div>
                        <h3 className="text-3xl md:text-4xl font-ElMessiri text-[#6B4E3D] text-center whitespace-nowrap">
                            Health Services
                        </h3>
                        <div className="flex-1 h-px bg-white hidden md:block"></div>
                    </div>
                    <SmartServiceGrid services={healthServices} />
                </div>

                <div className="mb-16">
                    <div className="flex items-center justify-center mb-10 gap-4">
                        <div className="flex-1 h-px bg-white hidden md:block"></div>
                        <h3 className="text-3xl md:text-4xl font-ElMessiri text-[#6B4E3D] text-center whitespace-nowrap">
                            Wellness Services
                        </h3>
                        <div className="flex-1 h-px bg-white hidden md:block"></div>
                    </div>
                    <SmartServiceGrid services={wellnessServices} />
                </div>
            </div>
        </section>
    );
}
