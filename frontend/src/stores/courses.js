import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api, useStatus } from '../api.js';

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([]);
  const status = useStatus();

  const fetchCourses = () => status.run(async () => { courses.value = await api('/courses'); });

  const addCourse = (course) =>
    status.run(async () => {
      await api('/courses', { method: 'POST', body: JSON.stringify(course) });
      courses.value = await api('/courses');
    }, `Added ${course.courseId}`);

  const deleteCourse = (course) =>
    status.run(async () => {
      await api(`/courses/${encodeURIComponent(course.courseId)}`, { method: 'DELETE' });
      courses.value = courses.value.filter((c) => c.courseId !== course.courseId);
    }, `Deleted ${course.courseId} and its enrollments`);

  return { courses, ...status, fetchCourses, addCourse, deleteCourse };
});
