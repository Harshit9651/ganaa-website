import React, { useState } from "react";
import { ChartNoAxesColumn, X } from "lucide-react";
import drrohit from "../assets/Images/drrohit.jpg";
import drvijay from "../assets/Images/drvijay.jpg";
import drdanish from "../assets/Images/drdanish.jpg";
import drsaurav from "../assets/Images/drsaurav.jpg";
import drmahendra from "../assets/Images/drmahendra.jpg";
import drsachin from "../assets/Images/drsachin.jpg";
import draminta from "../assets/Images/draminta.jpg";
import drrachit from "../assets/Images/drrachit.jpg";
import drsheeraz from "../assets/Images/drsheerazul.jpg";
import vineet from "../assets/Images/vineet.jpg";
import ujjawal from "../assets/Images/ujjawal.jpg";
import naveen from "../assets/Images/naveen.jpg";
import anita from "../assets/Images/anita.jpg";
import archna from "../assets/Images/archna.jpg";
import navin from "../assets/Images/navin.jpg";
import raj from "../assets/Images/rajmathur.jpg";
import rita from "../assets/Images/rita.jpg";
import harshita from "../assets/Images/harshita.jpg";
import aditya from "../assets/Images/aditya.jpg";
import niharika from "../assets/Images/niharika.jpg";
import aman from "../assets/Images/aman.jpg";
import anirudh from "../assets/Images/anirudh.jpg";
import preeti from "../assets/Images/preeti.jpg";
import yashika from "../assets/Images/yashika.jpg";
import nikita from "../assets/Images/nikita.jpg";
import shivani from "../assets/Images/shivani.jpg";
import sandeep from "../assets/Images/sandeep.jpg";
import asad from "../assets/Images/asad.jpg";
import sargam from "../assets/Images/sargam.jpg";
import sonali from "../assets/Images/sonali.jpg";
import shubhi from "../assets/Images/shubhi.jpg";
import ashishs from "../assets/Images/ashishs.jpg";
import kavita from "../assets/Images/kavita.jpg";
import coral from "../assets/Images/coral.jpg";
import swati from "../assets/Images/swati.jpg";
import ashishj from "../assets/Images/ashishj.jpg";
import rudra from "../assets/Images/rudra.jpg";
import ishwar from "../assets/Images/ishwar.jpg";
import nayaz from "../assets/Images/nayaz.jpg";
import gaurav from "../assets/Images/gaurav.jpg";
import yash from "../assets/Images/yash.jpg";
import sahil from "../assets/Images/sahil.jpg";
import yogesh from "../assets/Images/yogesh.jpg";
import giriraj from "../assets/Images/giriraj.jpg";

export default function HumansOfGanaaSection() {
  const [selectedMember, setSelectedMember] = useState(null);

  const coreTeam = [
    {
      id: 1,
      name: "Dr. Rohit Garg",
      image: drrohit,
      bio: "Dr. Rohit Garg, founder of Ganaa, leads the company's vision, driving it toward excellence in mental health services and holistic wellness. A distinguished psychiatrist, he has positively impacted over 200,000 individuals, with more than half benefiting from his charitable initiatives. After specializing in de-addiction and rehabilitation during a three-year tenure at AIIMS, Delhi, he established the MindVriksha mental health clinic in South Delhi. He also co-founded two rehabilitation organizations—Door of Hope and Xanadu Healthcare. Ganaa emerged by consolidating the four centers under these brands into one unified entity. Now, Dr. Garg is committed to expanding Ganaa nationwide, addressing the gap in quality rehabilitation services with compassion and expertise.",
    },
    {
      id: 2,
      name: "Vineet Airy",
      image: vineet,
      bio: "Vineet Airy supervises the holistic Treatment Program at Ganaa. Drawing from his personal experiences and challenges during years of addiction, he is committed to making a positive impact in the lives of others facing similar battles. With over 13 years in recovery, Vineet has mentored more than 700 patients and their families, guiding them through their recovery journeys. He effectively utilizes Alcoholics Anonymous (AA) methodologies to assist individuals in overcoming addiction. His personal commitment to sobriety and insights from his own struggles equip him with profound understanding and empathy for those in need. He also co-founded Door of Hope, a rehabilitation institution dedicated to helping individuals find their path to recovery, which has now merged with Ganaa.",
    },
    {
      id: 3,
      name: "Ujjawal Suri",
      image: ujjawal,
      bio: "Ujjawal Suri leads Sales and Marketing at Ganaa, bringing over 20 years of diverse professional experience across various sectors, including IT, real estate, and the automobile industry. He embarked on his entrepreneurial journey by launching an institute focused on event management and skill development, offering courses in digital marketing and paramedics training. Later, driven by the cause to raise awareness and improve mental health conditions in India, Ujjawal co-founded Door of Hope, a rehabilitation institution, which provides both inpatient and day care treatment for individuals with psychiatric disorders or addiction. Door of Hope has now merged into Ganaa.",
    },
    {
      id: 4,
      name: "Naveen Kapoor",
      image: naveen,
      bio: "Naveen Kapoor oversees Expansion and Compliance at Ganaa, bringing over three decades of experience in administration and business strategy to his mission of building world-class rehabilitation centers where compassionate care is offered along with excellent services to support individuals on their path to wellness. Previously, he was Co-founder and Managing Director of Xanadu Healthcare, a rehabilitation institution, which has now merged into Ganaa. He brought in rapid growth at Xanadu which eventually led to the formation of Ganaa.",
    },
    {
      id: 5,
      name: "Anita Yadav",
      image: anita,
      bio: "Anita Yadav manages Hospitality and HR at Ganaa. She seamlessly blends business acumen, resilience, and empathy. Previously, she was Co-founder and Managing Director of Xanadu Healthcare, which has now merged into Ganaa. With a background in finance and events, she excels in business growth and community engagement. She is also an avid runner and over years has become a leading figure in India's running community, representing the country internationally and securing podium finishes in 10 to 50 KM ultra runs. She has climbed Mount Kilimanjaro and pursues creative interests like modeling, while advocating for mental well-being, fitness, and empowerment. Her problem-solving mindset and passion for creating positive environments make her a key figure in fostering collaboration at Ganaa.",
    },
    {
      id: 6,
      name: "Archna Gupta",
      image: archna,
      bio: "Archna Gupta sculpts Ganaa's vision and strategy, and propels its execution. With her extensive experience at leading organizations such as Microsoft, Adobe, and PwC across India, the USA, and New Zealand, she adeptly drives strategic roadmaps and aligns stakeholders on the 'why', 'what', 'when', and 'how' of initiatives. Archna holds a Bachelor's degree in Engineering from Delhi College of Engineering and an MBA from the Kellogg School of Management, Northwestern University. She harmonizes action with the stillness of meditation.",
    },
  ];

  const treatmentTeam = [
    {
      id: 7,
      name: "Dr. Vijay",
      image: drvijay,
      bio: "Dr. Vijay is a Senior Consultant Psychiatrist at Ganaa and brings with him over 20 years of experience in mental healthcare. He holds his Diploma in Psychological Medicine and MD in Psychiatry from the Central Institute of Psychiatry, Ranchi, an institute par excellence. His vast experience spans tertiary psychiatric centers, corporate hospitals such as Max Saket in New Delhi, and major rehabilitation centers in Delhi. He specializes in the treatment of major psychiatric disorders with additional experience in Liaison and Addiction Psychiatry. A strong proponent of positive mental health, he brings an empathetic and connection-driven approach to his clients.",
    },
    {
      id: 8,
      name: "Dr. Danish Ahmed",
      image: drdanish,
      bio: "Dr. Danish Ahmed is a Senior Consultant Psychiatrist with over a decade of experience treating psychiatric and psychological illnesses, including addiction. He completed his specialization and senior residency at the prestigious Central Institute of Psychiatry, Ranchi. Dr. Ahmed has served as a senior consultant at Max Super Speciality Hospital and worked at Door of Hope, a drug de-addiction and psychiatric care center, for three years. He has also contributed to several rehabilitation centers such as Tulasi, Safehouse, and Roar Wellness, and worked with juvenile homes like Seva Kutir and children's homes, providing psychiatric care to teens and adolescents.",
    },
    {
      id: 9,
      name: "Dr. Saurabh Avi",
      image: drsaurav,
      bio: "Dr. Saurabh Avi is a distinguished psychiatrist with over three years of extensive experience in the field of mental health. He earned his MBBS degree from the University College of Medical Sciences, New Delhi, and completed his MD in Psychiatry at Lady Hardinge Medical College, where he also served as a senior resident, making significant contributions to psychiatric research and patient care. With more than 10 publications to his name and numerous papers presented at various prestigious conferences, Dr. Avi is deeply committed to advancing psychiatric knowledge. In addition to his clinical expertise, Dr. Avi has pursued specialized training, including a one-year fellowship in psychosexual medicine, a one-year certificate course in child and adolescent psychiatry, and training in neurofeedback therapy. His holistic approach to mental well-being reflects his dedication to providing comprehensive psychiatric care. Beyond his medical career, Dr. Avi is an avid sports enthusiast, actively participating in various sports events, and is also a talented painter, having worked on several fine art projects. His diverse interests and accomplishments highlight his passion for both mental and physical well-being, as well as his creative pursuits.",
    },
    {
      id: 10,
      name: "Dr. Mahendra Singh",
      image: drmahendra,
      bio: "Dr. Mahendra Singh is a Consultant Psychiatrist at Ganaa, with a broad background in mental health care from institutions including AIIMS Delhi. He specializes in treatments like rTMS, tDCS, mECT, and drug dependence therapy, with additional experience in community psychiatry and neurology. He holds an MBBS from AIIMS Bhopal and an MD in Psychiatry from AIIMS Delhi. Certified in Trauma-Focused CBT, Dr. Singh adopts a patient-centered approach, offering personalized treatment plans. Outside of work, he enjoys gaming, painting, and traveling, reflecting his creative and balanced lifestyle.",
    },
    {
      id: 11,
      name: "Dr. Aminta Rodrigues",
      image: draminta,
      bio: "Dr. Aminta Rodrigues is a Consultant Psychiatrist at Ganaa. She completed her MBBS from Jawaharlal Nehru Medical College, Belgaum, and her MD in Psychiatry from Father Muller Medical College, Mangalore. Her clinical approach combines evidence-based medicine with empathetic listening, creating a safe and non-judgmental space for patients. With interests in general adult and addiction psychiatry, she integrates psychotherapy and pharmacological management to support recovery and resilience for individuals and families.",
    },
    {
      id: 12,
      name: "Dr. Rachit Singhania",
      image: drrachit,
      bio: "Dr. Rachit Singhania is a Consultant Psychiatrist at Ganaa with an MBBS from North Bengal Medical College & Hospital, Darjeeling and an MD in Psychiatry from Himalayan Hospital, Dehradun. With expertise in neuromodulation therapies such as rTMS, tDCS, and mECT, he combines advanced treatment skills with a patient-centered approach. He has published in national journals, presented research at major conferences, and is an active member of leading psychiatric associations.",
    },
    {
      id: 13,
      name: "Dr. Sachin Arora",
      image: drsachin,
      bio: "Dr. Sachin Arora is a Consultant Psychiatrist based in Dwarka, New Delhi, with over a decade of clinical experience. Widely recognized as “The Psychiatry Educator” of India, he has mentored and taught more than a million doctors across the country. Dr. Arora serves as the lead and head faculty member at DAMS (Delhi Academy of Medical Sciences), one of the most respected institutions preparing MBBS doctors for postgraduate entrance exams. Over the years, he has also guided countless MD and DNB psychiatry residents through his online teaching programs — many of whom are now practicing psychiatrists themselves. An academician at heart, Dr. Arora completed his post-graduation from Government Medical College, Guwahati (Assam) and has been invited as guest faculty at more than 40 medical colleges across India.",
    },
    {
      id: 14,
      name: "Dr. Sheerazul Hasan",
      image: drsheeraz,
      bio: "Dr. Sheerazul Hasan is the Resident Medical Officer at Ganaa, with extensive experience as a General Physician across diverse hospital settings. He plays a vital role in coordinating medical teams, implementing consultants’ orders, and ensuring seamless patient care. Skilled in internal medicine, emergency response, and preventive healthcare, Dr. Hasan combines clinical expertise with strong teamwork to enhance patient well-being and recovery.",
    },
    {
      id: 15,
      name: "Navin Ansal",
      image: navin,
      bio: "Mr. Navin Ansal is an iconic personality and long-standing AA member, dedicated to guiding alcoholics and addicts on their path to recovery for more than 34 years. Having triumphed over his own personal battles with addiction, he brings rare authenticity and deep empathy to his work. His journey of resilience and compassion has made him a beacon of hope, inspiring countless individuals and families to believe in the power of recovery. Known for his humility and warmth, Mr. Ansal naturally draws people toward him, creating an environment of trust and acceptance. His unwavering commitment, non-judgmental attitude, and profound life experience continue to transform lives and strengthen Ganaa’s mission of healing.",
    },
    {
      id: 16,
      name: "Raj Mathur",
      image: raj,
      bio: "Mr. Raj Mathur is among the oldest AA members in India, dedicating over 40 years to supporting alcoholics and addicts on their path to recovery. As an integral part of the Ganaa team, he has been instrumental in transforming countless lives with his compassion, wisdom, and steadfast guidance. A recognized authority on the 12-step program and the AA Big Book, Mr. Mathur’s mastery of its principles has made him a trusted mentor to individuals and families alike, both in India and internationally. His unwavering commitment and profound understanding of addiction recovery have not only inspired hope but also created a legacy of healing that continues to strengthen the recovery community.",
    },
    {
      id: 17,
      name: "Rita Marathey",
      image: rita,
      bio: "Mrs. Rita Marathey has been helping and working with Families of People with Substance Use Disorder, over the last 40 Years. Mrs. Rita, with her extensive qualifications and decades of experience, is a highly esteemed figure in the field of addiction and recovery. Holding a Post Graduation in Rural Development and a Certification in Counselling from the University of West of Scotland, she possesses a unique blend of academic knowledge and practical expertise. For over three decades, Mrs. Rita has been actively involved in addiction work, dedicating her time and efforts to help individuals and families overcome the challenges associated with this condition. Her commitment to this cause has led her to serve both voluntarily and in full-time roles, demonstrating her deep passion and dedication to making a difference in the lives of others.",
    },
    {
      id: 18,
      name: "Harshita Priya Gopala",
      image: harshita,
      bio: "Harshita is a Senior Psychologist at Ganaa, with a B.A. (Hons) in Psychology from Ambedkar University Delhi and an M.A. in Clinical Psychology from Tata Institute of Social Sciences, Mumbai. Harshita specializes in addiction therapy and has expertise in treating borderline personality disorder, bipolar disorder, and OCD. She uses evidence-based therapies like DBT, CBT, and Relapse Prevention Therapy. Known for her ability to build rapport with clients, Harshita’s calm demeanor and strong therapeutic skills make her a trusted professional in the field.",
    },
    {
      id: 19,
      name: "Aditya Kumar Singh",
      image: aditya,
      bio: "Aditya Kumar Singh is a Senior Psychologist at Ganaa, known for his dedication to helping individuals overcome personal and professional challenges. With an MA in Clinical Psychology and experience from institutions like VIMHANS and SIRTAR, he specializes in relationship counseling, career guidance, and mental health treatment for psychological disorders. Aditya combines empathy with a hands-on therapeutic approach, making him a trusted professional in his field. Outside of work, he enjoys traveling and biking, constantly seeking new adventures.",
    },
    {
      id: 20,
      name: "Niharika Dasgupta",
      image: niharika,
      bio: "Niharika Dasgupta is a Clinical Psychologist at Ganaa, with over a decade of experience specializing in personality-related, neurotic, and developmental disorders. Fluent in English, Hindi, and Bengali, she holds degrees from Banasthali Vidyapeeth and Amity University and completed her MPhil in Clinical Psychology. Niharika’s eclectic therapeutic approach includes trauma-focused therapy and CBT. Her compassionate care, particularly in personality-related disorders and trauma, has earned her clients' trust. Outside of work, she enjoys dancing, traveling, and practicing mindfulness.",
    },
    {
      id: 21,
      name: "Anirudh Katyal",
      image: anirudh,
      bio: "Anirudh Katyal is a Psychologist at Ganaa, specializing in neurofeedback therapy, addiction treatment, and psychological disorders. With a Master’s in Neuropsychology from Christ University and a Bachelor’s from the University of Delhi, Anirudh combines academic rigor with practical therapy to provide holistic care. His empathy and clinical insight help patients navigate their challenges. Outside of work, he enjoys visual arts and sports, reflecting his passion for personal growth and creativity.",
    },
    {
      id: 22,
      name: "Aman Kumar",
      image: aman,
      bio: "Aman Kumar is a Rehabilitation Psychologist at Ganaa, with an M.Phil. in Rehabilitation Psychology from NIEPVD. He supports individuals in overcoming physical, cognitive, and emotional challenges through evidence-based therapies, life skills training, and holistic recovery approaches. Passionate about fostering resilience and independence, Aman combines clinical expertise with empathy to create meaningful and sustainable outcomes in rehabilitation and mental well-being.",
    },
    {
      id: 23,
      name: "Yashika Singh",
      image: yashika,
      bio: "Yashika Singh is a Clinical Psychologist at Ganaa with training from the Institute of Mental Health and Hospital, Agra, where she earned her M.Phil in Clinical Psychology. She completed her graduation and post-graduation at the University of Delhi. Yashika’s practice is rooted in evidence-based approaches including CBT, ACT, DBT, and humanistic interventions. With an integrative style, she works to support individuals in addressing their challenges and reaching their full potential.",
    },
    {
      id: 24,
      name: "Preeti Sharma",
      image: preeti,
      bio: "Preeti Sharma is a Clinical Psychologist at Ganaa with over three years of experience supporting individuals with depression, anxiety, OCD, substance use, personality disorders, and severe mental illness. She holds an M.Sc. in Applied Psychology from Gautam Buddha University and an M.Phil in Clinical Psychology from Government Medical College & Hospital, Chandigarh. Using an integrative approach, Preeti tailors therapy to each client’s needs, fostering a safe, non-judgmental space that empowers individuals to heal and grow. Outside of work, she enjoys cooking and binge-watching shows.",
    },
    {
      id: 25,
      name: "Sargam Mittal",
      image: sargam,
      bio: "Sargam Mittal is an Associate Clinical Psychologist at Ganaa with a Postgraduate Diploma in Clinical Psychology from Amity University, Gurgaon. She has two years of experience working with individuals facing a range of mental health challenges. Skilled in CBT and DBT, Sargam focuses on providing personalized care in a safe, non-judgmental space, helping clients work toward healing and growth.",
    },
    {
      id: 26,
      name: "Sonali Mago",
      image: sonali,
      bio: "Sonali Mago is a Clinical Psychologist at Ganaa with an MPhil in Clinical Psychology from GMCH, Chandigarh. She has experience in psychotherapy, assessment, and rehabilitation, with a focus on mood and anxiety disorders, OCD, personality disorders, and addiction recovery. Using an eclectic approach that draws on CBT, DBT, and supportive psychotherapy, Sonali tailors treatment to each client’s needs. She is passionate about fostering resilience and emotional well-being. Outside of work, she is an animal lover who enjoys traveling and exploring nature.",
    },
    {
      id: 27,
      name: "Shivani Dhruv",
      image: shivani,
      bio: "Shivani Dhruv is a Clinical Psychologist with extensive experience in psychological assessment, diagnosis, and evidence-based therapeutic interventions. She holds a Bachelor’s degree from the University of Delhi, a Master’s in Clinical Psychology from Amity University, Noida, and an M.Phil. in Clinical Psychology from SGT Hospital, Gurgaon. She has worked across clinical and rehabilitation settings, supporting individuals facing substance use and psychological disorders and has published research on alcohol use disorder in the International Journal of Indian Psychology. Shivani’s approach emphasizes empathy, self-awareness, and relapse prevention, with a focus on holistic well-being and long-term recovery.",
    },
    {
      id: 28,
      name: "Nikita Sawalakhe",
      image: nikita,
      bio: "Nikita Sawalakhe is a Clinical Psychologist (Associate) at Ganaa with an M.Sc in Clinical Psychology from Amity University and a Professional Diploma in Clinical Psychology from the Himalayan Institute of Medical Sciences, SRHU. She has been trained in evidence-based approaches such as CBT, DBT, MET, and Behavioral Therapies, as well as in comprehensive psychological assessments for diagnostic and therapeutic purposes. Her clinical experience spans a range of mental health conditions including OCD, mood disorders, personality disorders, substance use disorders, childhood disorders, and family-related concerns.",
    },
    {
      id: 29,
      name: "Sandeep Yadav",
      image: sandeep,
      bio: "Sandeep Kumar Yadav is a Psychologist at Ganaa with an MSc in Clinical Psychology. He has over 2.5 years of experience working in mental health rehabilitation centers, where he specializes in relationship counseling, career guidance, and mental health treatment for psychological disorders. Having interned under experts like Dr. Ashish Mittal and Dr. Saras Prasad, Sandeep integrates academic knowledge with a compassionate, hands-on approach. Known for his empathy, he strives to create a supportive and understanding environment for his clients. Outside of work, he enjoys traveling, reading, and music, always open to new experiences.",
    },
    {
      id: 28,
      name: "Mohd Asad",
      image: asad,
      bio: "Mohd Asad is an Activity & Engagement Coordinator at Ganaa with a background in Mass Communication and is currently pursuing a Master’s in Psychology. He designs and facilitates structured, interactive activities rooted in psychoeducation and Just for Today practices, supporting emotional growth and connection. His passion for acting adds creativity and energy to his sessions, enriching the therapeutic experience.",
    },
    {
      id: 29,
      name: "Shubhi Sharma",
      image: shubhi,
      bio: "Shubhi Sharma is an Activity & Engagement Coordinator at Ganaa with a Master’s in Clinical Psychology. She leads group therapeutic and psychoeducational activities that foster self-awareness, healing, and personal growth. With empathy at the heart of her work, Shubhi creates safe, supportive spaces where clients feel empowered. Outside of work, she enjoys dancing and watching series, which bring creativity and balance to her life.",
    },
  ];

  const operationsTeam = [
    {
      id: 1,
      name: "Kavita Mehta",
      image: kavita,
      bio: "Kavita Mehta is Center Manager at Ganaa. She brings over 16 years of expertise in operations and customer relationship management, focusing on enhancing customer satisfaction and optimizing efficiency. Her enthusiasm drives a positive approach to challenges, leading to creative solutions. With strong skills in communication, problem-solving, data analysis, and project management, she consistently delivers exceptional results.",
    },
    {
      id: 2,
      name: "Ashish Singhal",
      image: ashishs,
      bio: "Ashish Singhal brings both clarity and steadiness, managing Ganaa’s center operations with ease. A graduate of Maharaja Agrasen Institute of Management Studies with a BBA, he has built strong skills in team building and daily operations. Ashish ensures that teams stay focused, problems are solved quickly, and the center runs smoothly day to day. His clear thinking and collaborative approach are great assets to the work we do.",
    },
    {
      id: 3,
      name: "Coral Rebello",
      image: coral,
      bio: "Coral Rebello is a young and ambitious professional who brings energy and precision to her role at Ganaa. With expertise in operations and coordination, she focuses on optimizing workflows, supporting teams, and keeping day-to-day functioning seamless. Known for her adaptability, proactive mindset, and organizational strength, Coral thrives in fast-paced environments where she can drive both efficiency and collaboration. Her dedication to delivering excellence makes her a valuable part of the Ganaa family, ensuring that every project and initiative moves forward smoothly.",
    },
    {
      id: 4,
      name: "Swati Agarwal",
      image: swati,
      bio: "Swati Agarwal is a dedicated HR professional with experience across manufacturing, finance, and service industries. With a zeal to learn and grow every day, Swati brings dedication and expertise to her work. She combines her expertise in HR and administration with a prompt, reliable approach to addressing employee needs. Known for her enthusiasm and commitment, Swati plays a key role in fostering a supportive and efficient workplace culture",
    },
    {
      id: 5,
      name: "Rudra Pratap Datta",
      image: rudra,
      bio: "Rudra shapes Ganaa’s brand strategy and visual storytelling, blending creative vision with executional precision as Creative Manager at Ganaa. He has previously held leadership roles at Hike and Lakshya Digital, shaping impactful campaigns and content. With a Master’s degree in Literature and Cinematics, and expertise in videography, editing, and publishing, Rudra ensures Ganaa’s identity is consistently reflected across social media, campaigns, and branded materials.",
    },
    {
      id: 6,
      name: "Nayaz Gill",
      image: nayaz,
      bio: "Nayaz Gill wears many hats at Ganaa as Marketing & Operations Associate—jumping in wherever needed to keep things running smoothly. She holds a Communications degree from Capilano University, North Vancouver, and combines her strengths in content creation, customer service, and operations with a flexible, can-do approach. Off the clock, she prefers the company of her dogs—often after gracefully backing out of previously made plans with her non-canine friends.",
    },
    {
      id: 7,
      name: "Ashish Jain",
      image: ashishj,
      bio: "Ashish Jain powers Ganaa’s digital backbone as Technical Associate. From developing dynamic web applications to maintaining hardware, software, and networks, he ensures seamless operations across the board. A mirror of data-savviness at Ganaa, he also serves as the Data Associate, tracking various workflows and delivering dashboards and insights that drive smarter, faster decision-making.",
    },
    {
      id: 8,
      name: "Ishwar Singh",
      image: ishwar,
      bio: "Ishwar Singh is part of Sales & Marketing team at Ganaa. He brings over 14 years of experience in healthcare, including 7 years focused on psychiatry and mental health services. A Biomedical Engineering graduate, he has worked with leading healthcare brands such as Fortis Healthcare, gaining expertise in hospital operations, business development, and patient engagement. He also successfully ran a medical equipment startup in the United States, catering to the Federal Government. At Ganaa, Ishwar’s vision is to extend empathetic, evidence-based, and holistic support to individuals and families seeking psychiatric and de-addiction care. He combines professional excellence with compassion, ensuring that every journey is handled with dignity and trust.",
    },
    {
      id: 9,
      name: "Gaurav Kataria",
      image: gaurav,
      bio: "Gaurav Kataria is part of Sales & Marketing team at Ganaa, bringing over six years of experience in the insurance sector with leading companies across India. He began his career with notable success, earning the Rising Star Merit Award in 2018 for his dedication to customer satisfaction. Inspired by the recovery journey of a close family member, Gaurav transitioned into the rehabilitation field with a strong commitment to mental health advocacy. At Ganaa, he focuses on building meaningful connections with psychiatrists and healthcare professionals, ensuring individuals and families receive timely access to the right treatment.",
    },
    {
      id: 10,
      name: "Yash Bhardwaj",
      image: yash,
      bio: "Yash Bhardwaj is part of Sales & Marketing team at Ganaa, with a Bachelor’s degree in Pharmacy and professional experience across pharmaceutical industries, hospitals, and healthcare marketing. He has collaborated with leading multinational companies to design and implement on-field strategies, strengthening brand presence and outreach. At Ganaa, Yash brings expertise in marketing, brand development, and hospital pharmacy to support strategic healthcare initiatives and community engagement.",
    },
    {
      id: 11,
      name: "Yogesh Kaushik",
      image: yogesh,
      bio: "Yogesh Kaushik, an M.Com graduate, brings over 25 years of experience in accounting and financial management. At Ganaa, he has been instrumental in setting up the company’s accounting framework and strengthening financial practices. He oversees the full spectrum of accounting functions, including profit and loss management and balance sheet preparation. With his expertise and leadership, Yogesh ensures financial stability, compliance, and supports the organization’s long-term growth.",
    },
    {
      id: 12,
      name: "Giriraj Singh",
      image: giriraj,
      bio: "Giriraj Singh is an experienced accounting professional with over four years of expertise in financial reporting, taxation, and compliance. Skilled in tools such as SAP, Zoho, Tally, and Busy, he has worked with SMEs and large enterprises to deliver services including GST reconciliation, RCM compliance, and financial statement preparation. At Ganaa, Giriraj is committed to ensuring accuracy, transparency, and efficiency in all financial operations while supporting the organization’s sustainable growth.",
    },
    {
      id: 13,
      name: "Sahil Chopra",
      image: sahil,
      bio: "Sahil Chopra is an integral part of Ganaa, with over seven years of experience in the healthcare sector. He specializes in managing ZOHO software, billing operations, and CRM systems, ensuring smooth and efficient processes. His expertise in streamlining operations supports Ganaa’s mission of delivering high-quality rehabilitation and healthcare services, while his professional approach contributes to the organization’s overall growth and efficiency.",
    },
  ];

  const TeamMemberCard = ({ member }) => (
    <div
      className="relative flex flex-col items-center group cursor-pointer"
      onClick={() => setSelectedMember(member)}
    >
      <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mb-4">
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover transition-all duration-300"
        />

        <div className="absolute inset-0 bg-primary-green2 bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
          <span className="text-white text-base md:text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            More Info
          </span>
        </div>
      </div>

      <h4 className="text-lg md:text-xl font-ElMessiri text-[#44312E] text-center">
        {member.name}
      </h4>
    </div>
  );

  return (
    <section className="bg-primary-skin1 py-16 px-2">
      <div className="max-w-7xl container mx-auto px-3">
        <div className="text-center mb-12">
          <p className="text-sm md:text-base font-ElMessiri text-primary-green2 uppercase tracking-wide mb-2">
            Working All Around
          </p>
          <h2 className="text-5xl md:text-7xl font-ElMessiri text-[#44312E] mb-8">
            Humans of Ganaa
          </h2>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-ElMessiri text-primary-green2 text-center mb-8">
            CORE TEAM
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12">
            {coreTeam.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-3xl md:text-4xl font-ElMessiri text-primary-green2 text-center mb-8">
            TREATMENT TEAM
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12">
            {treatmentTeam.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-3xl md:text-4xl font-ElMessiri text-primary-green2 text-center mt-8 mb-8">
            OPERATION TEAM
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-8 md:gap-12">
            {operationsTeam.map((member) => (
              <TeamMemberCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </div>

      {selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 md:p-8">
          <div className="bg-white rounded-3xl shadow-2xl max-w-4xl w-full relative flex flex-col max-h-[90vh]">

            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#5A301B] text-white rounded-xl p-3 hover:bg-[#442314] transition-colors z-10 shadow-lg"
            >
              <X size={20} className="md:hidden" />
              <X size={24} className="hidden md:block" />
            </button>

            <div className="md:hidden flex flex-col max-h-[90vh]">
              <div className="p-6 flex-shrink-0">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-40 h-40 rounded-3xl overflow-hidden">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="text-lg md:text-xl font-ElMessiri text-[#44312E] text-center">
                    {selectedMember.name}
                  </h3>
                </div>
              </div>
              <div className="px-6 pb-6 overflow-y-auto flex-1">
                <p className="text-base text-lg md:text-xl text-gray-700 leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>
            </div>
            <div className="hidden md:flex p-12 gap-8 overflow-y-auto">
              <div className="flex-shrink-0">
                <div className="w-56 h-56 rounded-3xl overflow-hidden">
                  <img
                    src={selectedMember.image}
                    alt={selectedMember.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="flex-1 flex flex-col">
                <h3 className="text-4xl font-ElMessiri text-[#44312E] mb-6">
                  {selectedMember.name}
                </h3>
                <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                  {selectedMember.bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

