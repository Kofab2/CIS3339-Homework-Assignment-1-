<script setup>
import { ref, onMounted } from 'vue';
import { useStudentStore } from '../stores/students.js';
import StudentForm from '../components/StudentForm.vue';
import StudentTable from '../components/StudentTable.vue';
import StatusMessage from '../components/StatusMessage.vue';

const store = useStudentStore();
const search = ref('');
onMounted(() => store.fetchStudents());

const runSearch = () => store.fetchStudents(search.value.trim());
function clear() { search.value = ''; store.fetchStudents(); }
function remove(student) {
  if (window.confirm(`Delete ${student.name}? Their enrollments will be removed too.`)) store.deleteStudent(student);
}
</script>

<template>
  <h1>Students</h1>
  <StudentForm />
  <form class="card search" role="search" @submit.prevent="runSearch">
    <label>Search by name or ID <input v-model="search" type="search" autocomplete="off"></label>
    <button type="submit">Search</button>
    <button type="button" class="secondary" @click="clear">Show all</button>
  </form>
  <StatusMessage :loading="store.loading" :error="store.error" :message="store.message" />
  <StudentTable :students="store.students" deletable @delete="remove" />
</template>
