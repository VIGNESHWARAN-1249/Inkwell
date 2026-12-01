import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  text: { type: String, required: true, trim: true, maxlength: 1000 }
}, { timestamps: true });

const postSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, minlength: 4, maxlength: 120 },
  excerpt: { type: String, trim: true, maxlength: 240, default: '' },
  content: { type: String, required: true, minlength: 20 },
  category: { type: String, trim: true, default: 'General', maxlength: 40 },
  tags: [{ type: String, trim: true, lowercase: true }],
  coverImage: { type: String, default: '' },
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  bookmarks: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  comments: [commentSchema]
}, { timestamps: true });

postSchema.index({ title: 'text', content: 'text', tags: 'text', category: 'text' });
export default mongoose.model('Post', postSchema);
