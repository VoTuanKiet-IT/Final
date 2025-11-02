import mongoose from "mongoose";

const StarSchema = new mongoose.Schema({
    numberStar: { type: Number, default: 0, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
    isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Star', StarSchema);