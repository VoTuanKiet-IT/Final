import Post from "../models/post.model.js";

/**
 * postController – CRUD cơ bản cho post
 * Bao gồm:
 *   - getAllPosts
 *   - getBlogById
 *   - createPost
 *   - updatePost
 *   - deletePost
 */

  // [GET] /posts
export const getAllPosts = async (req, res) => {
  try {
    const { q } = req.query; // tìm theo tên
    const filter = q ? { title: new RegExp(q, "i") } : {};
    const posts = await Post.find(filter).sort({ updatedAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể tải danh sách bài viết" });
  }
};

  // [GET] /posts/:id
export const getBlogById = async (req, res) => {
   try {
    const post = await Post.findById(req.params.id);
    if (!post)
      return res.status(404).json({ error: "Không tìm thấy bài viết" });
    res.json(post);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Lỗi khi tải bài viết" });
  }
};

  // [POST] /posts
export const createPost = async (req, res) => {
  try {
    const data = req.body;
    if (!data.title)
      return res.status(400).json({ error: "Thiếu trường tiêu đề" });

    const post = new Post(data);
    await post.save();
    res.status(201).json({
      message: "Tạo bài viết thành công",
      post,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể tạo mới bài viết" });
  }
};

  //PUT] /posts/:id
export const updatePost = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!post)
      return res
        .status(404)
        .json({ error: "Không tìm thấy bài viết để cập nhật" });
    res.json({
      message: "Cập nhật bài viết thành công",
      post,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể cập nhật bài viết" });
  }
};

  // [DELETE] /posts/:id
export const deletePost = async (req, res) => {
  try {
    // Cập nhật trường isDeleted thành true
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      { isDeleted: true }, 
      { new: true }       
    );
    if (!post) {
      return res.status(404).json({ error: "Không tìm thấy bài viết để xóa" });
    }
    res.json({ 
      message: "Bài viết đã được xóa", 
      post: post 
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Không thể thực hiện xóa bài viết" });
  }
};
