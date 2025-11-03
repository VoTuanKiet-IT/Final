import { Routes, Route, Navigate } from "react-router-dom";

import HomeLayout from "./layouts/HomeLayout";
import HomePage from "./pages/Home/HomePage";

export default function App() {
  return (
    <Routes>
      {/* Trang login riêng, không dùng layout */}
      {/* <Route path="/login" element={<LoginPage />} /> */}

      {/* Tất cả các route sau đây đều nằm trong AdminLayout */}
      <Route element={<HomeLayout />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<HomePage />} />
        
      </Route>

      {/* Trang 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
