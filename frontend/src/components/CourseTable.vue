<script setup>
defineProps({ courses: { type: Array, required: true } });
defineEmits(['delete']);
</script>

<template>
  <p v-if="!courses.length" class="empty">No courses yet. Add one to get started.</p>
  <div v-else class="table-wrap">
    <table>
      <caption class="sr-only">Courses</caption>
      <thead><tr><th>Course ID</th><th>Name</th><th><span class="sr-only">Actions</span></th></tr></thead>
      <tbody>
        <tr v-for="c in courses" :key="c.courseId">
          <td>{{ c.courseId }}</td><td>{{ c.name }}</td>
          <td><button class="danger" type="button" :aria-label="`Delete ${c.courseId}`" @click="$emit('delete', c)">Delete</button></td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
