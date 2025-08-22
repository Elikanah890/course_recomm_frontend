export const SUBJECT_COMBINATIONS = [
  { value: 'PCM', label: 'Physics, Chemistry, Mathematics', labelSw: 'Fiziki, Kemia, Hisabati' },
  { value: 'PCB', label: 'Physics, Chemistry, Biology', labelSw: 'Fiziki, Kemia, Biolojia' },
  { value: 'HGL', label: 'History, Geography, Literature', labelSw: 'Historia, Jiografia, Fasihi' },
  { value: 'ECA', label: 'Economics, Commerce, Accounting', labelSw: 'Uchumi, Biashara, Uhasibu' },
  { value: 'CBG', label: 'Chemistry, Biology, Geography', labelSw: 'Kemia, Biolojia, Jiografia' },
  { value: 'HGE', label: 'History, Geography, Economics', labelSw: 'Historia, Jiografia, Uchumi' },
  { value: 'LGH', label: 'Literature, Geography, History', labelSw: 'Fasihi, Jiografia, Historia' },
  { value: 'Other', label: 'Other Combination', labelSw: 'Mchanganyiko Mwengine' }
];

export const REGIONS = [
  { value: 'dar_es_salaam', label: 'Dar es Salaam' },
  { value: 'morogoro', label: 'Morogoro' },
  { value: 'arusha', label: 'Arusha' },
  { value: 'mwanza', label: 'Mwanza' },
  { value: 'mbeya', label: 'Mbeya' },
  { value: 'dodoma', label: 'Dodoma' },
  { value: 'iringa', label: 'Iringa' },
  { value: 'moshi', label: 'Moshi' },
  { value: 'any', label: 'Any Region', labelSw: 'Mkoa Wowote' }
];

export const GRADES = ['A', 'B', 'C', 'D', 'F'];

export const FORM_FOUR_SUBJECTS = [
  'Mathematics',
  'English',
  'Kiswahili',
  'Biology',
  'Physics',
  'Chemistry',
  'Geography',
  'History',
  'Civics',
  'Commerce',
  'Bookkeeping',
  'Information Technology'
];

export const MOCK_RECOMMENDATIONS: Record<string, any[]> = {
  bachelor: [
    {
      id: '1',
      program_name: 'BSc Computer Science',
      university_name: 'University of Dar es Salaam',
      duration: '4 years',
      campus: 'Dar es Salaam',
      tuition: '3,200,000 TZS/year',
      career_path: 'Software Engineer, Data Scientist, IT Consultant',
      description: 'Comprehensive program covering programming, algorithms, databases, and emerging technologies.',
      university_link: 'https://www.udsm.ac.tz'
    },
    {
      id: '2',
      program_name: 'BSc Data Science',
      university_name: 'Sokoine University of Agriculture',
      duration: '4 years',
      campus: 'Morogoro',
      tuition: '2,800,000 TZS/year',
      career_path: 'Data Analyst, Machine Learning Engineer, Research Scientist',
      description: 'Modern program focusing on statistical analysis, machine learning, and big data technologies.',
      university_link: 'https://www.sua.ac.tz'
    },
    {
      id: '3',
      program_name: 'BSc Engineering',
      university_name: 'Mbeya University of Science and Technology',
      duration: '5 years',
      campus: 'Mbeya',
      tuition: '3,500,000 TZS/year',
      career_path: 'Civil Engineer, Mechanical Engineer, Project Manager',
      description: 'Rigorous engineering program with hands-on practical experience and industry partnerships.',
      university_link: 'https://www.must.ac.tz'
    }
  ],
  diploma: [
    {
      id: '4',
      program_name: 'Diploma in Business Administration',
      university_name: 'Institute of Finance Management',
      duration: '3 years',
      campus: 'Dar es Salaam',
      tuition: '1,500,000 TZS/year',
      career_path: 'Business Manager, Administrative Officer, Entrepreneur',
      description: 'Practical business program covering management, marketing, and financial principles.',
      university_link: 'https://www.ifm.ac.tz'
    },
    {
      id: '5',
      program_name: 'Diploma in Information Technology',
      university_name: 'Dar es Salaam Institute of Technology',
      duration: '3 years',
      campus: 'Dar es Salaam',
      tuition: '1,800,000 TZS/year',
      career_path: 'IT Support Specialist, Web Developer, Network Administrator',
      description: 'Hands-on IT program with focus on practical skills and industry certifications.',
      university_link: 'https://www.dit.ac.tz'
    },
    {
      id: '6',
      program_name: 'Diploma in Accounting',
      university_name: 'College of Business Education',
      duration: '3 years',
      campus: 'Dodoma',
      tuition: '1,400,000 TZS/year',
      career_path: 'Accountant, Bookkeeper, Financial Analyst',
      description: 'Professional accounting program aligned with international standards and local requirements.',
      university_link: 'https://www.cbe.ac.tz'
    }
  ]
};