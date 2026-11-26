<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useStudentStore } from '../stores/students.js';
import { useCourseStore } from '../stores/courses.js';
import { useEnrollmentStore } from '../stores/enrollments.js';
import StudentTable from '../components/StudentTable.vue';
import StatusMessage from '../components/StatusMessage.vue';

const students = useStudentStore(), courses = useCourseStore(), enrollments = useEnrollmentStore();
const studentId = ref(''), courseId = ref(''), rosterCourseId = ref('');

onMounted(() => { students.fetchStudents(); courses.fetchCourses(); });
watch(rosterCourseId, (id) => enrollments.fetchRoster(id));

const canEnroll = computed(() => studentId.value && courseId.value && !enrollments.loading);
async function enroll() {
  if (await enrollments.enroll(studentId.value, courseId.value) && rosterCourseId.value === courseId.value) {
    enrollments.fetchRoster(rosterCourseId.value);
  }
}
</script>

<template>
  <h1>Enrollments</h1>
  <form class="card form-grid" @submit.prevent="enroll">
    <h2>Enroll a student</h2>
    <label>Student
      <select v-model="studentId" required>
        <option value="" disabled>Choose a student</option>
        <option v-for="s in students.students" :key="s.studentId" :value="s.studentId">{{ s.name }} ({{ s.studentId }})</option>
      </select>
    </label>
    <label>Course
      <select v-model="courseId" required>
        <option value="" disabled>Choose a course</option>
        <option v-for="c in courses.courses" :key="c.courseId" :value="c.courseId">{{ c.courseId }} – {{ c.name }}</option>
      </select>
    </label>
    <p v-if="!students.students.length || !courses.courses.length" class="empty">Add at least one student and one course first.</p>
    <button type="submit" :disabled="!canEnroll">Enroll student</button>
    <StatusMessage :loading="enrollments.loading" :error="enrollments.error" :message="enrollments.message" />
  </form>

  <section class="card form-grid">
    <h2>Course roster</h2>
    <label>Course
      <select v-model="rosterCourseId">
        <option value="">Choose a course</option>
        <option v-for="c in courses.courses" :key="c.courseId" :value="c.courseId">{{ c.courseId }} – {{ c.name }}</option>
      </select>
    </label>
  </section>
  <StudentTable v-if="rosterCourseId" :students="enrollments.roster" />
</template>
