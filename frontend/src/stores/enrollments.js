import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api, useStatus } from '../api.js';

export const useEnrollmentStore = defineStore('enrollments', () => {
  const roster = ref([]);
  const status = useStatus();

  const enroll = (studentId, courseId) =>
    status.run(async () => api('/enrollments', { method: 'POST', body: JSON.stringify({ studentId, courseId }) }),
      (r) => r.message);

  const fetchRoster = (courseId) =>
    status.run(async () => { roster.value = courseId ? await api(`/enrollments?courseId=${encodeURIComponent(courseId)}`) : []; });

  return { roster, ...status, enroll, fetchRoster };
});
