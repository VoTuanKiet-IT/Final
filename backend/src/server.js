import dotenv from "dotenv";
dotenv.config();

import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 4000;
const MONGO_URI = process.env.MONGO_URI;


if (!MONGO_URI) {
    console.error("FATAL ERROR: MONGO_URI (hoặc MONGODB_URI) không được định nghĩa trong file .env. Vui lòng kiểm tra lại tên biến.");
    process.exit(1); 
}

(async () => {
    // 1. KẾT NỐI DATABASE
    await connectDB(MONGO_URI);

    // 2. KHỞI CHẠY SERVER
    app.listen(PORT, () => console.log(`[Server] Running http://localhost:${PORT}`));
})();