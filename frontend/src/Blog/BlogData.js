import Blog38 from '../assets/Images/Blog38.jpg';
import Blog37 from '../assets/Images/Blog37.jpg';
import Blog36 from '../assets/Images/Blog36.jpg';
import Blog35 from '../assets/Images/Blog35.jpg';
import Blog34 from '../assets/Images/Blog34.jpg';
import Blog33 from '../assets/Images/Blog33.jpg';
import Blog32 from '../assets/Images/Blog32.jpg';
import Blog31 from '../assets/Images/Blog31.jpg';
import Blog30 from '../assets/Images/Blog30.jpg';
import Blog29 from '../assets/Images/Blog29.jpg';
import Blog28 from '../assets/Images/Blog28.jpg';
import Blog27 from '../assets/Images/Blog27.jpg';

export const categories = [
  'All',
  'Addiction',
  'Disorder',
  'Relationship',
  'Therapy',
  'Social'
];

export const blogData = [
  {
    id: 38,
    slug: 'aftercare-addiction-recovery-india',
    title: 'Aftercare in Addiction Recovery: Why the Journey Doesn\'t End at Discharge',
    // snippet: 'Recovery doesn\'t stop at discharge. Discover why aftercare is crucial for long-term sobriety and mental wellness.',
    image: Blog38,
    date: '2025-10-30',
    category: 'Addiction',
    link: '/blog/aftercare-addiction-recovery-india',
  },
  {
    id: 37,
    slug: 'mental-health-stigma-india',
    title: 'The Cost of Stigma: Why Mental Health Conversations Still Struggle in India',
    // snippet: 'Breaking down the barriers that prevent open mental health discussions in Indian society.',
    image: Blog37,
    date: '2025-10-27',
    category: 'Social',
    link: '/blog/mental-health-stigma-india',
  },
  {
    id: 36,
    slug: 'healing-power-of-routine-mental-health-recovery',
    title: 'The Healing Power of Routine in Mental Health Recovery | Ganaa Rehabilitation',
    // snippet: 'Discover how establishing daily routines can significantly improve mental health recovery outcomes.',
    image: Blog36,
    date: '2025-10-24',
    category: 'Therapy',
    link: '/blog/healing-power-of-routine-mental-health-recovery',
  },
  {
    id: 35,
    slug: 'workplace-burnout-mental-health-crisis-india',
    title: 'Workplace Burnout: The Unspoken Mental Health Crisis in India',
    // snippet: 'Understanding the rising epidemic of workplace burnout and its impact on mental health in India.',
    image: Blog35,
    date: '2025-10-21',
    category: 'Disorder',
    link: '/blog/workplace-burnout-mental-health-crisis-india',
  },
  {
    id: 34,
    slug: 'cannabis-use-youth-mental-health-india',
    title: 'Cannabis Use Among Youth: Trends, Myths, and Mental Health Impact',
    // snippet: 'Separating fact from fiction about cannabis use and its real effects on young minds.',
    image: Blog34,
    date: '2025-10-18',
    category: 'Addiction',
    link: '/blog/cannabis-use-youth-mental-health-india',
  },
  {
    id: 33,
    slug: 'neurofeedback-therapy-mental-health-recovery-india',
    title: 'Neurofeedback Therapy: A New Frontier in Mental Health and Addiction Recovery at Ganaa',
    // snippet: 'A comprehensive guide to understanding psychosis, its symptoms, and evidence-based treatment approaches.',
    image: Blog33,
    date: '2025-10-15',
    category: 'Disorder',
    link: '/blog/neurofeedback-therapy-mental-health-recovery-india',
  },
  {
    id: 32,
    slug: 'ocd-vs-ocpd-symptoms-causes-treatment-india',
    title: 'OCD vs OCPD: Understanding the Differences',
    // snippet: 'Learn the key distinctions between OCD and OCPD and why accurate diagnosis matters.',
    image: Blog32,
    date: '2025-10-12',
    category: 'Disorder',
    link: '/blog/ocd-vs-ocpd-symptoms-causes-treatment-india',
  },
  {
    id: 31,
    slug: 'alcohol-dependence-syndrome-causes-symptoms-treatment-india',
    title: 'Alcohol Dependence Syndrome: Causes, Symptoms & Treatment at Ganaa',
    // snippet: 'Understanding alcohol dependence and comprehensive treatment approaches available at Ganaa.',
    image: Blog31,
    date: '2025-10-09',
    category: 'Addiction',
    link: '/blog/alcohol-dependence-syndrome-causes-symptoms-treatment-india',
  },
  {
    id: 30,
    slug: 'childhood-trauma-substance-abuse-india',
    title: 'Do Early Wounds Lead to Lifelong Addiction?',
    // snippet: 'Exploring the deep connection between childhood trauma and substance abuse patterns.',
    image: Blog30,
    date: '2025-10-06',
    category: 'Relationship',
    link: '/blog/childhood-trauma-substance-abuse-india',
  },
  {
    id: 29,
    slug: 'importance-of-recreational-therapy-in-rehabilitation',
    title: 'Recreational Therapy: A Key to Successful Rehabilitation | Ganaa Rehab Indian',
    // snippet: 'How recreational therapy enhances recovery and builds life skills during rehabilitation.',
    image: Blog29,
    date: '2025-10-03',
    category: 'Therapy',
    link: '/blog/importance-of-recreational-therapy-in-rehabilitation',
  },
  {
    id: 28,
    slug: 'ganaa-explains-psychosis-treatment-india',
    title: 'Ganaa Explains Psychosis: Symptoms, Causes & Treatment Methods',
    // snippet: 'How recreational therapy enhances recovery and builds life skills during rehabilitation.',
    image: Blog28,
    date: '2025-10-03',
    category: 'Therapy',
    link: '/blog/ganaa-explains-psychosis-treatment-india',
  },
  {
    id: 27,
    slug: 'gambling-addiction-treatment-india',
    title: 'High Stakes, Heavy Losses: Beat Gambling Addiction with Ganaa',
    // snippet: 'How recreational therapy enhances recovery and builds life skills during rehabilitation.',
    image: Blog27,
    date: '2025-09-30',
    category: 'Therapy',
    link: '/blog/gambling-addiction-treatment-india',
  },
];

// Helper functions
export const getBlogBySlug = (slug) => {
  return blogData.find(blog => blog.slug === slug);
};

export const getRecentBlogs = (currentSlug, count = 5) => {
  return blogData
    .filter(blog => blog.slug !== currentSlug)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, count);
};

