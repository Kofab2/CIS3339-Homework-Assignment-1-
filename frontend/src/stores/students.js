import { defineStore } from 'pinia';
import { ref } from 'vue';
import { api, useStatus } from '../api.js';

export const useStudentStore = defineStore('students', () => {
  const students = ref([]);
  const status = useStatus();

  const fetchStudents = (search = '') =>
    status.run(async () => { students.value = await api(`/students?search=${encodeURIComponent(search)}`); });

  const addStudent = (student) =>
    status.run(async () => {
      await api('/students', { method: 'POST', body: JSON.stringify(student) });
      students.value = await api('/students');
    }, `Added ${student.name}`);

  const deleteStudent = (student) =>
    status.run(async () => {
      await api(`/students/${encodeURIComponent(student.studentId)}`, { method: 'DELETE' });
      students.value = students.value.filter((s) => s.studentId !== student.studentId);
    }, `Deleted ${student.name}`);

  return { students, ...status, fetchStudents, addStudent, deleteStudent };
});
