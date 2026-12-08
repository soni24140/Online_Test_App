import jwt from 'jsonwebtoken';
import User from '../models/User.js';
export async function requireAuth(req, res, next) { try { const token = req.cookies.token; if (!token) return res.status(401).json({ message: 'Please log in to continue' }); const decoded = jwt.verify(token, process.env.JWT_SECRET); req.user = await User.findById(decoded.id); if (!req.user) return res.status(401).json({ message: 'Session expired' }); next(); } catch { res.status(401).json({ message: 'Invalid or expired session' }); } }
export function requireAdmin(req, res, next) { if (req.user?.role !== 'admin') return res.status(403).json({ message: 'Admin access required' }); next(); }
