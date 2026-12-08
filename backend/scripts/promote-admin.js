import 'dotenv/config';
import mongoose from 'mongoose';
import User from '../src/models/User.js';

const email = String(process.argv[2] || '').trim().toLowerCase();
if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
  console.error('Usage: npm run admin:promote -- user@example.com');
  process.exit(1);
}
if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is required');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI);
  const user = await User.findOneAndUpdate({ email }, { $set: { role: 'admin' } }, { new: true });
  if (!user) {
    console.error(`No account found for ${email}. Create the account first, then run this command.`);
    process.exitCode = 1;
  } else {
    console.log(`Admin access enabled for ${user.email}.`);
  }
} finally {
  await mongoose.disconnect();
}
