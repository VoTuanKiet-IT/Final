import mongoose from "mongoose";

const ViewHistorySchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
    isDeleted: { type: Boolean, default: false },
}, { timestamps: true });

export default mongoose.model("ViewHistory", ViewHistorySchema);