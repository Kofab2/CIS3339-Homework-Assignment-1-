<script setup>
import { reactive, ref } from 'vue';
import { useCourseStore } from '../stores/courses.js';

const store = useCourseStore();
const form = reactive({ courseId: '', name: '' });
const problem = ref('');

async function submit() {
  problem.value = '';
  if (!form.courseId.trim() || !form.name.trim()) { problem.value = 'Enter a course ID and a course name.'; return; }
  if (await store.addCourse({ ...form })) { form.courseId = ''; form.name = ''; }
}
</script>

<template>
  <form class="card form-grid" @submit.prevent="submit" novalidate>
    <h2>Add a course</h2>
    <label>Course ID <input v-model="form.courseId" required placeholder="CIS 3339" autocomplete="off"></label>
    <label>Course name <input v-model="form.name" required autocomplete="off"></label>
    <p v-if="problem" class="alert error" role="alert">{{ problem }}</p>
    <button type="submit" :disabled="store.loading">Add course</button>
  </form>
</template>
