import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob, file } from 'astro/loaders';

// ผลงาน: 1 ไฟล์ markdown ต่อ 1 โปรเจกต์ ใน src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(), // 1 ประโยค บอกว่างานนี้คืออะไร
    contribution: z.string().optional(), // ส่วนที่เราทำเอง เช่น "I built the API and..."
    label: z.string().optional(), // ป้ายบนการ์ด เช่น "Industry work", "Hackathon"
    course: z.string().optional(), // ชื่อวิชา ถ้าเป็นงานในมหาลัย เช่น "Embedded System"
    categories: z.array(z.string()).default([]), // ใช้กรองในหน้า Projects
    year: z.string().optional(),
    stack: z.array(z.string()).default([]),
    cover: z.string().optional(), // path ใน public/ เช่น /projects/abc/cover.webp
    coverFit: z.enum(['cover', 'contain']).default('cover'), // contain = แสดงทั้งรูป (เหมาะกับ diagram)
    repo: z.string().optional(),
    demo: z.string().optional(),
    links: z.array(z.object({ label: z.string(), href: z.string() })).default([]), // ลิงก์อื่นๆ เช่น Figma, เอกสาร, วิดีโอ
    featured: z.boolean().default(false), // true = ขึ้น Featured Projects
    order: z.number().default(99), // เลขน้อยขึ้นก่อน
  }),
});

// My Journey: งาน, ฝึกงาน, การศึกษา, โครงการต่างๆ
const journey = defineCollection({
  loader: file('src/content/journey.json'),
  schema: z.object({
    id: z.string(),
    start: z.string(), // "2026-08" ใช้เรียงลำดับ (ใหม่ขึ้นก่อน)
    period: z.string(), // ข้อความที่แสดง เช่น "Aug 2026 – Present"
    title: z.string(),
    org: z.string(),
    logo: z.string().optional(),
    logoSquare: z.boolean().default(false), // true = โลโก้สี่เหลี่ยมจัตุรัส แสดงเต็มกล่องไม่มีขอบขาว
    description: z.string(),
    link: z.object({ label: z.string(), href: z.string() }).optional(),
  }),
});

// Hackathon และกิจกรรม
const activities = defineCollection({
  loader: file('src/content/activities.json'),
  schema: z.object({
    id: z.string(),
    date: z.string(), // "2026-11"
    type: z.string(), // Hackathon, Competition, Workshop ...
    title: z.string(),
    organizer: z.string(),
    result: z.string().optional(), // "1st Place", "Finalist"
    description: z.string(),
    image: z.string().optional(),
    certificate: z.string().optional(), // รูป certificate ของงานนี้
    link: z.string().optional(),
    project: z.string().optional(), // slug ของผลงานที่เกี่ยวข้อง
  }),
});

const certificates = defineCollection({
  loader: file('src/content/certificates.json'),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    issuer: z.string(),
    date: z.string(),
    credentialUrl: z.string().optional(),
    image: z.string().optional(),
    skills: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, journey, activities, certificates };
