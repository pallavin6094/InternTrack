const dotenv = require('dotenv');
const mongoose = require('mongoose');
const connectDB = require('./config/db');
const { Application } = require('./models/Application');

dotenv.config();

function daysFromNow(offsetDays) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return date;
}

const SAMPLE_APPLICATIONS = [
  {
    company: 'Stripe',
    role: 'Software Engineering Intern',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    status: 'Interviewing',
    priority: 'High',
    appliedDate: daysFromNow(-12),
    deadline: daysFromNow(2),
    stipend: '₹80,000/mo',
    jobUrl: 'https://stripe.com/jobs/university',
    contactEmail: 'university-recruiting@stripe.com',
    notes: 'Completed online assessment; technical system-design & coding round scheduled.',
  },
  {
    company: 'Razorpay',
    role: 'Full Stack Developer Intern',
    location: 'Bengaluru, India',
    workMode: 'On-site',
    status: 'Offer',
    priority: 'High',
    appliedDate: daysFromNow(-24),
    deadline: daysFromNow(5),
    stipend: '₹50,000/mo',
    jobUrl: 'https://razorpay.com/jobs/',
    contactEmail: 'campus@razorpay.com',
    notes: 'Received verbal offer after 2 technical rounds + hiring manager chat.',
  },
  {
    company: 'Atlassian',
    role: 'Backend Engineering Intern',
    location: 'Remote',
    workMode: 'Remote',
    status: 'Screening',
    priority: 'High',
    appliedDate: daysFromNow(-7),
    deadline: daysFromNow(4),
    stipend: '₹75,000/mo',
    jobUrl: 'https://www.atlassian.com/company/careers/students',
    contactEmail: 'earlycareers@atlassian.com',
    notes: 'Passed HackerRank OA; recruiter screening call lined up this week.',
  },
  {
    company: 'Postman',
    role: 'API Platform Engineering Intern',
    location: 'Bengaluru, India',
    workMode: 'Hybrid',
    status: 'Applied',
    priority: 'Medium',
    appliedDate: daysFromNow(-3),
    deadline: daysFromNow(9),
    stipend: '₹45,000/mo',
    jobUrl: 'https://www.postman.com/company/careers/',
    contactEmail: '',
    notes: 'Applied with employee referral; highlighted REST API & Node.js projects.',
  },
  {
    company: 'Zepto',
    role: 'Frontend Engineering Intern',
    location: 'Mumbai, India',
    workMode: 'On-site',
    status: 'Interviewing',
    priority: 'High',
    appliedDate: daysFromNow(-10),
    deadline: daysFromNow(1),
    stipend: '₹40,000/mo',
    jobUrl: 'https://www.zeptonow.com/careers',
    contactEmail: 'talent@zeptonow.com',
    notes: 'React machine-coding round tomorrow; revise state management and debouncing.',
  },
  {
    company: 'Figma',
    role: 'Product Engineering Intern',
    location: 'Remote',
    workMode: 'Remote',
    status: 'Applied',
    priority: 'Medium',
    appliedDate: daysFromNow(-2),
    deadline: daysFromNow(14),
    stipend: '$55/hr',
    jobUrl: 'https://www.figma.com/careers/',
    contactEmail: '',
    notes: 'Submitted portfolio and interactive UI project links.',
  },
  {
    company: 'Swiggy',
    role: 'Data & Backend Intern',
    location: 'Hyderabad, India',
    workMode: 'Hybrid',
    status: 'Rejected',
    priority: 'Low',
    appliedDate: daysFromNow(-30),
    deadline: null,
    stipend: '₹35,000/mo',
    jobUrl: 'https://careers.swiggy.com/',
    contactEmail: '',
    notes: 'Did not advance past final DSA round; review graph traversal problems.',
  },
  {
    company: 'Linear',
    role: 'Product Engineer Intern',
    location: 'Remote',
    workMode: 'Remote',
    status: 'Screening',
    priority: 'High',
    appliedDate: daysFromNow(-6),
    deadline: daysFromNow(6),
    stipend: '$50/hr',
    jobUrl: 'https://linear.app/careers',
    contactEmail: 'hiring@linear.app',
    notes: 'Take-home UI assignment submitted; awaiting engineering review.',
  },
  {
    company: 'CRED',
    role: 'Node.js & MongoDB Intern',
    location: 'Bengaluru, India',
    workMode: 'On-site',
    status: 'Applied',
    priority: 'Medium',
    appliedDate: daysFromNow(-1),
    deadline: daysFromNow(11),
    stipend: '₹55,000/mo',
    jobUrl: 'https://careers.cred.club/',
    contactEmail: '',
    notes: 'Applied via career portal with MERN stack project showcase.',
  },
  {
    company: 'Freshworks',
    role: 'Software Developer Intern',
    location: 'Chennai, India',
    workMode: 'Hybrid',
    status: 'Withdrawn',
    priority: 'Low',
    appliedDate: daysFromNow(-20),
    deadline: null,
    stipend: '₹30,000/mo',
    jobUrl: 'https://www.freshworks.com/company/careers/',
    contactEmail: '',
    notes: 'Withdrew application to focus on top-priority offers.',
  },
];

async function seedApplications() {
  await connectDB();

  let insertedCount = 0;
  let skippedCount = 0;

  for (const item of SAMPLE_APPLICATIONS) {
    const existing = await Application.findOne({
      company: item.company,
      role: item.role,
    }).lean();

    if (existing) {
      skippedCount += 1;
      continue;
    }

    await Application.create(item);
    insertedCount += 1;
  }

  console.log(
    `Seed complete: inserted ${insertedCount} application(s), skipped ${skippedCount} existing.`
  );
  await mongoose.disconnect();
}

seedApplications().catch(async (error) => {
  console.error('Failed to seed applications:', error.message);
  await mongoose.disconnect();
  process.exit(1);
});
