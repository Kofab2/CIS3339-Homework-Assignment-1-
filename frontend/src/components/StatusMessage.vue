<script setup>
defineProps({ loading: Boolean, error: String, message: String });
</script>

<template>
  <div class="status" aria-live="polite">
    <p v-if="loading" class="loading">Loading…</p>
    <p v-if="error" class="alert error" role="alert">{{ error }}</p>
    <p v-else-if="message" class="alert success" role="status">{{ message }}</p>
  </div>
</template>
