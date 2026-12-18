const mongoose = require('mongoose');
const {
  Application,
  APPLICATION_STATUSES,
  WORK_MODES,
  PRIORITIES,
} = require('../models/Application');

const ALLOWED_FIELDS = [
  'company',
  'role',
  'location',
  'workMode',
  'status',
  'appliedDate',
  'deadline',
  'stipend',
  'jobUrl',
  'contactEmail',
  'priority',
  'notes',
];

function createHttpError(statusCode, message) {
  const err = new Error(message);
  err.statusCode = statusCode;
  return err;
}

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function ensureValidObjectId(id) {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    throw createHttpError(400, 'Invalid application ID');
  }
}

/**
 * Extract and normalize whitelisted application fields from request body.
 */
function sanitizeApplicationPayload(body, { isUpdate = false } = {}) {
  const payload = {};

  for (const field of ALLOWED_FIELDS) {
    if (!(field in body)) continue;
    const rawValue = body[field];

    if (field === 'appliedDate') {
      if (rawValue === '' || rawValue === null) {
        if (!isUpdate) continue;
        throw createHttpError(400, 'Applied date cannot be empty');
      }
      const parsed = new Date(rawValue);
      if (Number.isNaN(parsed.getTime())) {
        throw createHttpError(400, 'Applied date must be a valid date');
      }
      payload.appliedDate = parsed;
      continue;
    }

    if (field === 'deadline') {
      if (rawValue === '' || rawValue === null) {
        payload.deadline = null;
        continue;
      }
      const parsed = new Date(rawValue);
      if (Number.isNaN(parsed.getTime())) {
        throw createHttpError(400, 'Deadline must be a valid date');
      }
      payload.deadline = parsed;
      continue;
    }

    if (typeof rawValue === 'string') {
      payload[field] = rawValue.trim();
    } else {
      payload[field] = rawValue;
    }
  }

  return payload;
}

/**
 * GET /api/applications
 * Supports search, status, workMode, priority, and sort query params.
 */
async function getApplications(req, res) {
  const { search = '', status = '', workMode = '', priority = '', sort = 'newest' } = req.query;

  const filter = {};

  if (status && status !== 'All') {
    if (!APPLICATION_STATUSES.includes(status)) {
      throw createHttpError(400, `Invalid status filter: ${status}`);
    }
    filter.status = status;
  }

  if (workMode && workMode !== 'All') {
    if (!WORK_MODES.includes(workMode)) {
      throw createHttpError(400, `Invalid work mode filter: ${workMode}`);
    }
    filter.workMode = workMode;
  }

  if (priority && priority !== 'All') {
    if (!PRIORITIES.includes(priority)) {
      throw createHttpError(400, `Invalid priority filter: ${priority}`);
    }
    filter.priority = priority;
  }

  const trimmedSearch = String(search).trim();
  if (trimmedSearch) {
    const regex = new RegExp(escapeRegex(trimmedSearch), 'i');
    filter.$or = [
      { company: regex },
      { role: regex },
      { location: regex },
      { notes: regex },
    ];
  }

  const sortMap = {
    newest: { appliedDate: -1, createdAt: -1 },
    oldest: { appliedDate: 1, createdAt: 1 },
    company: { company: 1, appliedDate: -1 },
    deadline: { deadline: 1, appliedDate: -1 },
    updated: { updatedAt: -1 },
  };
  const sortOption = sortMap[sort] || sortMap.newest;

  const applications = await Application.find(filter).sort(sortOption).lean();

  res.status(200).json({
    success: true,
    count: applications.length,
    data: applications,
  });
}

/**
 * GET /api/applications/stats
 * Aggregated dashboard statistics for internship applications.
 */
async function getStats(_req, res) {
  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const [statusCounts, total, recentApplications, upcomingDeadlines] = await Promise.all([
    Application.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]),
    Application.countDocuments(),
    Application.find().sort({ appliedDate: -1, createdAt: -1 }).limit(5).lean(),
    Application.find({
      deadline: { $gte: startOfToday },
      status: { $in: ['Applied', 'Screening', 'Interviewing'] },
    })
      .sort({ deadline: 1 })
      .limit(5)
      .lean(),
  ]);

  const byStatus = APPLICATION_STATUSES.reduce((acc, status) => {
    acc[status] = 0;
    return acc;
  }, {});

  for (const item of statusCounts) {
    if (item._id in byStatus) {
      byStatus[item._id] = item.count;
    }
  }

  const activeCount = byStatus.Applied + byStatus.Screening + byStatus.Interviewing;
  const interviewingOrFurther = byStatus.Screening + byStatus.Interviewing + byStatus.Offer;
  const responseRate = total > 0 ? Math.round((interviewingOrFurther / total) * 100) : 0;
  const offerRate = total > 0 ? Math.round((byStatus.Offer / total) * 100) : 0;

  res.status(200).json({
    success: true,
    data: {
      total,
      activeCount,
      responseRate,
      offerRate,
      byStatus,
      recentApplications,
      upcomingDeadlines,
    },
  });
}

/**
 * GET /api/applications/:id
 */
async function getApplicationById(req, res) {
  const { id } = req.params;
  ensureValidObjectId(id);

  const application = await Application.findById(id).lean();
  if (!application) {
    throw createHttpError(404, 'Internship application not found');
  }

  res.status(200).json({
    success: true,
    data: application,
  });
}

/**
 * POST /api/applications
 */
async function createApplication(req, res) {
  if (!req.body || typeof req.body !== 'object') {
    throw createHttpError(400, 'Request body is required');
  }

  const payload = sanitizeApplicationPayload(req.body, { isUpdate: false });
  const application = await Application.create(payload);

  res.status(201).json({
    success: true,
    message: 'Internship application added successfully',
    data: application,
  });
}

/**
 * PUT /api/applications/:id
 */
async function updateApplication(req, res) {
  const { id } = req.params;
  ensureValidObjectId(id);

  if (!req.body || typeof req.body !== 'object') {
    throw createHttpError(400, 'Request body is required');
  }

  const payload = sanitizeApplicationPayload(req.body, { isUpdate: true });
  if (Object.keys(payload).length === 0) {
    throw createHttpError(400, 'No valid fields provided for update');
  }

  const application = await Application.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (!application) {
    throw createHttpError(404, 'Internship application not found');
  }

  res.status(200).json({
    success: true,
    message: 'Internship application updated successfully',
    data: application,
  });
}

/**
 * PATCH /api/applications/:id/status
 */
async function updateApplicationStatus(req, res) {
  const { id } = req.params;
  ensureValidObjectId(id);

  const { status } = req.body || {};
  if (!status || !APPLICATION_STATUSES.includes(status)) {
    throw createHttpError(
      400,
      `Status must be one of: ${APPLICATION_STATUSES.join(', ')}`
    );
  }

  const application = await Application.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  );

  if (!application) {
    throw createHttpError(404, 'Internship application not found');
  }

  res.status(200).json({
    success: true,
    message: `Status updated to ${status}`,
    data: application,
  });
}

/**
 * DELETE /api/applications/:id
 */
async function deleteApplication(req, res) {
  const { id } = req.params;
  ensureValidObjectId(id);

  const deleted = await Application.findByIdAndDelete(id);
  if (!deleted) {
    throw createHttpError(404, 'Internship application not found');
  }

  res.status(200).json({
    success: true,
    message: 'Internship application deleted successfully',
    data: { id: deleted._id },
  });
}

module.exports = {
  getApplications,
  getStats,
  getApplicationById,
  createApplication,
  updateApplication,
  updateApplicationStatus,
  deleteApplication,
};
