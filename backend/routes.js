const router = require('express').Router();
const { Student, Course, Enrollment } = require('./models');

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const httpError = (status, message) => Object.assign(new Error(message), { status });
const text = (v) => String(v ?? '').trim();

// Students
router.get('/students', async (req, res) => {
  const q = text(req.query.search);
  const filter = q ? { $or: [{ name: new RegExp(escapeRegex(q), 'i') }, { studentId: q }] } : {};
  res.json(await Student.find(filter).sort({ name: 1 }));
});
router.post('/students', async (req, res) => {
  const { name, studentId, phone, zip } = req.body;
  res.status(201).json(await Student.create({ name, studentId: text(studentId) || undefined, phone, zip }));
});
router.delete('/students/:studentId', async (req, res) => {
  const student = await Student.findOneAndDelete({ studentId: req.params.studentId });
  if (!student) throw httpError(404, 'Student not found');
  await Enrollment.deleteMany({ student: student._id });
  res.json({ message: `Deleted ${student.name} and their enrollments` });
});

// Courses
router.get('/courses', async (req, res) => res.json(await Course.find().sort({ courseId: 1 })));
router.post('/courses', async (req, res) => {
  const { courseId, name } = req.body;
  res.status(201).json(await Course.create({ courseId: text(courseId) || undefined, name }));
});
router.delete('/courses/:courseId', async (req, res) => {
  const course = await Course.findOneAndDelete({ courseId: req.params.courseId });
  if (!course) throw httpError(404, 'Course not found');
  await Enrollment.deleteMany({ course: course._id });
  res.json({ message: `Deleted ${course.courseId} and its enrollments` });
});

// Enrollments
router.post('/enrollments', async (req, res) => {
  const studentId = text(req.body.studentId), courseId = text(req.body.courseId);
  if (!studentId || !courseId) throw httpError(400, 'Select a student and a course');
  const [student, course] = await Promise.all([Student.findOne({ studentId }), Course.findOne({ courseId })]);
  if (!student) throw httpError(404, 'Student not found');
  if (!course) throw httpError(404, 'Course not found');
  await Enrollment.create({ student: student._id, course: course._id });
  res.status(201).json({ message: `Enrolled ${student.name} in ${course.courseId}` });
});
router.get('/enrollments', async (req, res) => {
  const courseId = text(req.query.courseId);
  if (!courseId) throw httpError(400, 'courseId is required');
  const course = await Course.findOne({ courseId });
  if (!course) throw httpError(404, 'Course not found');
  const list = await Enrollment.find({ course: course._id }).populate('student');
  res.json(list.map((e) => e.student).filter(Boolean).sort((a, b) => a.name.localeCompare(b.name)));
});

module.exports = router;
