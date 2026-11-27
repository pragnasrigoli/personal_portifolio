import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
      trim: true,
      minlength: [2, 'Project title must be at least 2 characters'],
      maxlength: [120, 'Project title cannot exceed 120 characters'],
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      minlength: [10, 'Description must be at least 10 characters'],
      maxlength: [2000, 'Description cannot exceed 2000 characters'],
    },
    longDescription: {
      type: String,
      trim: true,
      maxlength: [5000, 'Detailed description cannot exceed 5000 characters'],
      default: '',
    },
    technologies: {
      type: [String],
      required: [true, 'At least one technology is required'],
      validate: {
        validator: (arr) => Array.isArray(arr) && arr.length > 0,
        message: 'At least one technology is required',
      },
    },
    image: {
      type: String,
      trim: true,
      default: '/images/project-1.svg',
    },
    githubUrl: {
      type: String,
      trim: true,
      default: '',
    },
    liveUrl: {
      type: String,
      trim: true,
      default: '',
    },
    category: {
      type: String,
      trim: true,
      required: [true, 'Category is required'],
      default: 'Full Stack',
      maxlength: [60, 'Category cannot exceed 60 characters'],
    },
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

projectSchema.index({ title: 'text', description: 'text', technologies: 'text', category: 'text' });

const Project = mongoose.model('Project', projectSchema);

export default Project;
