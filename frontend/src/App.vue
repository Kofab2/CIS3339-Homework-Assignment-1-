<script setup>
const links = [
  { to: '/students', label: 'Students' },
  { to: '/courses', label: 'Courses' },
  { to: '/enrollments', label: 'Enrollments' },
];
</script>

<template>
  <header class="site-header">
    <p class="brand">Class Portal</p>
    <nav aria-label="Main">
      <router-link v-for="l in links" :key="l.to" :to="l.to">{{ l.label }}</router-link>
    </nav>
  </header>
  <main><router-view /></main>
</template>
