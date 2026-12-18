const mongoose = require('mongoose');

const APPLICATION_STATUSES = [
  'Applied',
  'Screening',
  'Interviewing',
  'Offer',
  'Rejected',
  'Withdrawn',
];

const WORK_MODES = ['Remote', 'Hybrid', 'On-site'];
const PRIORITIES = ['Low', 'Medium', 'High'];

const applicationSchema = new mongoose.Schema(
  {
    company: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
      minlength: [1, 'Company name cannot be empty'],
      maxlength: [120, 'Company name cannot exceed 120 characters'],
    },
    role: {
      type: String,
      required: [true, 'Role or position title is required'],
      trim: true,
      minlength: [1, 'Role title cannot be empty'],
      maxlength: [120, 'Role title cannot exceed 120 characters'],
    },
    location: {
      type: String,
      trim: true,
      maxlength: [120, 'Location cannot exceed 120 characters'],
      default: 'Remote',
    },
    workMode: {
      type: String,
      enum: {
        values: WORK_MODES,
        message: `Work mode must be one of: ${WORK_MODES.join(', ')}`,
      },
      default: 'Remote',
    },
    status: {
      type: String,
      enum: {
        values: APPLICATION_STATUSES,
        message: `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`,
      },
      default: 'Applied',
    },
    appliedDate: {
      type: Date,
      required: [true, 'Applied date is required'],
      default: Date.now,
    },
    deadline: {
      type: Date,
      default: null,
    },
    stipend: {
      type: String,
      trim: true,
      maxlength: [80, 'Stipend/compensation cannot exceed 80 characters'],
      default: '',
    },
    jobUrl: {
      type: String,
      trim: true,
      maxlength: [500, 'Job URL cannot exceed 500 characters'],
      default: '',
      validate: {
        validator: function (value) {
          if (!value) return true;
          try {
            const parsed = new URL(value);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:';
          } catch {
            return false;
          }
        },
        message: 'Job URL must be a valid http:// or https:// URL',
      },
    },
    contactEmail: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: [150, 'Contact email cannot exceed 150 characters'],
      default: '',
      validate: {
        validator: function (value) {
          if (!value) return true;
          return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
        },
        message: 'Please provide a valid contact email address',
      },
    },
    priority: {
      type: String,
      enum: {
        values: PRIORITIES,
        message: `Priority must be one of: ${PRIORITIES.join(', ')}`,
      },
      default: 'Medium',
    },
    notes: {
      type: String,
      trim: true,
      maxlength: [2000, 'Notes cannot exceed 2000 characters'],
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index({ status: 1, appliedDate: -1 });
applicationSchema.index({ company: 1, role: 1 });

const Application = mongoose.model('Application', applicationSchema);

module.exports = {
  Application,
  APPLICATION_STATUSES,
  WORK_MODES,
  PRIORITIES,
};
