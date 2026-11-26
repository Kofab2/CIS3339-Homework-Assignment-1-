<script setup>
defineProps({ students: { type: Array, required: true }, deletable: { type: Boolean, default: false } });
defineEmits(['delete']);
</script>

<template>
  <p v-if="!students.length" class="empty">No students to show yet.</p>
  <div v-else class="table-wrap">
    <table>
      <caption class="sr-only">Students</caption>
      <thead><tr><th>Name</th><th>ID</th><th>Phone</th><th>ZIP</th><th v-if="deletable"><span class="sr-only">Actions</span></th></tr></thead>
      <tbody>
        <tr v-for="s in students" :key="s.studentId">
          <td>{{ s.name }}</td><td>{{ s.studentId }}</td><td>{{ s.phone }}</td><td>{{ s.zip }}</td>
          <td v-if="deletable">
            <button class="danger" type="button" :aria-label="`Delete ${s.name}`" @click="$emit('delete', s)">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
