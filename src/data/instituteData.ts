export type CourseCategory =
  | 'all'
  | 'spoken-english'
  | 'computer-skills'
  | 'combo-career'
  | 'interview-prep';

export interface CourseItem {
  id: string;
  code: string;
  title: string;
  category: Exclude<CourseCategory, 'all'>;
  categoryLabel: string;
  duration: string;
  format: string;
  summary: string;
  focusAreas: string[];
  practicalDrill: string;
  visualType: 'speaking' | 'writing' | 'office' | 'excel' | 'combo' | 'interview';
}

export interface ReadinessOutcome {
  id: string;
  step: string;
  headline: string;
  detail: string;
  tag: string;
}

export interface TrackPreview {
  id: 'english' | 'computer' | 'combo';
  tabLabel: string;
  code: string;
  title: string;
  format: string;
  duration: string;
  modules: string[];
  practiceFocus: string;
  calloutLabel: string;
  calloutValue: string;
  targetCourseTitle: string;
}

export interface ReviewItem {
  id: string;
  name: string;
  role: string;
  locality: string;
  course: string;
  outcome: string;
  quote: string;
}

export const INSTITUTE_PHONE = '09910272592';
export const INSTITUTE_PHONE_HREF = 'tel:09910272592';

export const HERO_READINESS_OUTCOMES: ReadinessOutcome[] = [
  {
    id: 'spoken',
    step: '01',
    headline: 'Fluent Spoken English & Group Discussion Confidence',
    detail:
      'Daily guided speaking rounds that replace hesitation with natural sentence flow and clear pronunciation.',
    tag: 'SPEAKING LAB',
  },
  {
    id: 'office',
    step: '02',
    headline: 'MS Excel, Word, PowerPoint & Office Productivity',
    detail:
      'Hands-on workstation drills covering formulas, formatted reports, slide decks, and clean file organization.',
    tag: 'CTRL + S · LAB',
  },
  {
    id: 'interview',
    step: '03',
    headline: 'Interview Prep, Resume Polish & Computer Basics',
    detail:
      'Structured mock interviews, crisp self-introductions, and workplace email skills built for Delhi employers.',
    tag: 'CAREER READY',
  },
];

export const TRACK_PREVIEWS: TrackPreview[] = [
  {
    id: 'english',
    tabLabel: 'English Communication',
    code: 'ENG-TRACK',
    title: 'Spoken Fluency & Workplace Writing',
    format: 'Small-Group Speaking Studio',
    duration: '6–8 Weeks · Daily 90 Min',
    modules: [
      'Natural sentence formation & everyday conversation',
      'Pronunciation clarity, tone & hesitation removal',
      'Workplace email etiquette, grammar & active vocabulary',
      'Group discussions & confident public speaking',
    ],
    practiceFocus: '80% active speaking & feedback · 20% grammar structure',
    calloutLabel: 'DAILY DRILL',
    calloutValue: '15-Min Impromptu Speaking + Error Clinic',
    targetCourseTitle: 'Spoken English & Confidence Building',
  },
  {
    id: 'computer',
    tabLabel: 'Computer & Office Tools',
    code: 'CMP-TRACK',
    title: 'MS Office Suite & Digital Workflows',
    format: '1-to-1 Workstation PC Lab',
    duration: '6–8 Weeks · Hands-On Lab',
    modules: [
      'Windows 11 navigation, typing speed & cloud file hygiene',
      'MS Word document styling, tables & formal letters',
      'MS Excel formulas (VLOOKUP, SUMIFS, IF) & charts',
      'MS PowerPoint slide layouts & business presentations',
    ],
    practiceFocus: 'Practical office assignments built from scratch on lab PCs',
    calloutLabel: 'SHORTCUT FOCUS',
    calloutValue: 'Alt + = AutoSum · Ctrl + T Tables · F2 Edit',
    targetCourseTitle: 'Computer Fundamentals & MS Office Suite',
  },
  {
    id: 'combo',
    tabLabel: 'Complete Career Combo',
    code: 'CMB-301',
    title: 'Integrated English + Computer Program',
    format: 'Classroom Studio + PC Lab',
    duration: '12 Weeks · Dual-Track Schedule',
    modules: [
      'Full Spoken English, grammar polish & business writing',
      'Complete MS Word, Excel, PowerPoint & internet workflows',
      'Resume formatting in Word + interview mock panels',
      'Presenting Excel insights clearly in spoken English',
    ],
    practiceFocus: 'Combines both tracks back-to-back in one cohesive routine',
    calloutLabel: 'OUTCOME',
    calloutValue: 'Present Data & Speak Clearly in Interviews',
    targetCourseTitle: 'English + Computer Combo Track',
  },
];

export const COURSE_FILTER_TABS: { id: CourseCategory; label: string }[] = [
  { id: 'all', label: 'All Courses' },
  { id: 'spoken-english', label: 'Spoken English & Fluency' },
  { id: 'computer-skills', label: 'Computer & Office Skills' },
  { id: 'combo-career', label: 'Combo: English + Computer' },
  { id: 'interview-prep', label: 'Career & Interview Prep' },
];

export const COURSES: CourseItem[] = [
  {
    id: 'spoken-confidence',
    code: 'ENG-101',
    title: 'Spoken English & Confidence Building',
    category: 'spoken-english',
    categoryLabel: 'Spoken English',
    duration: '8 Weeks',
    format: 'Daily Speaking Practice',
    summary:
      'Designed for learners who understand English when reading or listening, yet hesitate when speaking in class, offices, or interviews.',
    focusAreas: [
      'Everyday conversation & role-play scenarios',
      'Pronunciation clarity & rhythm training',
      'Sentence framing without translating word-by-word',
      'Stage & group-discussion confidence',
    ],
    practicalDrill: 'DRILL: Guided Dialogue + Pronunciation Check',
    visualType: 'speaking',
  },
  {
    id: 'grammar-workplace',
    code: 'ENG-202',
    title: 'Grammar, Writing & Workplace English',
    category: 'spoken-english',
    categoryLabel: 'Spoken English',
    duration: '6 Weeks',
    format: 'Applied Writing Workshop',
    summary:
      'Build clean, error-free written communication for office emails, formal applications, reports, and college assignments.',
    focusAreas: [
      'Practical grammar & tense accuracy in context',
      'Professional emails, memos & formal letters',
      'Active workplace vocabulary & phrasing',
      'Proofreading common Indian-English errors',
    ],
    practicalDrill: 'DRILL: Live Email Drafting & Line Edits',
    visualType: 'writing',
  },
  {
    id: 'computer-ms-office',
    code: 'CMP-101',
    title: 'Computer Fundamentals & MS Office Suite',
    category: 'computer-skills',
    categoryLabel: 'Computer Skills',
    duration: '8 Weeks',
    format: 'Hands-On PC Lab',
    summary:
      'Start from the basics and gain fluent command over Windows, file management, MS Word, MS Excel, and PowerPoint.',
    focusAreas: [
      'Windows navigation, folders & email etiquette',
      'MS Word document layout, headers & mail merge',
      'MS Excel tables, formatting & core formulas',
      'PowerPoint presentation design & slide transitions',
    ],
    practicalDrill: 'LAB: Ctrl+Shift+L Filters · Clean Page Setup',
    visualType: 'office',
  },
  {
    id: 'data-productivity',
    code: 'CMP-204',
    title: 'Data & Office Productivity Essentials',
    category: 'computer-skills',
    categoryLabel: 'Computer Skills',
    duration: '6 Weeks',
    format: 'Practical Lab Projects',
    summary:
      'Sharpen speed and spreadsheet accuracy for administrative, billing, back-office, and analyst support roles in Delhi.',
    focusAreas: [
      'Lookup & conditional formulas (XLOOKUP, COUNTIFS)',
      'Pivot tables, sorting & clean data validation',
      'Typing accuracy, shortcuts & PDF workflows',
      'Organizing shared spreadsheets & digital folders',
    ],
    practicalDrill: 'LAB: Pivot Summaries & Keyboard Speed Drills',
    visualType: 'excel',
  },
  {
    id: 'english-computer-combo',
    code: 'CMB-301',
    title: 'English + Computer Combo Track',
    category: 'combo-career',
    categoryLabel: 'Combo Track',
    duration: '12 Weeks',
    format: 'Classroom Studio + PC Lab',
    summary:
      'Our flagship integrated program pairing spoken and written English training with practical computer lab sessions under one schedule.',
    focusAreas: [
      'Full Spoken English & workplace writing curriculum',
      'Complete MS Office Suite & spreadsheet skills',
      'Resume creation in MS Word + email submission',
      'Weekly integrated lab-and-presentation reviews',
    ],
    practicalDrill: 'TRACK: 45 Min Speaking + 45 Min PC Lab Daily',
    visualType: 'combo',
  },
  {
    id: 'interview-presentation',
    code: 'CAR-401',
    title: 'Interview & Presentation Readiness',
    category: 'interview-prep',
    categoryLabel: 'Career & Interview',
    duration: '4 Weeks',
    format: 'Mock Panel & Deck Review',
    summary:
      'Focused finishing track for final-year students and job applicants preparing for corporate interviews and campus placements.',
    focusAreas: [
      'Crisp 60-second self-introduction & career story',
      'HR & situational interview mock rounds',
      'Group discussion structure & active listening',
      'Delivering PowerPoint decks with clear body language',
    ],
    practicalDrill: 'MOCK: Recorded Panel Q&A + Deck Delivery',
    visualType: 'interview',
  },
];

export const LEARNING_PATH_STEPS = [
  {
    step: '01',
    title: 'Skill Assessment & Batch Placement',
    description:
      'Join a free 45-minute demo and counseling session in Delhi to map your current English comfort and computer familiarity.',
    meta: 'Day 1 · Free Demo',
  },
  {
    step: '02',
    title: 'Daily Speaking Rounds & PC Lab Drills',
    description:
      'Practice speaking aloud in supportive small batches and complete real MS Office, Excel, and email tasks on dedicated systems.',
    meta: 'Weeks 1–8 · Guided Practice',
  },
  {
    step: '03',
    title: 'Mock Interviews & Workplace Readiness',
    description:
      'Polish your resume in MS Word, present slides in English, and pass realistic mock interviews before applying for roles.',
    meta: 'Final Stage · Career Ready',
  },
];

export const STUDENT_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Riya Sharma',
    role: 'B.Com Graduate',
    locality: 'Laxmi Nagar, Delhi',
    course: 'English + Computer Combo Track',
    outcome: 'Cleared Accounts Executive interview',
    quote:
      'Before joining, I knew college theory but froze during English interviews and barely used Excel formulas. Practicing both speaking and spreadsheets daily in one place made interviews feel natural, and I started my first office role last month.',
  },
  {
    id: 'rev-2',
    name: 'Aman Verma',
    role: 'Office Coordinator',
    locality: 'Karol Bagh, Delhi',
    course: 'Data & Office Productivity Essentials',
    outcome: 'Cut daily reporting time by half',
    quote:
      'The instructors never rushed past basic questions. Learning keyboard shortcuts, VLOOKUP, and clean Pivot summaries hands-on in the lab helped me handle weekly sales sheets at work without asking seniors for help.',
  },
  {
    id: 'rev-3',
    name: 'Priya Nair',
    role: 'Final-Year B.A. Student',
    locality: 'South Delhi',
    course: 'Spoken English & Confidence Building',
    outcome: 'Led college seminar presentation',
    quote:
      'I used to translate sentences in my head and stayed quiet in group discussions. Here the batch atmosphere is completely judgment-free—every student speaks daily, and my teacher corrected small grammar habits patiently.',
  },
  {
    id: 'rev-4',
    name: 'Mohit Chauhan',
    role: 'Customer Support Associate',
    locality: 'Rohini, Delhi',
    course: 'Grammar, Writing & Workplace English',
    outcome: 'Promoted to Senior Email Desk',
    quote:
      'My spoken English improved, and the email writing drills fixed recurring tense and tone mistakes. Being able to call 09910272592 and pick an evening batch after work made it possible to finish the full course.',
  },
];
