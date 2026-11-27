import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .max(500)
  .refine(
    (val) => val === '' || val.startsWith('/') || /^https?:\/\/.+/i.test(val),
    'Must be a valid http(s) URL or relative path starting with /'
  )
  .optional()
  .default('');

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters').max(128),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2, 'Title must be at least 2 characters').max(120),
  description: z.string().trim().min(10, 'Description must be at least 10 characters').max(2000),
  longDescription: z.string().trim().max(5000).optional().default(''),
  technologies: z
    .array(z.string().trim().min(1).max(40))
    .min(1, 'Select at least one technology')
    .max(20),
  image: optionalUrl,
  githubUrl: optionalUrl,
  liveUrl: optionalUrl,
  category: z.string().trim().min(2).max(60).default('Full Stack'),
  featured: z.boolean().optional().default(false),
});

export const projectUpdateSchema = projectSchema.partial();

export const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  subject: z.string().trim().min(2, 'Subject must be at least 2 characters').max(200),
  message: z.string().trim().min(10, 'Message must be at least 10 characters').max(4000),
  website: z.string().max(200).optional().default(''), // Honeypot field for spam bots
});

const skillItemSchema = z.object({
  name: z.string().trim().min(1).max(60),
  level: z.number().min(0).max(100),
});

const skillCategorySchema = z.object({
  category: z.string().trim().min(1).max(60),
  items: z.array(skillItemSchema).max(30),
});

const educationItemSchema = z.object({
  degree: z.string().trim().min(1).max(140),
  institution: z.string().trim().min(1).max(140),
  year: z.string().trim().min(1).max(40),
  achievements: z.array(z.string().trim().max(200)).max(15).optional().default([]),
  description: z.string().trim().max(600).optional().default(''),
});

const experienceItemSchema = z.object({
  title: z.string().trim().min(1).max(140),
  organization: z.string().trim().min(1).max(140),
  period: z.string().trim().min(1).max(60),
  type: z.enum(['Work', 'Internship', 'Workshop', 'Achievement']).default('Work'),
  description: z.string().trim().max(800).optional().default(''),
});

const certificationItemSchema = z.object({
  title: z.string().trim().min(1).max(160),
  issuer: z.string().trim().min(1).max(140),
  year: z.string().trim().min(1).max(40),
  credentialUrl: optionalUrl,
});

const highlightItemSchema = z.object({
  label: z.string().trim().min(1).max(60),
  value: z.string().trim().min(1).max(60),
});

export const portfolioUpdateSchema = z.object({
  name: z.string().trim().min(1).max(120).optional(),
  headline: z.string().trim().min(1).max(200).optional(),
  roles: z.array(z.string().trim().min(1).max(80)).max(10).optional(),
  about: z.string().trim().min(1).max(4000).optional(),
  summary: z.string().trim().max(600).optional(),
  email: z.string().trim().min(1).max(160).optional(),
  location: z.string().trim().max(120).optional(),
  availability: z.string().trim().max(120).optional(),
  skills: z.array(skillCategorySchema).max(15).optional(),
  education: z.array(educationItemSchema).max(20).optional(),
  experience: z.array(experienceItemSchema).max(30).optional(),
  certifications: z.array(certificationItemSchema).max(30).optional(),
  socialLinks: z
    .object({
      github: optionalUrl,
      linkedin: optionalUrl,
      twitter: optionalUrl,
      website: optionalUrl,
    })
    .optional(),
  resumeUrl: optionalUrl,
  profileImage: optionalUrl,
  highlights: z.array(highlightItemSchema).max(8).optional(),
});
