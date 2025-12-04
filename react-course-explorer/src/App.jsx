import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import CourseExplorer from "./components/CourseExplorer.jsx";
import AdminUserList from "./components/AdminUserList.jsx";

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<CourseExplorer />} />
        <Route
          path="course/:courseIndex/topic/:topicIndex/subtopic/:subtopicIndex"
          element={<CourseExplorer />}
        />
        <Route path="admin" element={<AdminUserList />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
};

export default App;
