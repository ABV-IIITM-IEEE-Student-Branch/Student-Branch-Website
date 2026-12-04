// All site copy lives here so the branch team can update it without touching components.
// Values marked TODO are placeholders — replace them with the branch's real numbers / links.

export const branch = {
  name: 'IEEE Student Branch',
  institute: 'ABV-IIITM Gwalior',
  instituteFull: 'Atal Bihari Vajpayee Indian Institute of Information Technology and Management, Gwalior',
  section: 'IEEE Madhya Pradesh Section',
  region: 'IEEE Region 10 (Asia-Pacific)',
  email: 'ieee@iiitm.ac.in', // TODO: confirm branch email
  address: 'ABV-IIITM Campus, Morena Link Road, Gwalior, MP 474015',
}

export const navLinks = [
  { label: '~/home', href: '#top' },
  { label: '#roadmap', href: '#roadmap' },
  { label: '!events', href: '#events' },
  { label: '@societies', href: '#societies' },
  { label: '$projects', href: '#projects' },
  { label: '*join', href: '#join' },
]

export const tickerItems = [
  'IEEE STUDENT BRANCH // ABV-IIITM GWALIOR',
  'IATMSI-2027 // 20–22 MAY 2027 // CALL FOR PAPERS OPEN',
  'WORKSHOPS • HACKATHONS • RESEARCH • MENTORSHIP',
  'OPEN TO ALL BRANCHES & YEARS',
]

// TODO: replace with real branch statistics
export const stats = [
  { value: '300+', label: 'Student Members', tag: 'BRANCH_ACTIVE', tagClass: 'bg-fest-sand text-fest-coral', valueClass: 'text-fest-dark' },
  { value: '04', label: 'Tech Societies', tag: 'CS • RAS • PES • WIE', tagClass: 'bg-fest-mint text-fest-dark', valueClass: 'text-fest-coral' },
  { value: '25+', label: 'Events / Year', tag: 'WORKSHOPS & TALKS', tagClass: 'bg-fest-yellow text-fest-dark', valueClass: 'text-fest-dark' },
  { value: 'R10', label: 'IEEE Region', tag: 'MP SECTION', tagClass: 'bg-fest-dark text-white', valueClass: 'text-fest-blue' },
]

export const steps = [
  {
    title: 'Become a Member',
    body: 'Sign up as an IEEE Student Member and link yourself to the ABV-IIITM Student Branch to unlock IEEE Xplore and member benefits.',
    cmd: '> get_membership()',
    badge: 'bg-fest-yellow',
    cmdClass: 'text-fest-coral',
  },
  {
    title: 'Join a Society',
    body: 'Pick your technical squad: Computer Society, Robotics & Automation, Power & Energy, or Women in Engineering.',
    cmd: '> choose_society()',
    badge: 'bg-fest-mint',
    cmdClass: 'text-fest-blue',
  },
  {
    title: 'Build & Ship',
    body: 'Work on open-source projects, hardware labs, research papers, and hackathon challenges with your peers.',
    cmd: '> git_push_origin()',
    badge: 'bg-fest-coral text-white',
    cmdClass: 'text-fest-purple',
  },
  {
    title: 'Grow & Lead',
    body: 'Present at conferences, earn certificates, get mentored by faculty and alumni, and lead branch initiatives.',
    cmd: '> level_up()',
    badge: 'bg-fest-cyan',
    cmdClass: 'text-fest-coral',
  },
]

export const featuredEvent = {
  tags: ['IATMSI-2027', 'IEEE CONFERENCE // ABV-IIITM GWALIOR'],
  date: '20 – 22 MAY 2027',
  startsAt: '2027-05-20T09:00:00+05:30',
  venue: 'ABV-IIITM, Gwalior',
  title: 'IATMSI-2027: Interdisciplinary Approaches in Technology & Management for Social Innovation',
  body: 'The IEEE International Conference hosted at ABV-IIITM Gwalior brings together researchers, industry and students across green technology, clean energy, electric vehicles, sustainable manufacturing and the circular economy.',
  topics: ['#GreenTechnology', '#CleanEnergy', '#ElectricVehicles', '#CircularEconomy'],
  url: 'https://iatmsi.iiitm.ac.in/',
  cardTitle: 'SUBMIT YOUR PAPER',
  cardBody: 'Student authors are welcome. Check the conference site for tracks, deadlines, templates and registration.',
  cta: 'VISIT IATMSI-2027',
}

// TODO: replace member counts with real numbers
export const societies = [
  {
    chapter: 'IEEE CS CHAPTER',
    name: 'Computer Society',
    icon: 'terminal',
    body: 'Algorithms, systems, web & app development, machine learning, and open-source software engineering practice.',
    members: '120+ MEMBERS',
    header: 'bg-fest-cyan',
    hover: 'group-hover:bg-fest-cyan',
  },
  {
    chapter: 'IEEE RAS CHAPTER',
    name: 'Robotics & Automation',
    icon: 'precision_manufacturing',
    body: 'Autonomous rovers, ROS2, embedded control, computer vision, and drone kinematics labs.',
    members: '80+ MEMBERS',
    header: 'bg-fest-coral text-white',
    hover: 'group-hover:bg-fest-coral group-hover:text-white',
  },
  {
    chapter: 'IEEE PES CHAPTER',
    name: 'Power & Energy',
    icon: 'bolt',
    body: 'Smart grids, power electronics, renewable energy systems, battery storage, and electric mobility.',
    members: '60+ MEMBERS',
    header: 'bg-fest-yellow',
    hover: 'group-hover:bg-fest-yellow',
  },
  {
    chapter: 'IEEE AFFINITY GROUP',
    name: 'Women in Eng. (WIE)',
    icon: 'groups',
    body: 'Fostering diversity in STEM through leadership sessions, mentorship circles, and technical fellowships.',
    members: '90+ MEMBERS',
    header: 'bg-fest-mint',
    hover: 'group-hover:bg-fest-mint',
  },
]

// TODO: replace with the branch's actual projects and repo links
export const projects = [
  {
    repo: 'ieee-sb / campus-connect',
    status: 'LIVE',
    statusClass: 'bg-fest-mint',
    title: 'Campus Connect',
    body: 'A student-built portal for club announcements, event RSVPs and certificate verification across the institute.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    commits: '140 commits',
    link: { label: 'View Repo →', href: '#' },
  },
  {
    repo: 'ieee-sb / solar-telemetry',
    status: 'IN PROGRESS',
    statusClass: 'bg-fest-yellow',
    title: 'Solar Telemetry',
    body: 'Low-cost sensor nodes that log power output and efficiency of rooftop solar panels in real time.',
    stack: ['ESP32', 'MQTT', 'Python'],
    commits: '85 commits',
    link: { label: 'View Telemetry →', href: '#' },
  },
  {
    repo: 'ieee-sb / rover-nav',
    status: 'V0.9-BETA',
    statusClass: 'bg-fest-cyan',
    title: 'Autonomous Rover Nav',
    body: 'SLAM-based navigation stack for a small indoor rover, built by the RAS chapter for inter-college challenges.',
    stack: ['ROS2', 'C++', 'LiDAR'],
    commits: '210 commits',
    link: { label: 'Clone Repo →', href: '#' },
  },
]

export const perks = [
  { text: 'Access to IEEE Xplore digital library papers and technical standards', color: 'text-fest-mint' },
  { text: 'Student travel grants and discounted registration at IEEE conferences', color: 'text-fest-cyan' },
  { text: 'Scholarships, competitions, certificates, and a global professional network', color: 'text-fest-yellow' },
]

export const footerLinks = {
  global: [
    { label: 'IEEE.org', href: 'https://www.ieee.org' },
    { label: 'IEEE Xplore Library', href: 'https://ieeexplore.ieee.org' },
    { label: 'IATMSI-2027', href: 'https://iatmsi.iiitm.ac.in/' },
    { label: 'ABV-IIITM Gwalior', href: 'https://www.iiitm.ac.in' },
  ],
}
