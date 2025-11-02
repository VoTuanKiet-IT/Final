
import Comment from './comment.model.js';
import Post from './post.model.js';
import Saved from './saved.model.js';
import Star from './star.model.js';
import User from './user.model.js';
import ViewHistory from './viewhistory.model.js'; 

// 2. TẬP HỢP CÁC MODEL VÀO MỘT ĐỐI TƯỢNG (OBJECT)
const models = {
  Comment,
  Post,
  Saved,
  Star,
  User,
  ViewHistory,
};
// 3. XUẤT KHẨU (EXPORT) ĐỐI TƯỢNG MODELS

export default models;