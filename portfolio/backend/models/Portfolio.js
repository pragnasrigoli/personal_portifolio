import mongoose from 'mongoose';

const skillItemSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    level: { type: Number, min: 0, max: 100, default: 75 },
  },
  { _id: false }
);

const skillCategorySchema = new mongoose.Schema(
  {
    category: { type: String, required: true, trim: true, maxlength: 60 },
    items: { type: [skillItemSchema], default: [] },
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true, maxlength: 140 },
    institution: { type: String, required: true, trim: true, maxlength: 140 },
    year: { type: String, required: true, trim: true, maxlength: 40 },
    achievements: { type: [String], default: [] },
    description: { type: String, trim: true, maxlength: 600, default: '' },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 140 },
    organization: { type: String, required: true, trim: true, maxlength: 140 },
    period: { type: String, required: true, trim: true, maxlength: 60 },
    type: {
      type: String,
      enum: ['Work', 'Internship', 'Workshop', 'Achievement'],
      default: 'Work',
    },
    description: { type: String, trim: true, maxlength: 800, default: '' },
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 160 },
    issuer: { type: String, required: true, trim: true, maxlength: 140 },
    year: { type: String, required: true, trim: true, maxlength: 40 },
    credentialUrl: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const highlightSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true, maxlength: 60 },
    value: { type: String, required: true, trim: true, maxlength: 60 },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    singletonKey: {
      type: String,
      default: 'primary',
      unique: true,
      immutable: true,
    },
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: 120,
    },
    headline: {
      type: String,
      required: [true, 'Headline is required'],
      trim: true,
      maxlength: 200,
    },
    roles: {
      type: [String],
      default: ['Full Stack Developer', 'Software Developer', 'Problem Solver'],
    },
    about: {
      type: String,
      required: [true, 'About text is required'],
      trim: true,
      maxlength: 4000,
    },
    summary: {
      type: String,
      trim: true,
      maxlength: 600,
      default: '',
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      maxlength: 160,
    },
    location: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '[YOUR LOCATION]',
    },
    availability: {
      type: String,
      trim: true,
      maxlength: 120,
      default: 'Open to Full-Time & Freelance Roles',
    },
    skills: {
      type: [skillCategorySchema],
      default: [],
    },
    education: {
      type: [educationSchema],
      default: [],
    },
    experience: {
      type: [experienceSchema],
      default: [],
    },
    certifications: {
      type: [certificationSchema],
      default: [],
    },
    socialLinks: {
      github: { type: String, trim: true, default: '' },
      linkedin: { type: String, trim: true, default: '' },
      twitter: { type: String, trim: true, default: '' },
      website: { type: String, trim: true, default: '' },
    },
    resumeUrl: {
      type: String,
      trim: true,
      default: '/resume.pdf',
    },
    profileImage: {
      type: String,
      trim: true,
      default: '/images/profile-placeholder.svg',
    },
    highlights: {
      type: [highlightSchema],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

const Portfolio = mongoose.model('Portfolio', portfolioSchema);

export default Portfolio;
