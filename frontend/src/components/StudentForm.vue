<script setup>
import { reactive, ref } from 'vue';
import { useStudentStore } from '../stores/students.js';

const store = useStudentStore();
const blank = () => ({ name: '', studentId: '', phone: '', zip: '' });
const form = reactive(blank());
const problem = ref('');

async function submit() {
  problem.value = '';
  if (Object.values(form).some((v) => !v.trim())) { problem.value = 'Fill in every field.'; return; }
  if (!/^\d{5}(-\d{4})?$/.test(form.zip.trim())) { problem.value = 'ZIP code must be 5 digits.'; return; }
  if (await store.addStudent({ ...form })) Object.assign(form, blank());
}
</script>

<template>
  <form class="card form-grid" @submit.prevent="submit" novalidate>
    <h2>Add a student</h2>
    <label>Name <input v-model="form.name" required autocomplete="off"></label>
    <label>Student ID <input v-model="form.studentId" required inputmode="numeric" autocomplete="off"></label>
    <label>Phone <input v-model="form.phone" type="tel" required></label>
    <label>ZIP code <input v-model="form.zip" required inputmode="numeric" maxlength="10"></label>
    <p v-if="problem" class="alert error" role="alert">{{ problem }}</p>
    <button type="submit" :disabled="store.loading">Add student</button>
  </form>
</template>
