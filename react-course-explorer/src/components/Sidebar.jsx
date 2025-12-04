import React from "react";
import ProgressBar from "./ProgressBar.jsx";

const Sidebar = ({
  courses,
  searchTerm,
  onSearchChange,
  onSelectSubtopic,
  selectedIndices,
  progressStats
}) => {
  const filterCourses = (coursesList, query) => {
    if (!query.trim()) return coursesList;
    const q = query.toLowerCase();
    return coursesList
      .map((course, cIdx) => {
        const courseMatch = course.title.toLowerCase().includes(q);
        const filteredTopics = course.topics
          .map((topic, tIdx) => {
            const topicMatch = topic.title.toLowerCase().includes(q);
            const filteredSubtopics = topic.subtopics.filter((sub) =>
              sub.title.toLowerCase().includes(q)
            );
            if (courseMatch || topicMatch || filteredSubtopics.length > 0) {
              return { ...topic, subtopics: filteredSubtopics.length ? filteredSubtopics : topic.subtopics, _originalIndex: tIdx };
            }
            return null;
          })
          .filter(Boolean);

        if (courseMatch || filteredTopics.length > 0) {
          return { ...course, topics: filteredTopics.length ? filteredTopics : course.topics, _originalIndex: cIdx };
        }
        return null;
      })
      .filter(Boolean);
  };

  const filteredCourses = filterCourses(courses, searchTerm);

  return (
    <aside
      className="w-full lg:w-72 border border-slate-800 rounded-2xl bg-slate-900/60 backdrop-blur p-3 flex flex-col gap-3"
      aria-label="Course navigation sidebar"
    >
      <div>
        <label
          htmlFor="course-search"
          className="block text-xs font-medium text-slate-400 mb-1"
        >
          Search courses or topics
        </label>
        <input
          id="course-search"
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="e.g. React, JavaScript"
          className="w-full rounded-xl bg-slate-950 border border-slate-700 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500"
        />
      </div>

      <div
        className="flex-1 overflow-auto space-y-2"
        role="tree"
        aria-label="Courses, topics and subtopics"
      >
        {filteredCourses.length === 0 ? (
          <p className="text-xs text-slate-400">
            No courses or topics match your search.
          </p>
        ) : (
          filteredCourses.map((course, localCIdx) => {
            const cIdx =
              course._originalIndex !== undefined
                ? course._originalIndex
                : localCIdx;
            const courseKey = `course-${cIdx}`;
            const courseProgress = progressStats?.course[cIdx] ?? 0;

            return (
              <div key={courseKey} role="treeitem" aria-expanded="true">
                <button
                  type="button"
                  className="w-full text-left"
                  onClick={() =>
                    onSelectSubtopic(cIdx, 0, 0, { focusMain: true })
                  }
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <div>
                      <p className="text-sm font-semibold text-slate-50">
                        {course.title}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {course.difficulty}
                      </p>
                    </div>
                    <span className="text-[10px] text-slate-400">
                      {courseProgress}% complete
                    </span>
                  </div>
                  <ProgressBar value={courseProgress} />
                </button>
                <ul className="mt-1 space-y-1 pl-1" role="group">
                  {course.topics.map((topic, localTIdx) => {
                    const tIdx =
                      topic._originalIndex !== undefined
                        ? topic._originalIndex
                        : localTIdx;
                    const topicKey = `${courseKey}-topic-${tIdx}`;
                    const topicProgress =
                      progressStats?.topic[`${cIdx}-${tIdx}`] ?? 0;

                    return (
                      <li
                        key={topicKey}
                        className="rounded-lg bg-slate-900/80 border border-slate-800 px-2 py-1.5"
                        role="treeitem"
                        aria-expanded="true"
                      >
                        <button
                          type="button"
                          className="w-full text-left flex items-center justify-between gap-2"
                          onClick={() =>
                            onSelectSubtopic(cIdx, tIdx, 0, { focusMain: true })
                          }
                        >
                          <span className="text-xs font-medium text-slate-200">
                            {topic.title}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {topicProgress}%
                          </span>
                        </button>
                        <ProgressBar value={topicProgress} className="mt-1" />
                        <ul className="mt-1 space-y-0.5" role="group">
                          {topic.subtopics.map((sub, sIdx) => {
                            const isSelected =
                              selectedIndices.courseIndex === cIdx &&
                              selectedIndices.topicIndex === tIdx &&
                              selectedIndices.subtopicIndex === sIdx;
                            return (
                              <li key={`${topicKey}-sub-${sIdx}`}>
                                <button
                                  type="button"
                                  onClick={() =>
                                    onSelectSubtopic(cIdx, tIdx, sIdx, {
                                      focusMain: true
                                    })
                                  }
                                  className={`w-full text-left text-[11px] rounded-md px-2 py-1 outline-none focus-visible:ring-2 focus-visible:ring-sky-500 ${
                                    isSelected
                                      ? "bg-sky-500/90 text-slate-900"
                                      : "text-slate-300 hover:bg-slate-800/80"
                                  }`}
                                >
                                  {sub.title}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
