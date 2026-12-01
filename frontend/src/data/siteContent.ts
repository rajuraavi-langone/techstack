export interface CourseCategory {
  slug: string;
  name: string;
  shortTitle: string;
  iconKey: 'aws' | 'devops' | 'azure' | 'java' | 'python' | 'fullstack' | 'abap';
  accentColor: string;
  badgeBg: string;
  shortDescription: string;
  courseTitle: string;
  courseDescription: string;
  highlights: string[];
  curriculumAvailable: boolean;
  deliveryModes: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  initials: string;
  roleLabel: string;
  quote: string;
  courseTag?: string;
}

export interface WhyChooseItem {
  number: string;
  title: string;
  description: string;
  iconKey: 'graduation' | 'trending' | 'monitor';
}

export interface TrainingBenefit {
  title: string;
  description: string;
  iconKey: 'briefcase' | 'video' | 'headphones' | 'award';
}

export const BRAND = {
  name: 'StackSoul',
  eyebrow: 'STACKSOUL',
  heroHeadline: 'Get Skilled. Master Your Passion.',
  heroSubheadline:
    'Widely researched, cherry picked and industry approved IT training programs designed with real-time projects, interviews, and job support.',
  trustIndicators: [
    '3000+ Trained and 2000+ Got Better Jobs',
    'Real time projects, Interviews and Job Support',
    'Online classes with batches',
  ],
  phone: '+91 90528 16385',
  whatsappUrl:
    'https://wa.me/919052816385?text=Hi%20StackSoul%2C%20I%20would%20like%20to%20enquire%20about%20your%20IT%20training%20courses.',
  email: 'stacksoul@gmail.com',
  location: 'Hyderabad, India',
};

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    slug: 'aws',
    name: 'AWS',
    shortTitle: 'Amazon Web Services',
    iconKey: 'aws',
    accentColor: '#3B82F6',
    badgeBg: '#EAF2FF',
    shortDescription:
      'Get Certified at the Best AWS Training Institute and get trained by industry experts.',
    courseTitle: 'AWS Course Training',
    courseDescription:
      'Get Certified at the Best AWS Training Institute and get trained by industry experts.',
    highlights: [
      'Real time projects, Interviews and Job Support',
      'Online classes with batches',
      'Interactive live sessions with diagrams and hands-on examples',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches', 'Weekday & Weekend Batches'],
  },
  {
    slug: 'devops',
    name: 'DevOps',
    shortTitle: 'DevOps Engineering',
    iconKey: 'devops',
    accentColor: '#2563EB',
    badgeBg: '#EAF2FF',
    shortDescription:
      'Get Certified at the Best DevOps Training Institute and get trained by industry experts.',
    courseTitle: 'DevOps Course Training',
    courseDescription:
      'Get Certified at the Best DevOps Training Institute and get trained by industry experts.',
    highlights: [
      'Rock solid basics and expert-level explanation with diagrams',
      'Real time projects, Interviews and Job Support',
      'Online classes with batches',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches', 'Weekday & Weekend Batches'],
  },
  {
    slug: 'azure',
    name: 'Azure',
    shortTitle: 'Microsoft Azure',
    iconKey: 'azure',
    accentColor: '#0284C7',
    badgeBg: '#E0F2FE',
    shortDescription:
      'Get Certified at the Best Azure Training Institute and get trained by industry experts.',
    courseTitle: 'Azure Course Training',
    courseDescription:
      'Get Certified at the Best Azure Training Institute and get trained by industry experts.',
    highlights: [
      'Real time projects, Interviews and Job Support',
      'Online classes with batches',
      '24/7 live support for queries and doubt resolution',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches', 'Weekday & Weekend Batches'],
  },
  {
    slug: 'java',
    name: 'Java',
    shortTitle: 'Java Programming',
    iconKey: 'java',
    accentColor: '#1D4ED8',
    badgeBg: '#EAF2FF',
    shortDescription:
      'Get Certified at the Best Java Training Institute and get trained by industry experts.',
    courseTitle: 'Java Course Training',
    courseDescription:
      'Get Certified at the Best Java Training Institute and get trained by industry experts.',
    highlights: [
      'Strong foundational concepts taught by industry experts',
      'Real time projects, Interviews and Job Support',
      'Online classes with batches',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches', 'Weekday & Weekend Batches'],
  },
  {
    slug: 'python',
    name: 'Python',
    shortTitle: 'Python Development',
    iconKey: 'python',
    accentColor: '#2563EB',
    badgeBg: '#EAF2FF',
    shortDescription:
      'Get Certified at the Best Python Training Institute and get trained by industry experts.',
    courseTitle: 'Python Course Training',
    courseDescription:
      'Get Certified at the Best Python Training Institute and get trained by industry experts.',
    highlights: [
      'Beginner-friendly instruction suited for IT & non-IT professionals',
      'Real time projects, Interviews and Job Support',
      'Online classes with batches',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches', 'Weekday & Weekend Batches'],
  },
  {
    slug: 'full-stack',
    name: 'Full Stack',
    shortTitle: 'Full Stack Development',
    iconKey: 'fullstack',
    accentColor: '#1E40AF',
    badgeBg: '#EAF2FF',
    shortDescription:
      'Get Certified at the Best Full Stack Development Training Institute and get trained by industry experts.',
    courseTitle: 'Full Stack Development',
    courseDescription:
      'Get Certified at the Best Full Stack Development Training Institute and get trained by industry experts.',
    highlights: [
      'Live projects with industry and community partners',
      'Real time projects, Interviews and Job Support',
      'Online classes with batches',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches', 'Weekday & Weekend Batches'],
  },
];

export const TRENDING_COURSES: CourseCategory[] = [
  COURSE_CATEGORIES[0], // AWS Course Training
  COURSE_CATEGORIES[1], // DevOps Course Training
  COURSE_CATEGORIES[3], // Java Course Training
  COURSE_CATEGORIES[2], // Azure Course Training
  COURSE_CATEGORIES[5], // Full Stack Development
  COURSE_CATEGORIES[4], // Python Course Training
  {
    slug: 'abap',
    name: 'ABAP',
    shortTitle: 'SAP ABAP',
    iconKey: 'abap',
    accentColor: '#14233D',
    badgeBg: '#EAF2FF',
    shortDescription:
      'Enterprise SAP ABAP training focused on practical concepts, online batches, and career readiness.',
    courseTitle: 'ABAP Course Training',
    courseDescription:
      'Industry-focused ABAP Course Training delivered through interactive online classes with batches and real-time project support.',
    highlights: [
      'Online classes with batches',
      'Real time projects, Interviews and Job Support',
      '24/7 live support from the StackSoul team',
    ],
    curriculumAvailable: false,
    deliveryModes: ['Online Live Batches'],
  },
];

export const ALL_COURSES: CourseCategory[] = TRENDING_COURSES;

export const CORPORATE_TRAINING = {
  eyebrow: 'CORPORATE TRAINING',
  headline: 'Upskill Your Workforce With Tailored Enterprise Training',
  description:
    'Stay ahead in this competitive world, have your employees and leaders upskilled. Feel free to contact us. We will ensure that your team is upskilled in line with your specific needs.',
  ctaLabel: 'Submit Request',
};

export const INDUSTRY_ARTICLE = {
  categoryLabel: 'Industry Insight • Featured Article',
  publishedDate: 'November 2022',
  headline:
    'AWS launches second infrastructure region in Hyderabad, plans to invest Rs 36,000 crore in India by 2030',
  excerpt:
    'Amazon Web Services (AWS) launched its second infrastructure region in India—the AWS Asia Pacific (Hyderabad) Region—with three Availability Zones, alongside a planned investment of Rs 36,000 crore in India by 2030 to support cloud adoption and enterprise growth.',
  fullBody: [
    'Amazon Web Services (AWS) expanded its cloud footprint in India by launching its second infrastructure region in Hyderabad—the AWS Asia Pacific (Hyderabad) Region—complementing the existing Mumbai Region.',
    'With an investment plan of Rs 36,000 crore in India by 2030, this infrastructure expansion enables organizations, startups, and public-sector institutions to run workloads locally with low latency, high availability, and data residency.',
    'For cloud and DevOps learners, sustained regional cloud infrastructure growth highlights why building strong foundations in AWS architecture, automation, and cloud operations remains a valuable career investment.',
  ],
};

export const WHY_CHOOSE_ITEMS: WhyChooseItem[] = [
  {
    number: '01',
    title: 'Learn from the best',
    description: 'We don’t settle or let you settle for nothing less than the BEST.',
    iconKey: 'graduation',
  },
  {
    number: '02',
    title: 'Boost your career',
    description:
      'More than 70% of the current jobs will be replaced with new Skills – Still looking for reasons to Upskill?',
    iconKey: 'trending',
  },
  {
    number: '03',
    title: 'Go digital',
    description: 'Don’t let your location disrupt your learning – learn by going digital',
    iconKey: 'monitor',
  },
];

export const TRAINING_BENEFITS: TrainingBenefit[] = [
  {
    title: 'Live Projects With Partners',
    description:
      'We offer Live Projects and opportunity to take part in project design supported by industry partners including business and community organizations.',
    iconKey: 'briefcase',
  },
  {
    title: 'Virtual Online Classrooms',
    description:
      'We will use collaborative web conferencing with screen sharing to conduct highly interactive live online teaching sessions.',
    iconKey: 'video',
  },
  {
    title: '24/7 Support',
    description:
      'Got queries? Our 24/7 live support team will go the extra mile so you can have an easy and enjoyable experience with StackSoul’s training',
    iconKey: 'headphones',
  },
  {
    title: 'Job & Interview Assistance',
    description:
      'Our interview assistance can help you overcome your fears and walk into your next interview with confidence and get your dream Job.',
    iconKey: 'award',
  },
];

export const STUDENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'rupak-nayak',
    name: 'Rupak Nayak',
    initials: 'RN',
    roleLabel: 'Student',
    quote:
      'Thanks to StackSoul. The excellent teaching style and being a non-IT professional. I can say the best institute to gain knowledge from.',
  },
  {
    id: 'venugopal-muddapati',
    name: 'Venugopal Muddapati',
    initials: 'VM',
    roleLabel: 'Student',
    quote:
      'Teaching skills are too good. StackSoul is having good knowledge. The teaching skills are too good.',
  },
  {
    id: 'ankit-kumar',
    name: 'Ankit Kumar',
    initials: 'AK',
    roleLabel: 'Student',
    quote: 'Good knowledge on course. Great Faculty with good knowledge on course.',
  },
  {
    id: 'akshay-reddy',
    name: 'Akshay Reddy',
    initials: 'AR',
    roleLabel: 'Student • AWS & DevOps',
    courseTag: 'AWS & DevOps',
    quote:
      'StackSoul training is best, rock solid basics. AWS and DevOps training I have joined – StackSoul training is best, rock solid basics and expert level explanation with diagrams, the foundation for AWS and DevOps what StackSoul provided was utmost best, keep training like this StackSoul Thank you!',
  },
  {
    id: 'shankar-patil',
    name: 'Shankar Patil',
    initials: 'SP',
    roleLabel: 'Student • AWS & DevOps',
    courseTag: 'AWS & DevOps',
    quote:
      'Excellent in approach to teaching all the concepts. I opted for AWS and DevOps courses offered by StackSoul. The approach to teaching all the concepts was excellent. Kudos and I highly recommend getting your training done from this institute. Thank you.',
  },
  {
    id: 'nidhi-ashtikar',
    name: 'Nidhi Ashtikar',
    initials: 'NA',
    roleLabel: 'Student • AWS',
    courseTag: 'AWS',
    quote:
      'Wonderful experience with StackSoul. It was a wonderful experience with StackSoul, AWS was taught very well and all the concepts are clear.',
  },
  {
    id: 'shubham-thaware',
    name: 'Shubham Thaware',
    initials: 'ST',
    roleLabel: 'Student • AWS',
    courseTag: 'AWS',
    quote:
      'Recommended to all who are looking for an AWS course. I joined the AWS class one month ago, and our StackSoul trainer covered all topics which are required for the course and explained very well with examples. I had a great experience. Recommended to all who are looking for an AWS course.',
  },
];

export const REVIEW_CTA = {
  headline: 'Want to write a review?',
  description:
    'Your reviews help our new students confirm their credibility to join us and learn skills to carve out their future.',
  buttonLabel: 'Write a Review',
};
