export const computeProgressStats = (courses, completedMap) => {
  const courseStats = {};
  const topicStats = {};

  courses.forEach((course, cIdx) => {
    let courseCompleted = 0;
    let courseTotal = 0;

    (course.topics || []).forEach((topic, tIdx) => {
      let topicCompleted = 0;
      let topicTotal = 0;

      (topic.subtopics || []).forEach((sub) => {
        const key = `${course.title}::${topic.title}::${sub.title}`;
        const isDone = !!completedMap[key];
        topicTotal += 1;
        if (isDone) topicCompleted += 1;
      });

      const topicPercent =
        topicTotal === 0 ? 0 : Math.round((topicCompleted / topicTotal) * 100);
      topicStats[`${cIdx}-${tIdx}`] = topicPercent;

      courseCompleted += topicCompleted;
      courseTotal += topicTotal;
    });

    const coursePercent =
      courseTotal === 0
        ? 0
        : Math.round((courseCompleted / courseTotal) * 100);
    courseStats[cIdx] = coursePercent;
  });

  return { course: courseStats, topic: topicStats };
};
