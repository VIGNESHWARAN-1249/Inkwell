import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { protect } from '../middleware/auth.js';

const router = Router();
const publicUser = user => ({ id: user._id, name: user.name, email: user.email, bio: user.bio, avatar: user.avatar });

function tokenFor(user) {
  return jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name?.trim() || !email?.trim() || !password) return res.status(400).json({ message: 'Name, email and password are required.' });
    if (password.length < 8) return res.status(400).json({ message: 'Password must contain at least 8 characters.' });
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) return res.status(409).json({ message: 'An account with this email already exists.' });
    const user = await User.create({ name: name.trim(), email: normalizedEmail, password: await bcrypt.hash(password, 12) });
    res.status(201).json({ token: tokenFor(user), user: publicUser(user) });
  } catch (error) { res.status(500).json({ message: 'Could not create account.' }); }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.trim().toLowerCase() }).select('+password');
    if (!user || !(await bcrypt.compare(password || '', user.password))) return res.status(401).json({ message: 'Invalid email or password.' });
    res.json({ token: tokenFor(user), user: publicUser(user) });
  } catch { res.status(500).json({ message: 'Could not log in.' }); }
});

router.get('/me', protect, (req, res) => res.json({ user: publicUser(req.user) }));

router.patch('/me', protect, async (req, res) => {
  const { name, bio, avatar } = req.body;
  if (name !== undefined) req.user.name = String(name).trim().slice(0, 40);
  if (bio !== undefined) req.user.bio = String(bio).slice(0, 240);
  if (avatar !== undefined) req.user.avatar = String(avatar).trim();
  await req.user.save();
  res.json({ user: publicUser(req.user) });
});

export default router;
