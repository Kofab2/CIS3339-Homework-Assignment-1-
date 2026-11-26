<script setup>
import { onMounted } from 'vue';
import { useCourseStore } from '../stores/courses.js';
import CourseForm from '../components/CourseForm.vue';
import CourseTable from '../components/CourseTable.vue';
import StatusMessage from '../components/StatusMessage.vue';

const store = useCourseStore();
onMounted(() => store.fetchCourses());
function remove(course) {
  if (window.confirm(`Delete ${course.courseId}? Its enrollments will be removed too.`)) store.deleteCourse(course);
}
</script>

<template>
  <h1>Courses</h1>
  <CourseForm />
  <StatusMessage :loading="store.loading" :error="store.error" :message="store.message" />
  <CourseTable :courses="store.courses" @delete="remove" />
</template>
