import React, { useMemo, useRef } from "react";
import { useNavigate, useParams } from "react-router-dom";
import coursesData from "../data/courses.json";
import Sidebar from "./Sidebar.jsx";
import Breadcrumbs from "./Breadcrumbs.jsx";
import MarkdownRenderer from "./MarkdownRenderer.jsx";
import EmptyState from "./EmptyState.jsx";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { computeProgressStats } from "../utils/progressUtils.js";

const CourseExplorer = () => {
  const navigate = useNavigate();
  const params = useParams();
  const mainRef = useRef(null);

  const [searchTerm, setSearchTerm] = React.useState("");
  const [completedMap, setCompletedMap] = useLocalStorage(
    "course-progress",
    {}
  );

  const safeIndices = useMemo(() => {
    const courseIndex = Number(params.courseIndex ?? 0);
    const topicIndex = Number(params.topicIndex ?? 0);
    const subtopicIndex = Number(params.subtopicIndex ?? 0);

    const course =
      coursesData[courseIndex] ?? coursesData[0] ?? undefined;
    if (!course) {
      return { courseIndex: 0, topicIndex: 0, subtopicIndex: 0 };
    }
    const topics = course.topics ?? [];
    const safeT = topics[topicIndex] ? topicIndex : 0;
    const subtopics = topics[safeT]?.subtopics ?? [];
    const safeS = subtopics[subtopicIndex] ? subtopicIndex : 0;
    return {
      courseIndex: courseIndex < coursesData.length ? courseIndex : 0,
      topicIndex: safeT,
      subtopicIndex: safeS
    };
  }, [params.courseIndex, params.topicIndex, params.subtopicIndex]);

  const { courseIndex, topicIndex, subtopicIndex } = safeIndices;
  const currentCourse = coursesData[courseIndex];
  const currentTopic = currentCourse?.topics?.[topicIndex];
  const currentSubtopic = currentTopic?.subtopics?.[subtopicIndex];

  const progressStats = useMemo(
    () => computeProgressStats(coursesData, completedMap),
    [completedMap]
  );

  const handleSelectSubtopic = (cIdx, tIdx, sIdx, options = {}) => {
    navigate(`/course/${cIdx}/topic/${tIdx}/subtopic/${sIdx}`);
    if (options.focusMain && mainRef.current) {
      mainRef.current.focus();
    }
  };

  const toggleCompleted = () => {
    if (!currentCourse || !currentTopic || !currentSubtopic) return;

    const key = `${currentCourse.title}::${currentTopic.title}::${currentSubtopic.title}`;
    setCompletedMap((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  if (!currentCourse || !currentTopic || !currentSubtopic) {
    return <EmptyState message="No course content available." />;
  }

  const completionKey = `${currentCourse.title}::${currentTopic.title}::${currentSubtopic.title}`;
  const isCompleted = !!completedMap[completionKey];

  return (
    <div className="flex flex-col lg:flex-row gap-4">
      <Sidebar
        courses={coursesData}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onSelectSubtopic={handleSelectSubtopic}
        selectedIndices={safeIndices}
        progressStats={progressStats}
      />
      <section
        className="flex-1 border border-slate-800 rounded-2xl bg-slate-900/70 backdrop-blur px-4 py-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
        tabIndex={-1}
        ref={mainRef}
        aria-label="Course content"
      >
        <Breadcrumbs
          course={currentCourse}
          topic={currentTopic}
          subtopic={currentSubtopic}
        />

        <div className="flex items-center justify-between gap-2 mb-2">
          <div>
            <h2 className="text-xl font-semibold text-slate-50">
              {currentSubtopic.title}
            </h2>
            <p className="text-xs text-slate-400">
              {currentCourse.title} · {currentTopic.title}
            </p>
          </div>
          <button
            type="button"
            onClick={toggleCompleted}
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
              isCompleted
                ? "bg-emerald-500/90 text-slate-900"
                : "bg-slate-800 text-slate-100 hover:bg-slate-700"
            }`}
            aria-pressed={isCompleted}
          >
            <span
              className={`h-3 w-3 rounded-full border ${
                isCompleted
                  ? "bg-emerald-900 border-emerald-950"
                  : "bg-slate-900 border-slate-600"
              }`}
            />
            {isCompleted ? "Completed" : "Mark as completed"}
          </button>
        </div>

        <p className="text-sm text-slate-300 mb-3">
          {currentTopic.description}
        </p>

        <div className="markdown-body text-sm">
          <MarkdownRenderer content={currentSubtopic.content} />
        </div>
      </section>
    </div>
  );
};

export default CourseExplorer;
