import { Router } from 'express'; import mongoose from 'mongoose'; import Question from '../models/Question.js'; import { requireAuth, requireAdmin } from '../middleware/auth.js'; import { asyncHandler } from '../utils/async.js';
const router = Router();

// Students only need subjects to choose a test. Keep the question bank itself admin-only.
router.get('/subjects', requireAuth, asyncHandler(async (_req, res) => {
  res.json(await Question.distinct('subject'));
}));

router.use(requireAuth, requireAdmin);
router.get('/', asyncHandler(async (req, res) => res.json(await Question.find(req.query.subject ? { subject: req.query.subject } : {}).sort({ createdAt: 1 }))));

const valid = body => body && typeof body.question === 'string' && body.question.trim().length >= 4 && Array.isArray(body.options) && body.options.length === 4 && body.options.every(x => typeof x === 'string' && x.trim()) && Number.isInteger(body.correctAnswer) && body.correctAnswer >= 0 && body.correctAnswer <= 3 && typeof body.subject === 'string' && body.subject.trim();
const questionData = body => ({ question: body.question.trim(), options: body.options.map(option => option.trim()), correctAnswer: body.correctAnswer, subject: body.subject.trim() });
const invalidMessage = 'Provide a question, four non-empty options, a correct option index (0–3), and a subject.';

router.post('/', asyncHandler(async (req, res) => {
  if (!valid(req.body)) return res.status(400).json({ message: invalidMessage });
  res.status(201).json(await Question.create(questionData(req.body)));
}));
router.put('/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid question id' });
  if (!valid(req.body)) return res.status(400).json({ message: invalidMessage });
  const q = await Question.findByIdAndUpdate(req.params.id, questionData(req.body), { new: true, runValidators: true });
  if (!q) return res.status(404).json({ message: 'Question not found' });
  res.json(q);
}));
router.delete('/:id', asyncHandler(async (req, res) => {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: 'Invalid question id' });
  const q = await Question.findByIdAndDelete(req.params.id);
  if (!q) return res.status(404).json({ message: 'Question not found' });
  res.json({ message: 'Question deleted' });
}));
export default router;
