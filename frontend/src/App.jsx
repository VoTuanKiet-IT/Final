// App.jsx
import React from 'react';
import { Routes, Route, Navigate } from "react-router-dom";
import HomeLayout from "./layouts/HomeLayout"; 
import HomePage from "./pages/Home/HomePage";
import NotFound from './pages/NotFound';
import PostPage from './pages/Post/PostPage';

export default function App() { 
  return ( 
    <Routes>
      <Route element={<HomeLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path='/Post' element={<PostPage/>} />
      </Route>
      

      {/* Đảm bảo NotFound được import và hoạt động */}
      <Route path="*" element={<NotFound />} />    
      </Routes>
  );
}
