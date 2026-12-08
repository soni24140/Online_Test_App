import mongoose from 'mongoose';
const itemSchema = new mongoose.Schema({ questionId: mongoose.Schema.Types.ObjectId, question: String, options: [String], correctAnswer: Number, selectedAnswer: { type: Number, default: null }, isCorrect: { type: Boolean, default: false } }, { _id: false });
const schema = new mongoose.Schema({ user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }, subject: { type: String, default: 'DSA' }, questions: [itemSchema], score: { type: Number, default: null }, totalQuestions: Number, startedAt: Date, deadline: Date, submittedAt: Date, status: { type: String, enum: ['in-progress', 'submitted'], default: 'in-progress' }, timeTaken: Number }, { timestamps: true });
export default mongoose.model('Attempt', schema);
