// ข้อมูลส่วนตัวทั้งหมดอยู่ที่ไฟล์นี้ แก้ที่เดียวแล้วเปลี่ยนทั้งเว็บ

export const site = {
  firstName: 'Baworntatt',
  lastName: 'Taeprasert',
  get name() {
    return `${this.firstName} ${this.lastName}`;
  },
  initials: 'BT',
  role: 'Full-Stack Developer',

  // คำแนะนำตัว (ข้างรูปในหน้าแรก และเป็นคำอธิบายเว็บตอนแชร์ลิงก์)
  intro:
    "I'm a third-year Computer Engineering and Digital Technology student at Chulalongkorn University. I like building web apps end to end, from the interface to the API and the database, and lately I've been building with LLMs and AI agents.",

  // คำที่วิ่งเป็นแถบใต้ชื่อ
  marquee: [
    'Full-Stack Development',
    'Frontend',
    'Backend & APIs',
    'Databases',
    'Cloud & DevOps',
    'LLM Applications',
    'AI Agents',
  ],

  // หน้า About
  aboutTitle: "Hello, I'm Baworntatt",
  about: [
    "I'm a third-year Computer Engineering and Digital Technology student at Chulalongkorn University. I enjoy building web apps end to end: the interface people use, the API behind it, and the database underneath.",
    "I've worked as a developer at Big C Supercenter, building containerized full-stack apps with Next.js, Go and PostgreSQL and connecting a local AI model through MCP. Before that I was a frontend developer at National ITMX, building Next.js interfaces and testing them with Jest.",
    "Lately I'm most interested in LLM applications and AI agents, and in how spec-driven workflows help a team ship software that holds up.",
  ],
  skills: [
    { group: 'Languages', items: ['Go', 'Java', 'JavaScript', 'TypeScript', 'Python', 'SQL', 'C++'] },
    { group: 'Frontend', items: ['React', 'Next.js', 'Tailwind CSS'] },
    { group: 'Backend', items: ['Node.js', 'Express', 'Fiber', 'FastAPI', 'REST APIs'] },
    { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'Redis'] },
    { group: 'DevOps & Testing', items: ['Docker', 'AWS', 'Git', 'CI/CD', 'GitHub Actions', 'Jest', 'Playwright'] },
    { group: 'AI', items: ['MCP', 'OpenRouter', 'AI agents', 'MediaPipe'] },
  ],

  // ช่องทางติดต่อ
  email: 'baworntatt.t@gmail.com',
  phone: '099-446-5445',
  phoneIntl: '+66994465445', // ใช้ในลิงก์โทรออก
  location: 'Pakkret, Nonthaburi 11120, Thailand', // หน้า Contact
  mapUrl: 'https://maps.google.com/maps/search/pakkret/data=!4m2!3m1!1s0x30e2836c28168d41:0xabb0fa0bacd524fe',
  resumeUrl: '/Baworntatt-Taeprasert-Resume.pdf', // ไฟล์อยู่ใน public/ อัปเดต resume ให้วางทับไฟล์ชื่อเดิม
  photo: '/me.jpg', // รูปนิสิต เช่น /me.jpg (หน้า About, สัดส่วนตั้ง 3:4 หรือ 4:5)
  socials: [
    { label: 'GitHub', href: 'https://github.com/Baworntatt9', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/baworntatt-taeprasert-359b70326', icon: 'linkedin' },
  ],
};

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/work' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];
