/**
 * Course catalogue.
 *
 * `slug` values intentionally match the URLs of the old WordPress site
 * (e.g. /data-scientist-masters-program/) so existing Google rankings and backlinks keep working
 * without redirects. Facts (duration, lectures, fees, modules) come from the current vijai.info pages —
 * see README "Content to verify" before launch.
 */

export type Module = { title: string; topics: string[] };
export type Faq = { q: string; a: string };

export type Course = {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'masters' | 'specialisation';
  icon: string; // lucide icon name
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Beginner to Advanced';
  duration: string;
  durationISO: string; // ISO-8601 duration for schema.org
  lectures?: number;
  fee?: number; // INR
  seoTitle: string;
  metaDescription: string;
  keywords: string[];
  tagline: string;
  summary: string; // card text
  overview: string[];
  highlights: string[];
  modules: Module[];
  modulesNote?: string;
  tools: string[];
  audience: string[];
  careers: string[];
  faqs: Faq[];
  brochure?: string;
};

const commonFaqs = (course: string, duration: string): Faq[] => [
  {
    q: `Is the ${course} available online and offline?`,
    a: `Yes. You can attend live classes offline at our Haldwani centre (Chaudhary Complex, Canal Road, Mukhani) or join the same real-time sessions online, with one-to-one mentor discussions in both modes.`,
  },
  {
    q: `How long is the ${course}?`,
    a: `The ${course} runs for ${duration}. Batch timings are planned during your free counselling session so they fit around college or work.`,
  },
  {
    q: 'Will I get a certificate and placement support?',
    a: 'Yes. You receive a VijAI Robotics certificate of completion, along with career support that includes resume reviews, interview preparation and placement assistance.',
  },
];

export const courses: Course[] = [
  {
    slug: 'ai-engineer-masters-program',
    title: "Master's Program in AI Engineering",
    shortTitle: 'AI Engineer',
    category: 'masters',
    icon: 'cpu',
    level: 'Advanced',
    duration: '12 months',
    durationISO: 'P12M',
    lectures: 85,
    fee: 100000,
    seoTitle: "AI Engineer Master's Program in Haldwani | VijAI Robotics",
    metaDescription:
      "Become an AI Engineer with VijAI's 12-month, 85-lecture master's program in Haldwani. Mentor-led online & offline classes, capstone projects and placement assistance.",
    keywords: ['AI engineer course Haldwani', 'artificial intelligence course Uttarakhand', 'AI course Haldwani'],
    tagline: 'Our flagship program covering every layer of modern AI — from foundations to production-ready systems.',
    summary: 'Our most comprehensive program, covering every aspect of AI across 85 mentor-led lectures and capstone projects.',
    overview: [
      'The Master’s Program in AI Engineering is VijAI’s most comprehensive course, designed to cover all aspects of artificial intelligence. Over 12 months and 85 lectures you progress from programming and data foundations to designing, training and deploying intelligent systems.',
      'Learning is mentor-led and project-first. You work on real problems in a program led by a CEO who has guided 40+ capstone projects — many in Generative AI — so you graduate with both depth and a portfolio that proves it.',
    ],
    highlights: [
      '85 live, mentor-led lectures',
      'Capstone projects with real-world data',
      'Online and offline batches in Haldwani',
      'One-to-one doubt-solving with mentors',
      'Resume, interview and placement assistance',
      'VijAI Robotics certificate of completion',
    ],
    modules: [
      { title: 'Programming & data foundations', topics: ['Python for AI', 'Working with data', 'Applied statistics'] },
      { title: 'Machine learning', topics: ['Supervised & unsupervised learning', 'Model evaluation', 'Feature engineering'] },
      { title: 'Deep learning & Generative AI', topics: ['Neural network architectures', 'NLP and computer vision', 'Generative AI applications'] },
      { title: 'Capstone & career launch', topics: ['End-to-end AI capstone projects', 'Portfolio building', 'Interview preparation'] },
    ],
    modulesNote: 'A detailed, module-wise syllabus is shared during your free counselling session.',
    tools: ['Python', 'NumPy', 'Pandas', 'Scikit-Learn', 'SQL', 'ChatGPT'],
    audience: ['Graduates aiming for AI and ML engineering roles', 'Developers and analysts moving into AI', 'Ambitious students who want the most complete AI program'],
    careers: ['AI Engineer', 'Machine Learning Engineer', 'Data Scientist', 'AI Product Developer'],
    faqs: [
      {
        q: "What is the fee for the AI Engineer master's program?",
        a: 'The program fee is ₹1,00,000 for the full 12-month course. Speak to our counsellors about current offers and payment options.',
      },
      ...commonFaqs("AI Engineer master's program", '12 months (85 lectures)'),
    ],
  },
  {
    slug: 'data-scientist-masters-program',
    title: "Data Scientist Master's Program",
    shortTitle: 'Data Scientist',
    category: 'masters',
    icon: 'brain-circuit',
    level: 'Advanced',
    duration: '12 months',
    durationISO: 'P12M',
    lectures: 76,
    fee: 54000,
    seoTitle: 'Data Science Course in Haldwani (12 Months) | VijAI Robotics',
    metaDescription:
      "Join the best data science course in Haldwani. VijAI's 12-month Data Scientist Master's Program covers Python, SQL, Machine Learning, Tableau and Big Data with projects.",
    keywords: ['data science course Haldwani', 'data scientist course Uttarakhand', 'data science institute Haldwani'],
    tagline: 'Master Python, SQL, Machine Learning, Tableau and Big Data in one career-ready program.',
    summary: 'Python, SQL, Machine Learning, Tableau and Big Data Hadoop & Spark — everything a working data scientist uses.',
    overview: [
      'The Data Scientist Master’s Program is a 12-month, 76-lecture journey through the complete data science workflow: collecting and processing data, analysing and visualising it, and building machine-learning models that drive decisions.',
      'Each module is taught live by mentors and reinforced with hands-on exercises and capstone projects, so you leave with practical experience across Python, SQL, Tableau, machine learning and big data tools that employers look for.',
    ],
    highlights: [
      '76 live lectures over 12 months',
      'Five industry-standard modules in one program',
      'Hands-on exercises and capstone projects',
      'Online and offline batches in Haldwani',
      'Resume, interview and placement assistance',
      'VijAI Robotics certificate of completion',
    ],
    modules: [
      { title: 'Python for Data Science', topics: ['Python fundamentals', 'Data handling and processing with NumPy & Pandas', 'Exploratory data analysis'] },
      { title: 'SQL Training', topics: ['Relational databases', 'Querying, joins and aggregations', 'SQL for analysis'] },
      { title: 'Data Analysis & Visualization with Tableau', topics: ['Visual analytics', 'Interactive dashboards', 'Communicating insights'] },
      { title: 'Machine Learning', topics: ['Supervised and unsupervised learning', 'Feature engineering', 'Model building and evaluation'] },
      { title: 'Big Data Hadoop & Spark', topics: ['Hadoop ecosystem: HDFS, YARN, Hive', 'Spark Core and Spark SQL', 'Large-scale data processing'] },
      { title: 'Capstone projects', topics: ['End-to-end projects on real-world data', 'Portfolio and presentation'] },
    ],
    tools: ['Python', 'NumPy', 'Pandas', 'SQL', 'Tableau', 'Scikit-Learn', 'Hadoop', 'Spark'],
    audience: ['Graduates and final-year students starting a data career', 'Working professionals switching into data science', 'Analysts who want to add machine learning'],
    careers: ['Data Scientist', 'Machine Learning Engineer', 'Data Analyst', 'Business Intelligence Analyst'],
    faqs: [
      {
        q: 'What is the fee for the Data Scientist course in Haldwani?',
        a: 'The Data Scientist Master’s Program fee is ₹54,000 for the complete 12-month course. Ask our counsellors about current offers and instalment options.',
      },
      ...commonFaqs("Data Scientist master's program", '12 months (76 lectures)'),
    ],
  },
  {
    slug: 'data-analyst-masters-program',
    title: "Data Analyst Master's Program",
    shortTitle: 'Data Analyst',
    category: 'masters',
    icon: 'chart-column-big',
    level: 'Beginner to Advanced',
    duration: '12 months',
    durationISO: 'P12M',
    fee: 52000,
    seoTitle: 'Data Analyst Course in Haldwani | Excel, SQL, Power BI | VijAI',
    metaDescription:
      "Become a job-ready data analyst with VijAI's 12-month course in Haldwani: Excel, SQL, Python, statistics, Power BI, Tableau, ChatGPT for analytics and capstone projects.",
    keywords: ['data analyst course Haldwani', 'data analytics course Uttarakhand', 'Power BI course Haldwani'],
    tagline: 'Excel, SQL, Python, Power BI, Tableau and statistics — plus a career launchpad built in.',
    summary: 'Excel, SQL, Python, statistics, Power BI and Tableau, with ChatGPT for analytics and a career launchpad.',
    overview: [
      'The Data Analyst Master’s Program turns beginners into confident, job-ready analysts in 12 months. You learn to clean, analyse and visualise data with Excel, SQL and Python, back your conclusions with applied statistics, and present them through Power BI and Tableau dashboards.',
      'The program goes beyond tools: you’ll use ChatGPT to speed up analysis, complete capstone projects, follow a career launchpad strategy and learn directly from industry in a dedicated master class.',
    ],
    highlights: [
      '12 modules from Excel to machine learning',
      'ChatGPT for analytics',
      'Capstone projects for your portfolio',
      'Career launchpad strategy and industry master class',
      'Online and offline batches in Haldwani',
      'VijAI Robotics certificate of completion',
    ],
    modules: [
      { title: 'Python for Data Analytics', topics: ['Python fundamentals for analysts', 'Working with data in Python'] },
      { title: 'Data Analytics with Python', topics: ['Data cleaning and wrangling', 'Exploratory data analysis'] },
      { title: 'Applied Statistics with Python', topics: ['Descriptive and inferential statistics', 'Hypothesis testing'] },
      { title: 'SQL', topics: ['Querying relational databases', 'Joins, aggregations and reporting queries'] },
      { title: 'Business Analytics with Excel', topics: ['Formulas, lookups and pivot tables', 'Business reporting'] },
      { title: 'Power BI', topics: ['Data modelling', 'Interactive reports and dashboards'] },
      { title: 'Tableau', topics: ['Visual analytics', 'Dashboards and storytelling'] },
      { title: 'Machine Learning', topics: ['Core ML concepts for analysts', 'Predictive models'] },
      { title: 'ChatGPT for Analytics', topics: ['Using generative AI to accelerate analysis'] },
      { title: 'Capstone Projects', topics: ['End-to-end analytics projects on real data'] },
      { title: 'Career Launchpad Strategy', topics: ['Resume and portfolio', 'Interview preparation'] },
      { title: 'Industry Master Class', topics: ['Insights from working practitioners'] },
    ],
    tools: ['Excel', 'SQL', 'Python', 'Power BI', 'Tableau', 'ChatGPT'],
    audience: ['Commerce, science and arts graduates', 'Working professionals who handle reports and spreadsheets', 'Anyone starting a career in analytics — no coding required'],
    careers: ['Data Analyst', 'Business Analyst', 'MIS / Reporting Analyst', 'Power BI Developer'],
    faqs: [
      {
        q: 'What is the fee for the Data Analyst course?',
        a: 'The Data Analyst Master’s Program fee is ₹52,000 for the full 12-month course. Contact us for current offers and payment options.',
      },
      ...commonFaqs("Data Analyst master's program", '12 months'),
    ],
  },
  {
    slug: 'machine-learning-advanced-program',
    title: 'Machine Learning Advanced Program',
    shortTitle: 'Machine Learning',
    category: 'specialisation',
    icon: 'network',
    level: 'Advanced',
    duration: '3 months',
    durationISO: 'P3M',
    seoTitle: 'Machine Learning Course in Haldwani | VijAI Robotics',
    metaDescription:
      "Advance your career with VijAI's 3-month Machine Learning course in Haldwani: Scikit-Learn, ensemble methods, deep learning (CNNs, RNNs, Transformers), NLP and more.",
    keywords: ['machine learning course Haldwani', 'deep learning course Uttarakhand', 'ML training Haldwani'],
    tagline: 'From Scikit-Learn to Transformers — an in-depth, hands-on machine learning specialisation.',
    summary: 'Supervised, unsupervised and ensemble learning through to deep learning, NLP, computer vision and AutoML.',
    overview: [
      'The Machine Learning Advanced Program is an intensive 3-month specialisation for learners who want real depth. You’ll master the Python ML stack — Pandas, NumPy, Scikit-Learn and SciPy — and the supervised, unsupervised and ensemble techniques used in industry.',
      'The program then moves into advanced territory: deep learning architectures such as CNNs, RNNs, GANs and Transformers, NLP and computer vision applications, reinforcement learning, Bayesian methods, causal inference and AutoML.',
    ],
    highlights: [
      'Python ML stack: Pandas, NumPy, Scikit-Learn, SciPy',
      'Deep learning: CNNs, RNNs, GANs, Transformers',
      'NLP and computer vision applications',
      'Hands-on projects throughout',
      'Online and offline batches',
      'Certificate of completion',
    ],
    modules: [
      { title: 'The ML toolkit', topics: ['Pandas and NumPy', 'Scikit-Learn and SciPy'] },
      { title: 'Supervised learning', topics: ['Regression and classification', 'Model evaluation and tuning'] },
      { title: 'Unsupervised learning', topics: ['Clustering', 'Dimensionality reduction'] },
      { title: 'Ensemble learning & advanced algorithms', topics: ['Bagging, boosting and stacking'] },
      { title: 'Deep learning architectures', topics: ['CNNs', 'RNNs', 'GANs', 'Transformers'] },
      { title: 'NLP & computer vision', topics: ['Text and language applications', 'Image and vision applications'] },
      { title: 'Reinforcement learning', topics: ['Agents, rewards and policies'] },
      { title: 'Bayesian methods & causal inference', topics: ['Probabilistic modelling', 'Cause-and-effect analysis'] },
      { title: 'AutoML', topics: ['Automated model selection and tuning'] },
    ],
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-Learn', 'SciPy'],
    audience: ['Learners comfortable with Python basics', 'Data analysts moving into modelling', 'Engineers and graduates targeting ML roles'],
    careers: ['Machine Learning Engineer', 'Data Scientist', 'AI / ML Developer'],
    faqs: commonFaqs('Machine Learning Advanced Program', '3 months'),
  },
  {
    slug: 'python-programming',
    title: 'Python Programming Course',
    shortTitle: 'Python Programming',
    category: 'specialisation',
    icon: 'code-xml',
    level: 'Beginner to Advanced',
    duration: '2 months',
    durationISO: 'P2M',
    seoTitle: 'Python Programming Course in Haldwani | VijAI Robotics',
    metaDescription:
      "Learn Python from scratch in 2 months at VijAI, Haldwani. Data structures, functions, OOP, file & exception handling, then advanced Python. Online & offline classes.",
    keywords: ['Python course Haldwani', 'Python classes Haldwani', 'Python training Uttarakhand'],
    tagline: 'Learn the language behind AI and data science — from your first line of code to advanced Python.',
    summary: 'Go from first line of code to object-oriented and advanced Python in a focused two-month course.',
    overview: [
      'Python is the language of data science and AI, and this 2-month course is the fastest way to become fluent in it. Starting from the basics, you’ll learn data structures, control flow, functions, object-oriented programming, file handling and exception handling.',
      'With strong fundamentals in place, the course builds toward advanced Python — decorators, concurrency and algorithms — and shows how Python is used in web development and data science, preparing you for any of our advanced programs.',
    ],
    highlights: ['Beginner-friendly — no coding experience needed', 'Hands-on coding in every session', 'Object-oriented and advanced Python', 'Online and offline batches', 'Certificate of completion'],
    modules: [
      { title: 'Introduction to Python', topics: ['Setting up Python', 'Your first programs'] },
      { title: 'Python basics', topics: ['Variables, data types and operators'] },
      { title: 'Data structures', topics: ['Lists, tuples, sets and dictionaries'] },
      { title: 'Control flow', topics: ['Conditions and loops'] },
      { title: 'Functions', topics: ['Defining and reusing functions', 'Modules'] },
      { title: 'Object-oriented programming', topics: ['Classes and objects', 'Inheritance'] },
      { title: 'File handling', topics: ['Reading and writing files'] },
      { title: 'Exception handling', topics: ['Errors and robust code'] },
      { title: 'Advanced Python & applications', topics: ['Decorators and concurrency', 'Algorithms', 'Python for web development and data science'] },
    ],
    tools: ['Python'],
    audience: ['School and college students', 'Beginners with no coding background', 'Professionals preparing for data science or AI'],
    careers: ['Python Developer', 'Junior Data Analyst', 'Foundation for Data Science & AI programs'],
    faqs: commonFaqs('Python Programming course', '2 months'),
  },
  {
    slug: 'big-data-hadoop-spark-developer',
    title: 'Big Data Hadoop & Spark Developer',
    shortTitle: 'Big Data Hadoop & Spark',
    category: 'specialisation',
    icon: 'database',
    level: 'Intermediate',
    duration: '2 months',
    durationISO: 'P2M',
    seoTitle: 'Big Data Hadoop & Spark Course in Haldwani | VijAI Robotics',
    metaDescription:
      "Master Big Data in 2 months at VijAI, Haldwani: Hadoop, HDFS, YARN, MapReduce, Hive, HBase, Scala, Spark SQL, MLlib and Spark Streaming. Online & offline batches.",
    keywords: ['big data course Haldwani', 'Hadoop Spark training Uttarakhand', 'Spark developer course'],
    tagline: 'Process data at scale with the Hadoop ecosystem and Apache Spark in 12 hands-on lessons.',
    summary: 'Hadoop, HDFS, YARN, Hive, HBase, Scala and Apache Spark — the toolkit for data at scale.',
    overview: [
      'The Big Data Hadoop & Spark Developer course teaches you to store, process and analyse data at scale. Across 12 lessons you’ll work through Hadoop architecture, HDFS and YARN, data ingestion, MapReduce, Hive, Impala, Pig and HBase.',
      'You then move to Scala and Apache Spark — Spark Core, Spark SQL, MLlib and Spark Streaming — and finish with GraphX and visualisation, backed by placement assistance.',
    ],
    highlights: ['12 structured lessons', 'Full Hadoop ecosystem coverage', 'Spark Core, SQL, MLlib and Streaming', 'Placement assistance', 'Online and offline batches'],
    modules: [
      { title: 'Big Data & Hadoop architecture', topics: ['Big data concepts', 'Hadoop frameworks'] },
      { title: 'HDFS & YARN', topics: ['Distributed storage', 'Resource management'] },
      { title: 'Data ingestion', topics: ['Sqoop', 'Flume'] },
      { title: 'MapReduce', topics: ['Distributed processing'] },
      { title: 'Hive & Impala', topics: ['SQL on Hadoop'] },
      { title: 'Pig', topics: ['Data flow scripting'] },
      { title: 'HBase', topics: ['NoSQL on Hadoop'] },
      { title: 'Scala', topics: ['Functional programming for Spark'] },
      { title: 'Spark Core', topics: ['RDDs and transformations'] },
      { title: 'Spark SQL', topics: ['DataFrames and querying'] },
      { title: 'Spark MLlib', topics: ['Machine learning at scale'] },
      { title: 'Spark Streaming & GraphX', topics: ['Stream processing', 'Graph processing and visualisation'] },
    ],
    tools: ['Hadoop', 'HDFS', 'YARN', 'Hive', 'HBase', 'Scala', 'Spark'],
    audience: ['Developers and engineers working with large datasets', 'Data science learners adding big-data skills', 'Graduates targeting data engineering roles'],
    careers: ['Big Data Developer', 'Spark Developer', 'Data Engineer'],
    faqs: commonFaqs('Big Data Hadoop & Spark Developer course', '2 months'),
  },
  {
    slug: 'visualization-training',
    title: 'Data Visualization Training',
    shortTitle: 'Data Visualization',
    category: 'specialisation',
    icon: 'chart-pie',
    level: 'Beginner to Advanced',
    duration: '6 months',
    durationISO: 'P6M',
    seoTitle: 'Data Visualization Course: Tableau, Power BI | VijAI Haldwani',
    metaDescription:
      "Become a data visualization expert with VijAI's course in Haldwani: Tableau, Power BI, Matplotlib & Seaborn, dashboard design and data storytelling. Placement support.",
    keywords: ['data visualization course Haldwani', 'Tableau course Haldwani', 'Power BI training Uttarakhand'],
    tagline: 'Turn data into decisions with Tableau, Power BI and Python — and tell stories people remember.',
    summary: 'Tableau, Power BI, Matplotlib and Seaborn — dashboard design and data storytelling that drives decisions.',
    overview: [
      'Data Visualization Training teaches you to turn raw data into clear, persuasive visuals. You’ll learn visualization fundamentals, how to choose the right chart and how to prepare data, then build interactive and geospatial visualizations with Tableau, Power BI and Python libraries such as Matplotlib and Seaborn.',
      'The course culminates in dashboard design, data storytelling and visual analytics — the skills that make analysts indispensable — with placement assistance to help you land your next role.',
    ],
    highlights: ['Tableau and Power BI', 'Python: Matplotlib & Seaborn', 'Dashboard design and storytelling', 'Placement assistance', 'Online and offline batches'],
    modules: [
      { title: 'Visualization fundamentals', topics: ['Principles of visual perception'] },
      { title: 'Choosing the right chart', topics: ['Matching visuals to questions'] },
      { title: 'Data preparation', topics: ['Cleaning and shaping data for visuals'] },
      { title: 'Python visualization', topics: ['Matplotlib', 'Seaborn'] },
      { title: 'Tableau', topics: ['Worksheets, dashboards and stories'] },
      { title: 'Power BI', topics: ['Reports and interactive dashboards'] },
      { title: 'Interactive & geospatial visualization', topics: ['Filters and drill-downs', 'Maps'] },
      { title: 'Dashboard design', topics: ['Layout, hierarchy and usability'] },
      { title: 'Data storytelling & visual analytics', topics: ['Presenting insights that drive action'] },
    ],
    tools: ['Tableau', 'Power BI', 'Python', 'Matplotlib', 'Seaborn'],
    audience: ['Analysts and MIS professionals', 'Business and management students', 'Anyone who presents data'],
    careers: ['Data Visualization Specialist', 'BI Developer', 'Data Analyst'],
    faqs: commonFaqs('Data Visualization Training', '6 months'),
  },
];

export const mastersPrograms = courses.filter((c) => c.category === 'masters');
export const specialisations = courses.filter((c) => c.category === 'specialisation');
export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);

export const formatFee = (fee?: number) =>
  fee ? `₹${fee.toLocaleString('en-IN')}` : 'On enquiry';

/** Tools shown in the home-page marquee — all appear in VijAI's curricula. */
export const allTools = [
  'Python', 'SQL', 'Excel', 'Power BI', 'Tableau', 'Pandas', 'NumPy', 'Scikit-Learn',
  'SciPy', 'Matplotlib', 'Seaborn', 'Hadoop', 'Spark', 'Hive', 'Scala', 'ChatGPT',
];
