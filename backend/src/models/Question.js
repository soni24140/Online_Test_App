import mongoose from 'mongoose';
const schema = new mongoose.Schema({ question: { type: String, required: true, trim: true }, options: { type: [String], validate: v => v.length === 4 }, correctAnswer: { type: Number, min: 0, max: 3, required: true }, subject: { type: String, default: 'DSA', trim: true } }, { timestamps: true });
export default mongoose.model('Question', schema);
